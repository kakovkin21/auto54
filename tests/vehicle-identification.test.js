const test=require('node:test');
const assert=require('node:assert/strict');
const VI=require('../vehicle-identification.js');

test('local VIN checks preserve assigned VIN and calculate the US ninth character',()=>{
  const result=VI.parse(' 1hgcm82633a004352 ');
  assert.equal(result.type,'vin');
  assert.equal(result.wmi,'1HG');
  assert.equal(result.check,'3');
  assert.equal(result.expectedCheck,'3');
  assert.equal(VI.parse('1HGCM82643A004352').expectedCheck,'3');
  assert.equal(VI.parse('1HGCM826I3A004352').type,'invalid');
  assert.equal(VI.parse('1HGCM82633A004352!').type,'invalid');
});

test('frame-only and serial examples are recognized without assigning exact trim',()=>{
  for(const sample of ['cs2a-3009578','CS2A3009578',' CS2A - 3009578 ']){
    const p=VI.parse(sample,['CS2A']);
    assert.equal(p.type,'frame');assert.equal(p.local,true);assert.equal(p.serial,'3009578');
  }
  assert.equal(VI.parse('CS2A',['CS2A']).serial,'');
  assert.equal(VI.parse('EK9-1234567').reference.make,'Honda');
  assert.match(VI.parse('JZX100').reference.models,/Mark II \/ Chaser/);
  assert.equal(VI.parse('ABC-1234567').reference,null);
  assert.equal(VI.parse('123456-1234567').type,'invalid');
  assert.equal(VI.parse('CS2A-123456789',['CS2A']).type,'invalid');
});

test('official API URL accepts explicit year and rejects malformed VIN/year',()=>{
  const url=new URL(VI.apiURL('1HGCM82633A004352','2003'));
  assert.equal(url.hostname,'vpic.nhtsa.dot.gov');
  assert.equal(url.pathname,'/api/vehicles/DecodeVinValues/1HGCM82633A004352');
  assert.equal(url.searchParams.get('format'),'json');
  assert.equal(url.searchParams.get('modelyear'),'2003');
  assert.throws(()=>VI.apiURL('CS2A-3009578','2003'));
  assert.throws(()=>VI.apiURL('1HGCM82633A004352','bad'));
});

test('NHTSA response extraction preserves error state and never invents missing specs',()=>{
  const result=VI.extract({Results:[{Make:'HONDA',Model:'Accord',ModelYear:'2003',EngineHP:'',DriveType:null,ErrorCode:'0',ErrorText:'0 - VIN decoded clean'}]});
  assert.equal(result.clean,true);assert.equal(result.hasIdentity,true);
  assert.deepEqual(result.display.map(d=>d.label),['Make','Model','Model year']);
  const partial=VI.extract({Results:[{Make:'HONDA',Model:'',ErrorCode:'1',ErrorText:'Check digit error'}]});
  assert.equal(partial.clean,false);assert.equal(partial.hasIdentity,false);
  assert.throws(()=>VI.extract({Results:[]}));
});

test('component search is explicit and does not include an individual serial',()=>{
  const url=new URL(VI.researchURL('CS2A','Front wheel bearing','MR403500'));
  assert.equal(url.searchParams.get('q'),'CS2A Front wheel bearing MR403500 OEM parts');
  assert.equal(url.hostname,'www.google.com');
});
