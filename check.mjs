// Velvet Glitch · bboxy450 · Keep origin and credit attached. https://github.com/bboxy450/bboxy450-velvet-glitch/blob/main/ATTRIBUTION.md
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
async function load(name){
 const {instance:{exports:e}}=await WebAssembly.instantiate(read(name+'.wasm'),{bboxy:{key:()=>0,text:()=>{}}})
 e.frame(0);return e
}
const {replay}=await load('ghost'),{candidates,next}=await load('rules')
for(let guard of [0,1])for(let slot=0;slot<4;slot++){
 let seq=['R','N','S'];seq.splice(slot,0,'D')
 let ledger=[],edition=0
 assert.equal(replay(slot,guard,0),0)
 seq.forEach((e,i)=>{
 if(e==='R'){edition=1;ledger=[]}
 else if(ledger.length===Number(e==='S')&&(!guard||edition===Number(e!=='D')))ledger.push(e)
 assert.equal(replay(slot,guard,i+1),ledger.length+(edition&&ledger.includes('D')?4:0))
 })
 assert.equal(replay(slot,guard,4),slot===1&&!guard?6:2)
}
const policies=[15,0,10,12,14,8]
for(let k=0;k<16;k++)for(let v=0;v<16;v++){
 assert.equal(candidates(k,v),policies.reduce((s,p,i)=>s+(((p^v)&k)?0:2**i),0))
}
let questions=0
for(const [i,p] of policies.entries()){
 let k=0,v=0,n=0
 while(next(k,v)<4){
 let b=1<<next(k,v);assert.equal(k&b,0);k|=b;v|=p&b;assert(++n<=3)
 }
 questions+=n;assert.equal(candidates(k,v),1<<i)
}
assert.equal(questions,16)
const graph=JSON.parse(read('graph.json')),docs=JSON.parse(read('research.json'))
assert.equal(Object.keys(graph).length,10)
let reached=new Set(['spec'])
for(const k of reached){assert(docs[k].length>1000);for(const n of graph[k].links)reached.add(n)}
assert.equal(reached.size,10)
assert.equal((docs.atlas.match(/id="future/g)||[]).length,12)
assert.equal((docs.debate.match(/<tr>/g)||[]).length,13)
for(const n of Object.values(docs))assert(!/\/Users\/|\[\[|<script|javascript:|seat:|file:\/\//i.test(n))
console.log('PASS: 40 parade prefixes, 256 rule masks, 6 adaptive paths, 10 connected essays, 24 branches')
