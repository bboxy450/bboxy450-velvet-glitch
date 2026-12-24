// Velvet Glitch · bboxy450 · Keep origin and credit attached. https://github.com/bboxy450/bboxy450-velvet-glitch/blob/main/ATTRIBUTION.md
const ink='#171028',pink='#ff627e',red='#b13665',sun='#ffbb56',gold='#d86b46',snow='#fff4d6',teal='#82f7cb',sea='#248f99',violet='#b394ff',plum='#6c51ad';
function tile(c,id){
 const g=c.getContext('2d'),r=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x,y,w,h)},eye=(x,y)=>{r(x,y,2,3,ink);r(x,y,1,1,snow)},spark=(x,y,f)=>{r(x,y-1,1,3,f);r(x-1,y,3,1,f)};
 c.width=c.height=24;
 r(5,21,14,1,'#0b0819');r(8,22,8,1,'#0b0819');
 if(id==='ghost'||id==='spec'){
  r(4,9,16,10,violet);r(6,6,12,12,snow);r(8,4,8,3,snow);r(5,8,13,8,snow);r(4,10,15,6,snow);
  for(let x of [4,10,16])r(x,18,4,2,violet);eye(7,10);eye(14,10);r(6,14,3,1,pink);r(14,14,3,1,pink);r(11,13,1,2,ink);spark(20,5,sun);
 }else if(id==='worlds'||id==='old'){
  let a=id==='old'?violet:teal,b=id==='old'?plum:sea;
  r(13,4,2,6,gold);r(14,2,2,5,sun);r(7,4,2,5,sun);r(6,3,1,2,sun);
  for(let j=0;j<4;j++){r(15+j,6+j*3,5,2,pink);r(16+j,5+j*3,5,1,sun)}
  r(5,8,12,8,a);r(7,7,9,3,a);r(13,13,6,8,b);r(12,14,4,7,a);r(2,12,11,5,a);r(1,13,3,3,a);r(3,16,10,2,b);r(3,15,8,1,ink);r(4,16,2,1,snow);r(5,12,1,2,ink);r(8,9,5,3,snow);eye(9,9);r(10,13,3,1,pink);r(14,10,5,2,b);r(18,9,2,2,a);
  for(let j=0;j<3;j++)r(11,16+2*j,3,1,sun);
 }else if(id==='language'){
  for(let i=0;i<2;i++){let x=2+i*10;r(x,6,10,14,plum);r(x+1,5,8,14,violet);r(x+2,5,7,12,snow);for(let j=0;j<3;j++)r(x+3,9+j*2,5-j,1,gold)}
  r(11,7,2,14,red);r(15,13,2,7,pink);spark(6,3,sun);spark(17,6,teal)
 }else if(id==='market'){
  for(let [x,y] of [[3,15],[3,12],[3,9],[10,16],[10,13],[10,10],[10,7]]){
   r(x,y,11,4,gold);r(x+1,y-1,9,2,sun);r(x+2,y-2,7,2,snow);r(x+2,y+1,2,2,sun);r(x+7,y+1,1,2,sun)}
  spark(5,4,snow);spark(21,12,sun)
 }else if(id==='experiment'){
  r(3,7,18,12,red);r(2,6,20,11,pink);r(3,7,18,9,snow);for(let j=0;j<8;j++){r(4+j,7+Math.floor(j*.7),1,2,gold);r(19-j,7+Math.floor(j*.7),1,2,gold)}
  r(10,11,5,5,red);r(11,11,3,3,pink);spark(18,4,sun)
 }else if(id==='games'){
  r(3,9,18,9,plum);r(5,7,14,9,violet);r(4,8,16,7,snow);r(2,13,5,6,violet);r(17,13,5,6,violet);r(2,17,4,3,plum);r(18,17,4,3,plum);r(5,11,5,1,ink);r(7,9,1,5,ink);r(15,12,2,2,pink);r(17,9,2,2,sea);spark(12,4,teal)
 }else if(id==='trial'){
  r(9,5,6,8,violet);r(10,5,4,7,snow);r(8,4,8,2,snow);
  for(let j=0;j<6;j++)r(9-j,10+j,6+j*2,2,violet);
  r(4,16,16,4,plum);r(6,19,12,2,plum);r(5,15,14,4,sea);r(7,13,10,4,teal);r(7,14,2,2,snow);r(13,16,2,2,snow);spark(17,6,teal);spark(6,9,pink)
 }else if(id==='debate'){
  for(let [x,y,f] of [[2,5,teal],[9,11,pink]]){r(x,y,13,7,f);r(x+1,y-1,11,9,f);r(x+2,y+7,3,3,f);for(let i=0;i<3;i++)r(x+2+4*i,y+3,2,1,ink)}
 }else if(id==='history'){
  r(6,5,12,14,gold);r(4,6,16,11,sun);r(5,7,14,8,snow);r(6,8,12,6,ink);r(8,10,3,1,teal);r(11,11,3,1,teal);r(7,17,10,3,gold);r(5,19,14,2,sun);r(15,16,2,1,red)
 }else{
  for(let [x,y,f] of [[5,8,pink],[10,3,violet],[14,8,sun],[9,12,teal]]){r(x,y,5,7,f);r(x-1,y+1,7,4,f);r(x,y+6,5,2,plum);r(x+1,y,2,2,snow)}
  spark(4,4,sun);spark(20,16,snow)
 }
 return c
}
function sprite(id){return tile(document.createElement('canvas'),id)}
function backdrop(){
 const c=document.querySelector('#sky'),w=c.width=Math.floor(c.clientWidth/2),h=c.height=Math.floor(c.clientHeight/2),g=c.getContext('2d');
 let seed=701;function rnd(){seed=seed*16807%2147483647;return seed/2147483647}
 for(let i=0;i<w*h/420;i++){let x=0|rnd()*w,y=0|rnd()*h;g.fillStyle=[snow,pink,violet,teal][i%4];g.globalAlpha=.24+rnd()*.54;g.fillRect(x,y,1,1);if(i%17===0){g.fillRect(x-1,y,3,1);g.fillRect(x,y-1,1,3)}}
 g.globalAlpha=1;
 for(let j=0;j<3;j++)for(let x=0;x<w;x+=4){let y=h-12-(3-j)*Math.pow(Math.abs(x/w-.5)*2,4)*38-(3-j)*(Math.sin(x*.038+j)*5+rnd()*3);g.fillStyle=['#34204c','#241936','#100d22'][j];g.fillRect(x,Math.floor(y),4,h)}
}
function parade(c,t,state){
 c.width=320;c.height=106;let g=c.getContext('2d');g.imageSmoothingEnabled=false;
 let grad=g.createLinearGradient(0,0,0,100);grad.addColorStop(0,'#302051');grad.addColorStop(1,'#e45977');g.fillStyle=grad;g.fillRect(0,0,320,106);
 g.fillStyle=sun;g.beginPath();g.arc(259,46,29,0,Math.PI*2);g.fill();
 for(let x=0;x<320;x+=8){let h=12+(x*17%37);g.fillStyle='#35204b';g.fillRect(x,95-h,8,h);g.fillStyle='#ef907f';g.fillRect(x+3,98-h,2,3)}
 g.fillStyle=ink;g.fillRect(0,89,320,17);
 for(let x=0;x<320;x+=12){g.fillStyle=plum;g.fillRect(x,94,8,2)}
 let x=205-t*30;
 if((state&3)===2)for(let j=0;j<6;j++){let y=56+Math.round(6*Math.sin(j+t));g.fillStyle=j%2?sea:teal;g.fillRect(x+45+j*12,y,16,22-j*2);g.fillStyle=sun;g.fillRect(x+45+j*12,y-4,8,5)}
 if(state&3)g.drawImage(sprite(state&4?'old':'worlds'),x,19,72,72);
 else g.drawImage(sprite('ghost'),x+18,30,48,48);
 for(let j=0;j<3;j++)g.drawImage(sprite(j===1?'old':'ghost'),10+j*24,66,24,24)
}