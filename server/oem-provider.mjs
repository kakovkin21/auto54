// Server-only adapter for documented SoloCatalog REST endpoints.
// https://solocatalog.com/api
const BASE='https://solocatalog.com/api/v1';
export function identifier(value) {
 const id=String(value??'').trim().toUpperCase().replace(/\s+/g,'');
 if(/^[A-HJ-NPR-Z0-9]{17}$/.test(id)||/^[A-Z0-9]{3,8}-?\d{5,8}$/.test(id))return id;
 throw new Error('Enter a full 17-character VIN or FRAME with a hyphen and serial.');
}
export function keyword(value) {
 const q=String(value??'').trim();
 if(!q||q.length>80||/[\x00-\x1f]/.test(q))throw new Error('Enter a component name or OEM reference (1–80 characters).');
 return q;
}
const scalar=(...a)=>a.find(x=>typeof x==='string'&&x.trim()||typeof x==='number')??'';
export function normalizeParts(payload) {
 const results=[],seen=new Set();
 function visit(x,depth=0){
  if(!x||typeof x!=='object'||depth>10||results.length>=200)return;
  if(Array.isArray(x)){x.forEach(v=>visit(v,depth+1));return}
  const name=String(scalar(x.name,x.partName,x.description,x.title));
  const oem=String(scalar(x.partNumber,x.oemNumber,x.oem,x.articleNumber,x.number));
  if(name&&oem&&/^[A-Za-z0-9 ._/-]{3,40}$/.test(oem)){
   const status=x.fitmentStatus==='vin-confirmed'?'vin-confirmed':'catalogue-candidate';
   const row={name:name.slice(0,200),oem,status,quantity:String(scalar(x.quantity,x.qty)).slice(0,60),callout:String(scalar(x.callout,x.pnc)).slice(0,60)};
   const key=JSON.stringify(row);
   if(!seen.has(key)){seen.add(key);results.push(row)}
  }
  for(const [k,v] of Object.entries(x))if(!['applicability','replacements','supersessions','crossReferences','alternatives','relatedParts','alternates'].includes(k))visit(v,depth+1);
 }
 visit(payload);return results;
}
export function normalizeVehicle(data) {
 const x=data?.vehicle??data?.data??data??{};
 return {make:String(scalar(x.manufacturer,x.make,x.brand)),model:String(scalar(x.model,x.modelName)),engine:String(scalar(x.engine,x.engineCode)),productionDate:String(scalar(x.productionDate,x.productionMonth)),region:String(scalar(x.catalogueRegion)),group:String(scalar(x.catalogueGroupCode)),resolution:String(scalar(x.catalogueResolutionStatus))};
}
export function createProvider({key,fetchImpl=fetch}={}) {
 async function call(path,body) {
  if(!key){const e=new Error('Provider key is not configured.');e.status=503;throw e}
  const response=await fetchImpl(BASE+path,{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(body),redirect:'error',signal:AbortSignal.timeout(30000)});
  if(!response.ok){const e=new Error(({401:'Provider authorization failed.',402:'Provider quota or subscription is unavailable.',404:'No supported catalogue record was found.',429:'Provider request limit reached.'})[response.status]||'Provider temporarily unavailable.');e.status=[401,402,404,429].includes(response.status)?response.status:502;throw e}
  return {payload:await response.json(),remaining:response.headers.get('x-search-remaining')};
 }
 return {
  async decode(value){const vin=identifier(value);const {payload,remaining}=await call('/vin/decode',{vin,lang:'en'});return {provider:'SoloCatalog',vehicle:normalizeVehicle(payload),remaining};},
  async search(value,query){const vin=identifier(value),q=keyword(query);const {payload,remaining}=await call('/lookup',{vin,q,lang:'en'});return {provider:'SoloCatalog',vehicle:normalizeVehicle(payload),parts:normalizeParts(payload),remaining};}
 };
}
