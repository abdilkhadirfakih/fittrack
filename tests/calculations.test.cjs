const test = require('node:test');
const assert = require('node:assert/strict');
const modules = Promise.all([import('../utils/calculations.js'), import('../constants/badges.js'), import('../utils/records.js')]);
const sample = [
  {type:'Yürüyüş',date:'2026-12-08',steps:3000,duration:1800,distance:2.1,calories:120,goalAtSave:8000},
  {type:'Koşu',date:'2026-12-08',steps:2500,duration:1200,distance:1.75,calories:180,goalAtSave:8000},
  {type:'Bisiklet',date:'2026-12-08',steps:0,duration:2400,distance:8,calories:240,goalAtSave:8000},
];
test('laboratuvar örneklerinin toplamları',async()=>{
  const [c] = await modules; const total = c.toplamHesapla(sample);
  assert.equal(total.steps,5500); assert.equal(total.duration,5400); assert.ok(Math.abs(total.distance-11.85)<1e-9); assert.equal(total.calories,540);
  assert.equal(c.adimMesafesi(3000),2.1); assert.equal(c.hizHesapla(2.1,1800),4.2); assert.equal(c.sureFormatla(5400),'01:30:00');
  for(const x of sample) assert.equal(c.kaloriHesapla(x.type,x.duration),x.calories);
});
test('Haversine: aynı nokta ve ekvatorda 1 derece',async()=>{
  const [c]=await modules; const a={latitude:0,longitude:0}; assert.equal(c.haversine(a,a),0); assert.ok(Math.abs(c.haversine(a,{latitude:0,longitude:1})-111195)<2);
});
test('rozetler, günlük hedef ve seri',async()=>{
  const [,b]=await modules;
  assert.deepEqual(b.kazanilabilirRozetler(sample).map(x=>x.id),['first_activity','distance_5km']);
  assert.ok(b.kazanilabilirRozetler(sample.map(x=>({...x,goalAtSave:5000}))).some(x=>x.id==='daily_goal'));
  const dates=['2026-12-08','2026-12-09','2026-12-10','2026-12-10','2026-12-12'];
  assert.equal(b.enUzunSeri(dates.map(date=>({date}))),3);
});
test('kişisel rekorlar: boş, günlük toplam ve seri',async()=>{
  const [,,r]=await modules;
  assert.deepEqual(r.kisiselRekorlar([]),{duration:0,distance:0,dailySteps:0,streak:0});
  assert.deepEqual(r.kisiselRekorlar(sample),{duration:2400,distance:8,dailySteps:5500,streak:1});
  assert.equal(r.kisiselRekorlar([...sample,{...sample[0],date:'2026-12-09'}]).streak,2);
});
test('paylaşım GPS ve kimlik bilgisi içermez',async()=>{
  const [,,r]=await modules;
  const s=r.aktivitePaylasimMetni({...sample[0],route:[{latitude:41.123456,longitude:32.123456}],uid:'private-uid',email:'private@example.com'});
  assert.ok(s.includes('Yürüyüş')&&s.includes('00:30:00')); assert.doesNotMatch(s,/41\.123456|32\.123456|private/);
});
