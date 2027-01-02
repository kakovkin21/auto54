/* Vehicle identification helpers. No network request is made by parsing. */
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.VehicleIdentification=api;
})(typeof globalThis==='object'?globalThis:this,function(){
  'use strict';
  const VIN=/^[A-HJ-NPR-Z0-9]{17}$/;
  const values={A:1,B:2,C:3,D:4,E:5,F:6,G:7,H:8,J:1,K:2,L:3,M:4,N:5,P:7,R:9,S:2,T:3,U:4,V:5,W:6,X:7,Y:8,Z:9};
  const weights=[8,7,6,5,4,3,2,10,0,9,8,7,6,5,4,3,2];
  const toyotaMark='https://www.toyota-global.com/company/history_of_toyota/75years/vehicle_lineage/car/id60013052/index.html';
  const toyotaChaser='https://www.toyota-global.com/company/history_of_toyota/75years/vehicle_lineage/car/id60011062/index.html';
  const skyline='https://www.nissan-global.com/EN/HERITAGE_COLLECTION/skyline.html';
  const frameReferences={
    JZX100:{make:'Toyota',models:'Mark II / Chaser (among model variants)',engine:'1JZ family; turbo or naturally aspirated depending on grade',sources:[['Toyota Mark II lineage',toyotaMark],['Toyota Chaser lineage',toyotaChaser]]},
    JZX101:{make:'Toyota',models:'Mark II / Chaser (among model variants)',engine:'2JZ-GE in documented representative grades',sources:[['Toyota Mark II lineage',toyotaMark],['Toyota Chaser lineage',toyotaChaser]]},
    GX100:{make:'Toyota',models:'Mark II / Chaser (among model variants)',engine:'1G-FE in documented representative grades',sources:[['Toyota Mark II lineage',toyotaMark],['Toyota Chaser lineage',toyotaChaser]]},
    BNR32:{make:'Nissan',models:'Skyline GT-R R32',engine:'RB26DETT family',sources:[['Nissan Skyline Heritage Collection',skyline]]},
    BCNR33:{make:'Nissan',models:'Skyline GT-R R33',engine:'RB26DETT family',sources:[['Nissan Skyline Heritage Collection',skyline],['Nissan GT-R V-Spec reference','https://www.nissan-global.com/EN/HERITAGE_COLLECTION/skyline_gt-r_1997.html']]},
    BNR34:{make:'Nissan',models:'Skyline GT-R R34',engine:'RB26DETT family',sources:[['Nissan Skyline Heritage Collection',skyline],['Nissan GT-R V-Spec II reference','https://www.nissan-global.com/EN/HERITAGE_COLLECTION/280_skyline_gt-r_v-spec_ii.html']]},
    ER34:{make:'Nissan',models:'Skyline R34 (25GT Turbo example)',engine:'Exact engine and grade require verification',sources:[['Nissan Skyline Heritage Collection',skyline]]},
    EK9:{make:'Honda',models:'Civic Type R',engine:'B16B in 1997 factory specification',sources:[['Honda 1997 Civic Type R specifications','https://www.honda.co.jp/factbook/auto/CIVIC/19970822/cv97-013.html']]}
  };
  const makerLinks={
    MITSUBISHI:['Mitsubishi US genuine parts','https://parts.mitsubishicars.com/'],
    TOYOTA:['Toyota US genuine parts','https://www.toyota.com/owners/genuine-parts/'],
    NISSAN:['Nissan US genuine parts','https://parts.nissanusa.com/']
  };
  function normalize(value){return String(value??'').trim().toUpperCase().replace(/\s+/g,'')}
  function checkDigit(vin){
    if(!VIN.test(vin))return null;
    const sum=[...vin].reduce((n,c,i)=>n+(c>='0'&&c<='9'?Number(c):values[c])*weights[i],0);
    return sum%11===10?'X':String(sum%11);
  }
  function parse(value,localFrames=[]){
    const id=normalize(value);
    if(VIN.test(id))return {type:'vin',id,wmi:id.slice(0,3),descriptor:id.slice(3,8),check:id[8],expectedCheck:checkDigit(id),yearCode:id[9],plantCode:id[10],sequence:id.slice(11)};
    const codes=[...new Set([...localFrames,...Object.keys(frameReferences)])].sort((a,b)=>b.length-a.length);
    if(codes.includes(id))return {type:'frame',id,frame:id,serial:'',reference:frameReferences[id]||null,local:localFrames.includes(id)};
    for(const frame of codes){
      if(id.startsWith(frame)&&/^-?\d{5,8}$/.test(id.slice(frame.length))){
        return {type:'frame',id,frame,serial:id.slice(frame.length).replace(/^-/,'') ,reference:frameReferences[frame]||null,local:localFrames.includes(frame)};
      }
    }
    const explicit=id.match(/^([A-Z0-9]{3,8})-(\d{5,8})$/);
    if(explicit&&/[A-Z]/.test(explicit[1]))return {type:'frame',id,frame:explicit[1],serial:explicit[2],reference:null,local:false};
    return {type:'invalid',id};
  }
  function apiURL(vin,year){
    if(!VIN.test(vin))throw new Error('Invalid VIN format');
    const y=String(year??'').trim();
    if(y&&(!/^\d{4}$/.test(y)||Number(y)<1980||Number(y)>new Date().getFullYear()+2))throw new Error('Enter a model year from 1980 to two years ahead, or leave it blank.');
    const url=new URL('https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVinValues/'+encodeURIComponent(vin));
    url.searchParams.set('format','json');if(y)url.searchParams.set('modelyear',y);
    return url.toString();
  }
  const fields=[['Make','Make'],['Model','Model'],['ModelYear','Model year'],['Trim','Trim'],['Series','Series'],['VehicleType','Vehicle type'],['BodyClass','Body'],['EngineModel','Engine model'],['DisplacementL','Displacement (L)'],['EngineCylinders','Cylinders'],['EngineHP','Engine power (hp)'],['EngineKW','Engine power (kW)'],['FuelTypePrimary','Fuel'],['TransmissionStyle','Transmission'],['TransmissionSpeeds','Transmission speeds'],['DriveType','Drive'],['PlantCountry','Plant country'],['PlantCity','Plant city'],['CurbWeightLB','Curb weight (lb)'],['GVWR','Gross weight rating'],['WheelBaseShort','Wheelbase (in)']];
  function extract(payload){
    const row=payload&&Array.isArray(payload.Results)&&payload.Results[0];
    if(!row||typeof row!=='object')throw new Error('No usable response from NHTSA.');
    const display=fields.filter(([k])=>row[k]!==null&&row[k]!==undefined&&String(row[k]).trim()!==''&&!/^not applicable$/i.test(String(row[k]).trim())).map(([k,label])=>({label,value:String(row[k]).trim()}));
    const code=String(row.ErrorCode??'');const error=String(row.ErrorText??'');
    const clean=code.trim()==='0';
    const hasIdentity=Boolean(String(row.Make??'').trim()&&String(row.Model??'').trim());
    return {display,code,error,clean,hasIdentity,make:String(row.Make??'')};
  }
  function researchURL(frame,component,reference){
    // Share only a model/frame code and component/reference, not an individual VIN/serial.
    return 'https://www.google.com/search?q='+encodeURIComponent([frame,component,reference||'', 'OEM parts'].filter(Boolean).join(' '));
  }
  return {parse,normalize,checkDigit,apiURL,extract,frameReferences,makerLinks,researchURL};
});
