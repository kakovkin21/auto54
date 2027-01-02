(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.InterchangeCompare=api})(globalThis,()=>{
 // Do not strip punctuation, leading zeros or suffixes: they may differentiate OE parts.
 const number=value=>String(value??'').trim().toUpperCase();
 function compare(a,b){
  const recipient=a?.parts||[],donor=b?.parts||[];
  const byNo=new Map();
  for(const p of donor){const n=number(p.oem);if(n){if(!byNo.has(n))byNo.set(n,[]);byNo.get(n).push(p)}}
  const matches=[],recipientOnly=[],donorOnly=[],matched=new Set();
  for(const p of recipient){const n=number(p.oem),others=byNo.get(n);
   if(n&&others?.length){matched.add(n);for(const d of others)matches.push({oem:n,recipient:p,donor:d,status:'identical-reference-candidate'});}
   else recipientOnly.push(p);
  }
  for(const p of donor)if(!matched.has(number(p.oem)))donorOnly.push(p);
  return {matches,recipientOnly,donorOnly};
 }
 return {compare};
});
