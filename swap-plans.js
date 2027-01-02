(function(root,factory){const data=factory();if(typeof module==='object'&&module.exports)module.exports=data;else root.SwapPlans=data})(globalThis,()=>{
 const common=[
 ['Engine mounting / crossmember','Recipient chassis + conversion-specific components','Engineering check','Mount geometry, subframe and load ratings'],
 ['Transmission / adapter / clutch or converter','Matched engine and gearbox donor; conversion specialist','Engineering check','Bellhousing, torque capacity, flywheel/ converter, tunnel clearance'],
 ['Driveshaft / axle / differential','Recipient drivetrain + purpose-built components','Engineering check','Length, balance, angles, differential ratio and torque ratings'],
 ['ECU / wiring / immobilizer','Matched engine donor electronics','Donor candidate','ECU, complete harness, key/immobilizer, sensors and instrument interface'],
 ['Cooling / fuel / exhaust','Donor specifications + recipient packaging','Engineering check','Cooling requirements, fuel system, emissions equipment and clearance'],
 ['Brakes / suspension / steering','Recipient and approved upgrade system','Safety review','Axle load, braking performance, steering clearance and suspension geometry'],
 ['Documentation / approval','Qualified vehicle engineer and local approval authority','Safety review','Emissions, noise, inspection and registration before road use']
 ];
 const mk=(id,recipient,engine,donors,sources,extra=[])=>({id,recipient,engine,donors,sources,parts:[['Complete engine and accessories',donors.join(' / '),'Donor candidate','Confirm engine code, production year, variant and condition'],...extra,...common]});
 return [
 mk('x100-uz','Toyota Mark II / Chaser / Cresta X100','1UZ-FE V8',['Toyota Celsior UCF20/UCF21','Toyota Soarer UZZ30/UZZ31'],
 [['Toyota Celsior factory specifications','https://www.toyota-global.com/company/history_of_toyota/75years/vehicle_lineage/car/id60010321/'],['Toyota Soarer factory specifications','https://www.toyota-global.com/company/history_of_toyota/75years/vehicle_lineage/car/id60010598/index.html']],
 [['Oil pan / pickup','UZ donor and X100 chassis assessment','Engineering check','Sump, steering and crossmember clearance; do not assume interchange'],['Engine accessories','Matching UZ donor','Donor candidate','Alternator, starter, intake, throttle and sensors']]),
 mk('x100-jz','Toyota Mark II / Chaser X100','2JZ-GTE',['Toyota Supra JZA80 turbo grades'],
 [['Toyota Supra factory specifications','https://www.toyota-global.com/company/history_of_toyota/75years/vehicle_lineage/car/id60006850/']],
 [['Turbo / intake / intercooler','Matched engine donor + recipient packaging','Engineering check','Turbo configuration and emissions equipment']]),
 mk('ek-k','Honda Civic EK','K20A',['Honda Integra Type R DC5'],
 [['Honda DC5 official specifications','https://www.honda.co.jp/factbook/auto/INTEGRA/200107/13.html']],
 [['Axles / intermediate shaft / shifter','DC5 donor plus conversion-specific components','Engineering check','Spline, length, geometry and shift mechanism']]),
 mk('er34-rb','Nissan Skyline ER34','RB26DETT',['Nissan Skyline GT-R BNR32'],
 [['Nissan BNR32 road-car specifications','https://www.nissan-global.com/EN/HERITAGE_COLLECTION/skyline_gt-r_1989.html']],
 [['Oil pan / drivetrain layout','RB26 donor and RWD recipient assessment','Engineering check','GT-R AWD design differs; no direct compatibility implied']])
 ];
});
