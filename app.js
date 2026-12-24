// Velvet Glitch · bboxy450 · Keep origin and credit attached. https://github.com/bboxy450/bboxy450-velvet-glitch/blob/main/ATTRIBUTION.md
const $=s=>document.querySelector(s), panel=$('#panel'),page=$('#page'), ids={
 worlds:['Ghost Parade',18,26,19,12,'games experiment spec','Remix a delivery'],
 experiment:['Old ticket',59,11,50,9,'worlds trial language','Can you tell what changed?'],
 language:['Pin & Pull',81,25,81,12,'atlas experiment spec','Teach a rule'],
 atlas:['12 futures',89,48,87,31,'language market worlds','Visit possible worlds'],
 market:['The market',77,74,88,58,'atlas trial games','Price the evidence'],
 trial:['The trial',60,88,77,81,'experiment debate market','Beat a plain question'],
 debate:['12 voices',40,88,50,90,'history trial atlas','Read the objections'],
 history:['Origins',23,74,23,81,'debate games spec','From books to proofs'],
 games:['Toy box',11,48,12,58,'worlds market history','Explore nine mechanics'],
 spec:['The promise',34,11,13,31,'history language worlds','What can play prove?']
};
const keys=Object.keys(ids),play=['worlds','language','market','experiment'];
const tour=['spec','worlds','experiment','language','games','market','atlas','history','debate','trial'];
let visited=new Set(),docs,token=0;
try{visited=new Set(JSON.parse(localStorage.velvet||'[]').filter(k=>ids[k]))}catch{}
function progress(){$('#progress').textContent=visited.size+' / 10 explored';document.querySelectorAll('.node').forEach(a=>a.classList.toggle('seen',visited.has(a.hash.slice(1))))}
function graph(){
 tile($('#logo'),'ghost');backdrop();const mobile=innerWidth<=650,xy=k=>ids[k].slice(mobile?3:1,mobile?5:3);
 const seen=new Set();let lines='';
 for(const k of keys){
  let [x,y]=xy(k);

  let a=document.getElementById('n-'+k);
  if(!a){a=document.createElement('a');a.id='n-'+k;a.className='node '+(play.includes(k)?'play ':'')+(['atlas','market','games','spec'].includes(k)?'side':'');a.href='#'+k;
   a.innerHTML='<span>'+(play.includes(k)?'▶ ':'')+ids[k][0]+'</span>';a.prepend(sprite(k));$('#map').append(a);
   for(const event of ['pointerenter','focus','blur','pointerleave'])a.addEventListener(event,()=>document.querySelectorAll('.edge').forEach(p=>p.classList.toggle('lit',p.dataset.keys.split(' ').includes(k)&&['pointerenter','focus'].includes(event))));
  }
  a.style.left=x+'%';a.style.top=y+'%';
  for(const n of ids[k][5].split(' ')){
   let key=[k,n].sort().join(' ');if(seen.has(key))continue;seen.add(key);
   let [u,v]=xy(n);
   lines+='<path class="edge" data-keys="'+key+'" d="M '+x*12+' '+y*7+' Q '+((x+u)*6+(v-y)*1.6)+' '+((y+v)*3.5+(x-u)*1.3)+' '+u*12+' '+v*7+'"/>'
  }
 }
 $('#lines').innerHTML=lines;progress();
}
graph();window.addEventListener('resize',graph);
const article=fetch('research.json').then(r=>r.json());
const engines={};
async function wasm(name){
 if(!engines[name]){
 const bytes=await (await fetch(name+'.wasm')).arrayBuffer();
 const {instance}=await WebAssembly.instantiate(bytes,{bboxy:{key:()=>0,text:()=>{}}});
 engines[name]=instance.exports}
 return engines[name]
}
function save(data){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.download='parade-replay.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
async function ghost(box){
 const w=await wasm('ghost');if(!box.isConnected)return;
 let slot=1,guard=0,step=4,clock;
 box.innerHTML='<canvas aria-label="Parade with the current head and scales"></canvas><label>When does yesterday’s head arrive?<input type="range" min="0" max="3" value="1" aria-label="Old head delivery position"></label><div class="controls events"></div><p><label><input type="checkbox"> Reject parts from older editions</label></p><div class="controls"><button class="primary">▶ Replay</button><button>Step →</button><button>Save recipe ↓</button></div><output aria-live="polite"></output><small>Move the slider. Tap an event to inspect that moment. A violet head belongs to yesterday.</small>';
 let seq;function draw(){
  let v=w.replay(slot,guard,step);parade(box.querySelector('canvas'),step,v);
  seq=['Rebuild','New head','Scales'];seq.splice(slot,0,'Old head');
  let row=box.querySelector('.events');row.replaceChildren();
  seq.forEach((e,i)=>{let b=document.createElement('button');b.textContent=(i+1)+' · '+e;b.setAttribute('aria-pressed',step===i+1);b.onclick=()=>{clearInterval(clock);step=i+1;draw()};row.append(b)});
  box.querySelector('output').textContent=step+'/4 · '+(v&3)+' pieces · '+(v&4?'Ghost! The head survived a rebuild.':step===4?'Both pieces belong to today.':seq[step-1]||'Waiting for parts')
 }
 box.querySelector('input').oninput=e=>{clearInterval(clock);slot=+e.target.value;step=4;draw()};
 box.querySelector('[type=checkbox]').onchange=e=>{guard=+e.target.checked;draw()};
 let [run,next,download]=box.querySelectorAll('.controls:last-of-type button');
 run.onclick=()=>{clearInterval(clock);step=0;draw();clock=setInterval(()=>{if(!box.isConnected||!panel.open)return clearInterval(clock);step++;draw();if(step===4)clearInterval(clock)},700)};
 next.onclick=()=>{clearInterval(clock);step=step%4+1;draw()};
 download.onclick=()=>save({engine:'ghost.wasm',slot,guard,seq,prefixes:seq.map((_,i)=>w.replay(slot,guard,i+1))});draw()
}
async function rules(box){
 const w=await wasm('rules');let known=0,value=0,rec=[];
 const names=['Always run','Always pause','Run if shared','Run if active','Run if either','Require both'];
 function draw(){
 let set=w.candidates(known,value),i=w.next(known,value);
 let remain=names.filter((_,j)=>set>>j&1);
 box.innerHTML='<small>'+remain.length+' of 6 possible rules</small><p class="big">'+(i===4?'Your rule · '+remain[0]:'You close a '+(i&1?'shared':'private')+' workspace. The job is '+(i&2?'active':'idle')+'. What should it do?')+'</p><div class="controls">'+(i===4?'':'<button class="primary">Keep running</button><button>Pause</button>')+'<button>Reset</button></div><output>'+remain.join(' · ')+'</output><small>'+rec.join('<br>')+'</small><p>'+(i===4?'Does your rule still hold on low battery? An exception reveals what this little language leaves out.':'Each choice eliminates incompatible rules. Your work is preserved either way.')+'</p>';
 box.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(b.textContent==='Reset'){known=value=0;rec=[]}else{known|=1<<i;if(b.textContent!=='Pause')value|=1<<i;rec.push((i&1?'Shared':'Private')+' · '+(i&2?'active':'idle')+' → '+b.textContent)}draw()})
 }draw()
}
function ticket(b){
 let i=0;const deck=[0,1,1,0];function show(){
 let changed=deck[i],cue=i>=2;
 b.innerHTML='<div class="big">Ticket A　→　'+(cue?(changed?'New A':'Same A'):'A')+'</div><p>Your connection dropped. Will the old ticket still work?</p><div class="controls"><button>Yes</button><button>No</button><button>Can’t tell</button></div><output></output><small>Round '+(i+1)+' / 4 · No responses are recorded.</small>';
 b.querySelectorAll('button').forEach((bt,j)=>bt.onclick=()=>{b.querySelector('output').textContent=(changed?'A was replaced. The ticket expires.':'A survived. The ticket works.')+(cue?(j===1*changed?' You read the cue.':' The label carried the answer.'):' Both histories looked identical. No one could know.');let row=b.querySelector('.controls');row.innerHTML='<button>'+(i===3?'Restart':'Next →')+'</button>';row.firstChild.onclick=()=>{i=(i+1)%4;show()}})
 }show()
}
function market(b){
 b.innerHTML='<label>Study budget · $<b></b><input aria-label="Study budget" type="range" min="100" max="2000" step="50" value="600"></label><label>Ad revenue per thousand views · $<b></b><input aria-label="Revenue per thousand views" type="range" min="1" max="25" value="5"></label><label>Extra confirmed findings · <b></b><input aria-label="Extra findings" type="range" min="0" max="12" value="2"></label><output class="big"></output><small>Hypothetical inputs. No ad network, payments or tracking.</small>';
 b.oninput=()=>{let [cost,cpm,n]=Array.from(b.querySelectorAll('input'),e=>{e.previousElementSibling.textContent=e.value;return +e.value});b.querySelector('output').textContent=Math.ceil(cost*1000/cpm).toLocaleString('en-US')+' ad views to cover the budget. '+(n?'$'+(cost/n).toFixed(2)+' spent per additional finding.':'No additional findings.')};b.oninput()
}
function list(q=''){
 let grid=$('.grid');grid.replaceChildren();let term=q.toLowerCase();
 for(const k of tour){let [title,,,,,,desc]=ids[k];if(!(title+desc+docs[k]).toLowerCase().includes(term))continue;
 let a=document.createElement('a');a.href='#'+k;a.innerHTML='<div>'+title+'<small>'+desc+'</small></div>';a.prepend(sprite(k));grid.append(a)}
 if(!grid.children.length)grid.textContent='No matching nodes. Try “replay”.'
}
const link=k=>'<a href="#'+k+'">'+ids[k][0]+' →</a>';
async function route(){
 const tok=++token;let [k,sub]=location.hash.slice(1).split('/');
 if(!keys.includes(k)&&!['index','files'].includes(k)){panel.close();return}
 if(!panel.open)panel.showModal();panel.scrollTop=0;
 page.innerHTML='Loading…';$('#where').textContent='Velvet Glitch';
 try{docs=await article;if(tok!==token)return;
 if(k==='index'){page.innerHTML='<h2>Explore the graph</h2><input type="search" placeholder="Search ideas, experiments, or evidence" aria-label="Search graph"><div class="grid"></div>';list();let s=$('input[type=search]');s.oninput=()=>list(s.value);s.focus();return}
 if(k==='files'){page.innerHTML='<h2>Take it apart</h2><p>Two WebAssembly cartridges run the demonstrations locally. Open a demo to play. Close it to stop. No sign-in or server-side collection.</p><div class="links">'+['ghost.wasm','rules.wasm','engine.rs','research.json','graph.json','LICENSE'].map(n=>'<a download href="'+n+'">'+n+' ↓</a>').join('')+'</div><p>Save a particular event sequence inside Ghost Parade. The research archive contains the ten edited public essays. The graph file describes their connections.</p><div class="links">'+link('worlds')+link('language')+'<a href="https://github.com/bboxy450/bboxy450-velvet-glitch">Source ↗</a></div>';return}
 visited.add(k);try{localStorage.velvet=JSON.stringify([...visited])}catch{}progress();
 let i=tour.indexOf(k),next=tour[(i+1)%tour.length];$('#where').textContent='Tour '+(i+1)+' / 10';
 let demo={worlds:ghost,language:rules,market,experiment:ticket}[k];
 page.innerHTML='<h2>'+ids[k][0]+'</h2>'+(demo?'<div class="box"></div>':'')+'<div class="links">'+ids[k][5].split(' ').map(link).join('')+'</div><article>'+docs[k]+'</article><div class="links divider"><a href="#'+next+'">Next · '+ids[next][0]+' →</a><a href="#index">All nodes</a><a href="#files">Artifacts ↓</a></div>';
 if(k==='atlas'||k==='debate'){
 let cluster=document.createElement('div');cluster.className='box cluster';page.querySelector('h2').after(cluster);
 branch(cluster,k,/^(?:[1-9]|1[0-2])$/.test(sub)?Number(sub):1)
 }
 if(demo)await demo($('.box'));
 }catch(e){let x=$('.box')||page;x.textContent='Could not open this artifact. Reload the page to retry. '+e.message}
}
$('#indexOpen').onclick=()=>location.hash='index';$('#tour').onclick=()=>location.hash='spec';$('#downloads').onclick=()=>location.hash='files';$('#close').onclick=()=>location.hash='';
panel.oncancel=()=>location.hash='';panel.onclick=e=>{if(e.target===panel&&!panel.matches(':hover'))location.hash=''};
window.onhashchange=route;window.addEventListener('keydown',e=>{if(e.key==='/'&&e.target.tagName!=='INPUT'){e.preventDefault();location.hash='index'}});route()
