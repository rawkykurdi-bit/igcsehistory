global.window=global;global.LESSONS={};global.TESTS={};require('./catalog.js');
const pre=process.argv[2], n=+process.argv[3]||5;
for(let i=1;i<=5;i++) require('./'+pre+'-ch'+i+'.js');
require('fs').readdirSync('.').filter(f=>f.startsWith(pre+'-deep')).forEach(f=>require('./'+f));
const base={};for(const id in LESSONS) base[id]=LESSONS[id].learn.map(s=>s.h);
applyDeep();
for(const [id,d] of Object.entries(DEEP)){ if(!LESSONS[id]){console.log('NO LESSON',id);continue}
 (d.more||[]).forEach(s=>{const a=s.after||s.before; if(a&&!base[id].some(h=>h.toLowerCase().includes(a.toLowerCase())) && !(d.more||[]).some(x=>x!==s&&x.h.toLowerCase().includes(a.toLowerCase()))) console.log('NO MATCH',id,JSON.stringify(a))})}
const ls=Object.values(LESSONS).filter(l=>l.id.startsWith(pre+'-'));
ls.forEach(l=>{if(!l.exam2)console.log('no exam2',l.id,l.exam.type); if(!l.do.some(d=>d.t=='source')) console.log('no source',l.id)});
console.log('chapters',Object.keys(CHAPTERS).join(','),'improve',ls.filter(l=>l.do.some(d=>d.t=='improve')).length);
