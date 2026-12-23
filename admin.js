const REPO='ecomaura/aratrika-collectives', BRANCH='main', DATA='data/products.json';
const $=s=>document.querySelector(s), form=$('#edit'), F=form.elements, KEY='aratrika-token';
let token='', items=[], head='', editing=null, busy=false;

const store=(where,fn)=>{try{return fn(window[where])}catch{return null}};
const say=(msg,bad)=>{const s=$('#status');s.textContent=msg;s.className=bad?'bad':''};

async function gh(path,method='GET',body){
  const r=await fetch(`https://api.github.com/repos/${REPO}${path}`,{method,cache:'no-store',
    headers:{Authorization:`Bearer ${token}`,Accept:'application/vnd.github+json'},body:body&&JSON.stringify(body)});
  if(r.ok)return r.json();
  const e=new Error({401:'GitHub rejected the token. It may be wrong or expired.',403:'The token is not allowed to do this. Check that Contents is set to read and write.',404:'Repository or file not found. Check that the token covers this repository.'}[r.status]||`GitHub returned error ${r.status}. Try again.`);
  e.status=r.status;throw e;
}
const b64text=s=>new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\n/g,'')),c=>c.charCodeAt(0)));

async function load(){
  const sha=(await gh(`/git/ref/heads/${BRANCH}`)).object.sha;
  const file=await gh(`/contents/${DATA}?ref=${sha}`);
  return {sha,list:JSON.parse(b64text(file.content))};
}

/* One commit holds the photo and the list, so the site never sees half a change.
   The change is applied to the newest list, so edits from another device are kept. */
async function commit(message,change,image){
  let blob;
  if(image)blob=(await gh('/git/blobs','POST',{content:image.data,encoding:'base64'})).sha;
  for(let attempt=0;;attempt++){
    const {sha,list}=await load();
    const next=change(list);
    const base=(await gh(`/git/commits/${sha}`)).tree.sha;
    const tree=[{path:DATA,mode:'100644',type:'blob',content:JSON.stringify(next,null,1)+'\n'}];
    if(image)tree.push({path:image.path,mode:'100644',type:'blob',sha:blob});
    const t=await gh('/git/trees','POST',{base_tree:base,tree});
    const c=await gh('/git/commits','POST',{message,tree:t.sha,parents:[sha]});
    try{await gh(`/git/refs/heads/${BRANCH}`,'PATCH',{sha:c.sha,force:false});items=next;head=c.sha;return}
    catch(e){if(e.status!==422||attempt>1)throw e}
  }
}

/* Shrinks phone photos and drops location data */
async function prepare(file){
  let bmp;
  try{bmp=await createImageBitmap(file,{imageOrientation:'from-image'})}
  catch{throw new Error('That photo could not be read. Use a JPG, PNG or WebP file.')}
  const k=Math.min(1,1600/Math.max(bmp.width,bmp.height)), c=document.createElement('canvas');
  c.width=Math.round(bmp.width*k);c.height=Math.round(bmp.height*k);
  const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(bmp,0,0,c.width,c.height);
  return c.toDataURL('image/jpeg',.85).split(',')[1];
}

async function run(working,done,task){
  if(busy)return;busy=true;say(working);
  document.querySelectorAll('button').forEach(b=>b.disabled=true);
  try{await task();say(done)}catch(e){say(e.message||'Something went wrong. Try again.',true)}
  busy=false;document.querySelectorAll('button').forEach(b=>b.disabled=false);
}

function el(tag,text){const e=document.createElement(tag);if(text)e.textContent=text;return e}
function button(label,fn){const b=el('button',label);b.type='button';b.className='btn';b.onclick=fn;return b}

function render(){
  $('#list').replaceChildren(...items.map((a,i)=>{
    const li=el('li'),img=el('img'),info=el('div');
    img.alt='';if(a.img)img.src=`https://raw.githubusercontent.com/${REPO}/${head}/${a.img}`;
    info.append(el('b',a.t),el('small',[a.k==='tanjore'?'Tanjore':'Acrylic',a.s,a.price].filter(Boolean).join(', ')));
    li.append(img,info,button('Edit',()=>startEdit(a)));
    if(i)li.append(button('Move up',()=>run('Moving…','Moved. The website updates in a minute or two.',async()=>{
      await commit(`Move up: ${a.t}`,l=>{const n=l.findIndex(x=>x.id===a.id);if(n>0)[l[n-1],l[n]]=[l[n],l[n-1]];return l});render()})));
    li.append(button('Remove',e=>{
      const b=e.currentTarget;
      if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Confirm remove';return}
      run('Removing…','Removed. The website updates in a minute or two.',async()=>{
        await commit(`Remove artwork: ${a.t}`,l=>l.filter(x=>x.id!==a.id));if(editing===a.id)reset();render()});
    }));
    return li;
  }));
}

function reset(){editing=null;form.reset();$('#preview').hidden=true;$('#heading').textContent='Add an artwork';$('#save').textContent='Add artwork';$('#cancel').hidden=true}
function startEdit(a){
  reset();editing=a.id;for(const k of ['t','k','s','price'])F[k].value=a[k]||'';
  $('#heading').textContent='Edit artwork';$('#save').textContent='Save changes';$('#cancel').hidden=false;
  if(a.img){$('#preview').src=`https://raw.githubusercontent.com/${REPO}/${head}/${a.img}`;$('#preview').hidden=false}
  $('#heading').scrollIntoView();F.t.focus();
}
$('#cancel').onclick=reset;
F.photo.onchange=()=>{const f=F.photo.files[0];if(f){$('#preview').src=URL.createObjectURL(f);$('#preview').hidden=false}};

form.onsubmit=e=>{
  e.preventDefault();
  const file=F.photo.files[0], id=editing;
  const v={t:F.t.value.trim(),k:F.k.value,s:F.s.value.trim(),price:F.price.value.trim()};
  if(!v.t)return say('Enter a title.',true);
  if(!id&&!file)return say('Choose a photo for the new artwork.',true);
  run('Saving…','Saved. The website updates in a minute or two.',async()=>{
    const slug=v.t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,40)||'artwork';
    const newId=`${slug}-${Date.now().toString(36)}`;
    const image=file&&{data:await prepare(file),path:`assets/art/${newId}.jpg`};
    if(image)v.img=image.path;
    await commit(`${id?'Edit':'Add'} artwork: ${v.t}`,list=>{
      if(!id)return [{id:newId,...v,h:v.k==='tanjore'?8:200},...list];
      if(!list.some(x=>x.id===id))throw new Error('This artwork was removed elsewhere. Sign out and in again.');
      return list.map(x=>x.id===id?{...x,...v}:x);
    },image);
    reset();render();
  });
};

function signIn(value,remember){
  token=value;
  run('Signing in…','',async()=>{
    const repo=await gh('');
    if(!repo.permissions?.push)throw new Error('This token cannot write to the repository.');
    const d=await load();items=d.list;head=d.sha;
    store(remember?'localStorage':'sessionStorage',s=>s.setItem(KEY,value));
    $('#token').value='';$('#login').hidden=true;$('#app').hidden=false;render();
  });
}
$('#login').onsubmit=e=>{e.preventDefault();signIn($('#token').value.trim(),$('#remember').checked)};
$('#logout').onclick=()=>{for(const w of ['localStorage','sessionStorage'])store(w,s=>s.removeItem(KEY));location.reload()};
const kept=store('localStorage',s=>s.getItem(KEY)), saved=kept||store('sessionStorage',s=>s.getItem(KEY));
if(saved)signIn(saved,!!kept);
