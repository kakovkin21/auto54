/* Curated nameplate directory, not an exhaustive production or fitment dataset. */
(function(root,factory){const result=factory();if(typeof module==='object'&&module.exports)module.exports=result;else root.JapaneseDirectory=result})(globalThis,()=>{
 const source='https://www.jama.or.jp/english/about/profile.html';
 const entries=[
 ['Toyota','https://global.toyota/en/','86|Alphard|Allion|Altezza|Aqua|Aristo|Aurion|Avensis|bB|Belta|Blade|Brevis|C-HR|Caldina|Camry|Carina|Carina ED|Celica|Celsior|Century|Chaser|Coaster|Comfort|Corolla|Corolla Axio|Corolla Fielder|Corolla Cross|Corona|Corsa|Cresta|Crown|Curren|Duet|Dyna|Estima|FJ Cruiser|Fortuner|GR Corolla|GR Yaris|Grand Hiace|Granvia|Harrier|Hiace|Highlander|Hilux|Hilux Surf|iQ|Ipsum|Isis|ist|Kluger|Land Cruiser|Land Cruiser Prado|LiteAce|Mark II|Mark II Blit|Mark X|MasterAce|Megacruiser|Mirai|MR2|MR-S|Nadia|Noah|Opa|Passo|Platz|Porte|Premio|Prius|Probox|Ractis|Raize|RAV4|Regius|Roomy|Rush|Sienta|Soarer|Spade|Sprinter|Starlet|Succeed|Supra|Tacoma|Tercel|TownAce|Tundra|Vanguard|Vellfire|Verossa|Vista|Vitz|Voltz|Voxy|WiLL|Windom|Wish|Yaris'],
 ['Lexus','https://www.lexus.com/','CT|ES|GS|GX|HS|IS|LBX|LC|LFA|LM|LS|LX|NX|RC|RX|RZ|SC|TX|UX'],
 ['Nissan','https://www.nissan-global.com/EN/','180SX|200SX|240SX|300ZX|AD|Almera|Altima|Ariya|Atlas|Avenir|Bluebird|Bluebird Sylphy|Caravan|Cedric|Cefiro|Cherry|Civilian|Clipper|Cube|Dayz|Dualis|Elgrand|Expert|Fairlady Z|Figaro|Fuga|Gloria|GT-R|Juke|Kicks|Lafesta|Langley|Laurel|Leaf|Leopard|Liberty|March|Maxima|Micra|Moco|Murano|Navara|Note|NX|Otti|Pao|Pathfinder|Patrol|Pino|Prairie|Presage|Presea|President|Primera|Pulsar|Qashqai|Quest|Rasheen|R'+'nessa|Rogue|Safari|Sakura|Serena|Silvia|Skyline|Stagea|Sunny|Sylphy|Teana|Terrano|Tiida|Titan|Vanette|Wingroad|X-Trail|Xterra'],
 ['Infiniti','https://www.infiniti.com/','EX|FX|G|I|J|JX|M|Q30|Q40|Q45|Q50|Q60|Q70|QX30|QX50|QX55|QX56|QX60|QX70|QX80'],
 ['Honda','https://global.honda/en/','Accord|Acty|Airwave|Ascot|Avancier|Beat|Capa|City|Civic|Civic Ferio|Clarity|Concerto|CR-V|CR-X|CR-Z|Crossroad|Domani|Edix|Element|Elysion|Fit|Fit Aria|Freed|Grace|HR-V|Insight|Inspire|Integra|Jade|Jazz|Legend|Life|Logo|Mobilio|N-Box|N-One|N-Van|N-WGN|NSX|Odyssey|Orthia|Partner|Passport|Pilot|Prelude|Ridgeline|S2000|S660|Saber|Shuttle|Stepwgn|Stream|Today|Torneo|Vamos|Vezel|Z|Zest|ZR-V'],
 ['Acura','https://www.acura.com/','CL|CSX|EL|ILX|Integra|Legend|MDX|NSX|RDX|RL|RLX|RSX|SLX|TL|TLX|TSX|ZDX'],
 ['Mazda','https://www.mazda.com/en/','121|323|626|929|Atenza|Axela|AZ-1|AZ-Wagon|B-Series|Biante|Bongo|BT-50|Capella|Carol|Cosmo|CX-3|CX-30|CX-5|CX-50|CX-60|CX-7|CX-70|CX-8|CX-80|CX-9|CX-90|Demio|Efini MS-8|Eunos 500|Eunos 800|Familia|Flair|Lantis|Luce|Mazda2|Mazda3|Mazda6|Millenia|MPV|MX-3|MX-5|MX-6|MX-30|Premacy|Proceed|Roadster|RX-7|RX-8|Scrum|Sentia|Tribute|Verisa'],
 ['Mitsubishi','https://www.mitsubishi-motors.com/en/','3000GT|ASX|Airtrek|Carisma|Challenger|Chariot|Colt|Debonair|Delica|Diamante|Dingo|Eclipse|Eclipse Cross|eK|Endeavor|Eterna|FTO|Galant|Grandis|GTO|i|i-MiEV|Jeep|L200|L300|L400|Lancer|Lancer Cedia|Lancer Evolution|Legnum|Libero|Minica|Minicab|Mirage|Montero|Outlander|Pajero|Pajero iO|Pajero Mini|Pajero Sport|Proudia|RVR|Sapporo|Sigma|Space Star|Starion|Toppo|Town Box|Triton|Xpander'],
 ['Subaru','https://www.subaru.co.jp/en/','Alcyone|Ascent|Baja|BRZ|Crosstrek|Dex|Domingo|Exiga|Forester|Impreza|Legacy|Levorg|Libero|Lucra|Outback|Pleo|Pleo Plus|R1|R2|Rex|Sambar|Solterra|Stella|SVX|Traviq|Tribeca|Vivio|WRX|XV'],
 ['Suzuki','https://www.globalsuzuki.com/','Across|Alto|Alto Lapin|Baleno|Cappuccino|Carry|Celerio|Cultus|Escudo|Every|Fronte|Grand Vitara|Hustler|Ignis|Jimny|Kei|Kizashi|Landy|MR Wagon|Palette|Sidekick|Solio|Spacia|Splash|Super Carry|Swace|Swift|SX4|Twin|Vitara|Wagon R|X-90|Xbee|XL7'],
 ['Daihatsu','https://www.daihatsu.com/','Altis|Applause|Atrai|Boon|Cast|Charade|Copen|Cuore|Delta|Esse|Gran Max|Hijet|Leeza|Max|Mebius|Midget|Mira|Mira e:S|Mira Gino|Move|Move Canbus|Naked|Rocky|Sirion|Sonica|Taft|Tanto|Terios|Thor|Wake|YRV'],
 ['Isuzu','https://www.isuzu.co.jp/world/','117 Coupe|Amigo|Aska|Axiom|Bighorn|D-Max|Elf|Fargo|Forward|Gemini|Giga|Hombre|MU|MU-X|Piazza|Rodeo|Trooper|VehiCROSS|Wizard'],
 ['Mitsuoka','https://www.mitsuoka-motor.com/','Buddy|Galue|Himiko|Le-Seyde|Nouera|Orochi|Ray|Ryugi|Viewt|Yuga|Zero1'],
 ['Datsun','https://www.nissan-global.com/EN/','100A|1200|1600|180B|200B|240Z|260Z|280Z|Bluebird|GO|GO+|mi-DO|on-DO|redy-GO|Sunny'],
 ['Scion','https://global.toyota/en/','FR-S|iA|iM|iQ|tC|xA|xB|xD'],
 ['Hino','https://www.hino-global.com/','Dutro|Profia|Ranger|Poncho|Selega'],
 ['Mitsubishi Fuso','https://www.mitsubishi-fuso.com/','Canter|Fighter|Super Great|Rosa|Aero Bus'],
 ['UD Trucks','https://www.udtrucks.com/','Condor|Quon|Quester|Croner|Kazet']
 ];
 return {source,brands:entries.map(([make,url,names])=>({make,url,models:[...new Set(names.split('|'))].sort((a,b)=>a.localeCompare(b))})).sort((a,b)=>a.make.localeCompare(b.make))};
});
