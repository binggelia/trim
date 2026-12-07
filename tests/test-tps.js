const assert=require('node:assert/strict');
const engine=require(process.argv[2]||'../src/model.js');
const cases=require('./workbook-cases.json');
let bts={RED:0,AMBER:0,GREEN:0},vts={RED:0,AMBER:0,GREEN:0};
function check(s,u,d,r,f){const x=engine.rate(s,u,d,r,f);assert(x.score>=0&&x.score<=100);if(s>=4)assert.notEqual(x.andon,'GREEN');else assert.notEqual(x.andon,'RED');if(s===5)assert.equal(x.andon,'RED');return x;}
for(let s=1;s<=5;s++)for(let u=1;u<=5;u++)for(let d=1;d<=5;d++){bts[check(s,u,d).andon]++;for(let r=1;r<=5;r++)for(let f=1;f<=5;f++)vts[check(s,u,d,r,f).andon]++;}
assert.deepEqual(bts,{RED:28,AMBER:32,GREEN:65});
assert.deepEqual(vts,{RED:664,AMBER:812,GREEN:1649});
for(const c of cases){const x=engine.evaluate(c,'Team');assert.equal(x.bts.score,c.bts,c.id+' BTS');assert.equal(x.bts.andon,c.btsAndon,c.id);assert.equal(x.vts_draft.score,c.vts,c.id+' VTS');assert.equal(x.vts_draft.andon,c.vtsAndon,c.id);}
assert.equal(engine.rate(1,1,1).score,0);assert.equal(engine.rate(5,5,5,5,5).score,100);assert.equal(engine.rate(null,1,1),null);
const ibm={severity:1,urgency:1,delay:1,effort:3,frequency:3,reachPeople:280000,exactDelayMinutes:2,readerShare:30,evidence:'Illustrative scenario'};
let high=engine.evaluate(ibm);assert.equal(high.vts_draft.score,18);assert.equal(high.gross_hours_per_year_estimate,33600);assert.equal(high.second_review_required,true);assert.equal(engine.evaluate({...ibm,evidence:''}).gross_hours_per_year_estimate,null);
assert.equal(engine.reach(60,'Team'),4);assert.equal(engine.reach(60,'Enterprise'),2);assert.equal(engine.due('2026-12-04T12:00:00',2),'2026-12-08');
assert.equal(engine.evaluate({severity:4,urgency:5,delay:5,effort:1,reachBand:1,frequency:1}).active_andon,'RED');
console.log('PASS: 125 BTS / 3125 VTS combinations; 13 workbook cases; rounding, severity rules, reach, review and deadlines.');console.log({bts,vts});
