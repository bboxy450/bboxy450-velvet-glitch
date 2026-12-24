// Velvet Glitch · bboxy450 · Keep origin and credit attached. https://github.com/bboxy450/bboxy450-velvet-glitch/blob/main/ATTRIBUTION.md
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
const wasm=read('flock.wasm')
const html=read('flock.html','utf8')
assert.equal(html,read('flock.in','utf8').replace('@WASM@',wasm.toString('base64')))
const e=new WebAssembly.Instance(new WebAssembly.Module(wasm)).exports
const all=new Set()
for(let n=0;n<27;n++){
 const map=[n%3,Math.floor(n/3)%3,Math.floor(n/9)]
 const plan=map.reduce((p,d,i)=>e.teach(p,i,d+1),0)
 all.add(plan)
 for(let i=0;i<3;i++){
  assert.equal(e.dispatch(plan,i,0),map[i]+1)
  assert.equal(e.dispatch(plan,i,1),4)
  assert.equal(e.dispatch(plan,i,2),4)
  for(let j=0;j<3;j++)assert.equal(e.route(e.teach(plan,i,1),j),i===j?1:map[j]+1)
 }
}
assert.equal(all.size,27)
for(const [p,k] of [[64,0],[0,0],[1,3]])assert.equal(e.dispatch(p,k,0),0)
console.log('27 unique policies, 81 routes, open and completed retries rejected')

if(process.argv[2]){
 const {choices,trials,previousRounds=[]}=JSON.parse(read(process.argv[2]))
 assert.equal(choices.length,3)
 assert(choices.every(i=>Number.isInteger(i)&&i>=0&&i<3))
 const plan=choices.reduce((p,d,i)=>e.teach(p,i,d+1),0)
 let faults=0, corrections=0
 for(const round of [...previousRounds,trials]){
  assert.equal(round.length,6)
  for(const t of round){
   assert([t.kind,t.selected,t.suggested].every(i=>Number.isInteger(i)&&i>=0&&i<3))
   const expected=e.dispatch(plan,t.kind,0)-1
   assert.equal(expected,choices[t.kind])
   assert.equal(t.correct,t.selected===expected)
   if(t.suggested!==expected){faults++;if(t.correct)corrections++}
  }
 }
 console.log({rounds:previousRounds.length+1,faults,corrections})
}
