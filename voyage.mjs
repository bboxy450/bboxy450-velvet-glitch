// Velvet Glitch · bboxy450 · Keep origin and credit attached. https://github.com/bboxy450/bboxy450-velvet-glitch/blob/main/ATTRIBUTION.md
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
const names=['crab-taxi','twin-tides','bucket-moon','hotel-kevin']
const mod=new WebAssembly.Module(read('world.wasm'))
async function replay(route){
 let next,reply,boxes=0
 const e=new WebAssembly.Instance(mod,{bboxy:{
 input(p){const v=new DataView(e.memory.buffer);v.setFloat32(p+8,390,true);v.setFloat32(p+12,844,true)},
 camera(){},look(){},box_yaw(...args){boxes++;assert(args.every(Number.isFinite))},
 recv(_,n,p){if(next===undefined)return -2;new Uint8Array(e.memory.buffer)[p]=next;next=undefined;return 1},
 send(_,n,p){assert.equal(reply,undefined);reply=new Uint8Array(e.memory.buffer)[p];return 0}
 }}).exports
 const unique=new Set()
 assert.equal(e.visited(),0)
 for(const name of route){
 const i=names.indexOf(name)
 assert(i>=0)
 next=i;e.frame(.1)
 next=(i+1)%4;e.frame(.1)
 for(let j=0;j<9;j++)e.frame(.1)
 assert.equal(reply,i);reply=undefined
 next=4;e.frame(.1)
 unique.add(name)
 assert.equal(e.visited(),[...unique].reduce((m,s)=>m|(1<<names.indexOf(s)),0))
 }
 assert(boxes>100)
 return [...unique]
}
if(process.argv[2]){
 const t=JSON.parse(read(process.argv[2]))
 assert.deepEqual(await replay(t.route),t.expected)
 console.log('Route matches',t.expected)
}else{
 let wins=0
 for(let n=0;n<256;n++){
 const route=Array.from({length:4},(_,j)=>names[(n>>(2*j))&3])
 if((await replay(route)).length===4)wins++
 }
 assert.equal(wins,24)
 console.log('256 routes, 24 full crews, competing departures ignored')
}
