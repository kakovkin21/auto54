import test from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {identifier,keyword,createProvider,normalizeParts} from '../server/oem-provider.mjs';
const require=createRequire(import.meta.url);
const {brands}=require('../japanese-directory.js');
const swaps=require('../swap-plans.js');
test('directory covers all major domestic makes plus export and truck marques',()=>{
 assert.equal(brands.length,18);
 assert.equal(brands.reduce((n,b)=>n+b.models.length,0),554);
 for(const make of ['Toyota','Lexus','Nissan','Infiniti','Honda','Acura','Mazda','Mitsubishi','Subaru','Suzuki','Daihatsu','Isuzu','Mitsuoka','Hino','Mitsubishi Fuso','UD Trucks','Datsun','Scion'])assert.ok(brands.some(b=>b.make===make));
 assert.ok(brands.find(b=>b.make==='Toyota').models.includes('Mark II'));
});
test('all swap examples separate factory donor facts from compatibility evidence',()=>{
 assert.equal(swaps.length,4);
 for(const p of swaps){assert.ok(p.sources.every(x=>x[1].startsWith('https://')));assert.ok(p.parts.every(x=>['Engineering check','Donor candidate','Safety review'].includes(x[2])));assert.ok(p.parts.some(x=>x[0].includes('Brakes')))}
 assert.ok(swaps[0].donors.some(x=>x.includes('UCF20')));
});
test('full VIN or FRAME only; reject partial identifiers and oversized queries',()=>{
 assert.equal(identifier(' cs2a-3009578 '),'CS2A-3009578');
 assert.equal(identifier('1HGCM82633A004352'),'1HGCM82633A004352');
 assert.throws(()=>identifier('CS2A'));assert.throws(()=>identifier('https://evil.test'));
 assert.throws(()=>keyword('x'.repeat(81)));
});
test('provider sends authenticated POST to documented routes, preserves unknown candidate status',async()=>{
 const calls=[];const provider=createProvider({key:'fixture-not-a-real-key',fetchImpl:async(url,options)=>{
  calls.push({url,options});
  return new Response(JSON.stringify(url.endsWith('/lookup')?{parts:[{partNumber:'TEST-001',name:'Fixture filter',fitmentStatus:'vin-confirmed'},{partNumber:'TEST-002',name:'Fixture gasket'}]}:{manufacturer:'Fixture',model:'Example',engine:'Example engine'}),{headers:{'X-Search-Remaining':'99'}});
 }});
 const decoded=await provider.decode('CS2A-3009578');assert.equal(decoded.vehicle.model,'Example');
 const result=await provider.search('CS2A-3009578','oil filter');assert.equal(result.parts[0].status,'vin-confirmed');assert.equal(result.parts[1].status,'catalogue-candidate');
 assert.equal(calls[0].url,'https://solocatalog.com/api/v1/vin/decode');assert.equal(calls[1].url,'https://solocatalog.com/api/v1/lookup');
 assert.deepEqual(JSON.parse(calls[1].options.body),{vin:'CS2A-3009578',q:'oil filter',lang:'en'});
 assert.equal(calls[1].options.headers.Authorization,'Bearer fixture-not-a-real-key');
 assert.equal(result.remaining,'99');
});
test('no credentials or provider quota produces explicit failure, not fake data',async()=>{
 await assert.rejects(createProvider().decode('CS2A-3009578'),e=>e.status===503);
 const p=createProvider({key:'fixture',fetchImpl:async()=>new Response('{}',{status:402})});
 await assert.rejects(p.search('CS2A-3009578','oil filter'),e=>e.status===402);
 assert.deepEqual(normalizeParts({error:'none',vehicle:{name:'Example'}}),[]);
});
test('nested replacements are not interpreted as independent confirmed parts',()=>{
 const rows=normalizeParts({parts:[{oem:'TEST-001',name:'Fixture',supersessions:[{oem:'TEST-002',name:'Other fixture',fitmentStatus:'vin-confirmed'}]}]});
 assert.equal(rows.length,1);assert.equal(rows[0].status,'catalogue-candidate');
});
const {compare}=require('../interchange-compare.js');
test('interchange comparison matches references without asserting fitment or stripping suffixes',()=>{
 const a={parts:[{oem:' 001-ABC ',name:'Fixture',status:'vin-confirmed'},{oem:'001-ABC-B',name:'Different suffix'},{oem:'01-ABC',name:'Different leading zeros'}]};
 const b={parts:[{oem:'001-abc',name:'Donor fixture'},{oem:'001ABC',name:'Punctuation differs'}]};
 const result=compare(a,b);assert.equal(result.matches.length,1);assert.equal(result.matches[0].status,'identical-reference-candidate');assert.equal(result.recipientOnly.length,2);assert.equal(result.donorOnly.length,1);
});
test('empty part responses do not fabricate compatibility',()=>assert.deepEqual(compare({parts:[]},{parts:[]}),{matches:[],recipientOnly:[],donorOnly:[]}));
