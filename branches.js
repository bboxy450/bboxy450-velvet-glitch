// Velvet Glitch · bboxy450 · Keep origin and credit attached. https://github.com/bboxy450/bboxy450-velvet-glitch/blob/main/ATTRIBUTION.md
// Every numbered branch has a stable URL. Both collections keep their original order below.
function branch(box,k,n){
 const tmp=document.createElement('div');tmp.innerHTML=docs[k];
 const futures=k==='atlas';
 let cards=futures?Array.from({length:12},(_,j)=>tmp.querySelector('#future'+(j+1)).innerHTML):
 [...tmp.querySelectorAll('tr')].slice(1).map(tr=>{
 const [who,a,b]=Array.from(tr.cells,c=>c.innerHTML);
 return '<strong>'+who+'</strong><p>'+a+'</p><small>After the challenge</small><p>'+b+'</p>'});
 let target=(futures?'language worlds market language spec language language games market worlds experiment trial':'games worlds market language games history trial atlas market experiment games trial').split(' ')[n-1];
 box.innerHTML='<div class="wheel"><svg viewBox="0 0 180 180" aria-hidden="true"></svg></div><div class="fork"><small>'+(futures?'Future ':'Argument ')+n+' / 12</small><p>'+cards[n-1]+'</p><div class="links">'+link(target)+'<a href="#'+k+'/'+(n%12+1)+'">Next →</a></div></div>';
 let w=box.firstChild,svg=w.firstChild;
 cards.forEach((v,i)=>{
 let angle=i*Math.PI/6-Math.PI/2,x=90+73*Math.cos(angle),y=90+73*Math.sin(angle);
 svg.innerHTML+='<line x1="90" y1="90" x2="'+x+'" y2="'+y+'" stroke="'+(n===i+1?teal:plum)+'" stroke-dasharray="3 3"/>';
 let a=document.createElement('a');a.textContent=i+1;a.href='#'+k+'/'+(i+1);a.style.left=x/1.8+'%';a.style.top=y/1.8+'%';a.setAttribute('aria-current',i+1===n);a.title=v.replace(/<[^>]*>/g,' ').trim().slice(0,80);w.append(a)
 });
 w.append(sprite(k))
}