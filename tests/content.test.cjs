const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const source=path.resolve(__dirname,'../_src/slides.js'),c={};vm.createContext(c);vm.runInContext(fs.readFileSync(source,'utf8'),c);const slides=c.SLIDES;
assert.equal(slides.length,21);assert(slides.every(s=>s.bg==='#F7F5F2'));assert(slides[1].n.some(n=>n.k==='questions'));assert(slides[1].n.some(n=>n.k==='pj2'));
assert(!slides.flatMap(s=>s.n).some(n=>n.k==='qr'||n.k==='no'||n.k==='member'));assert(slides.some(s=>s.n.some(n=>n.html==='スラックで流します')));
const impact=slides.find(s=>s.impactStory),problem=slides[slides.indexOf(impact)-1];assert(impact);assert.equal(impact.transition,'morph');assert.equal(impact.steps.length,2);assert.deepEqual(Array.from(impact.steps[0]),['top']);assert.deepEqual(Array.from(impact.steps[1]),['take']);
assert(problem.n.some(n=>n.k==='impact-shape'&&n.w===1920&&n.h===1080&&n.r===0));assert(problem.n.some(n=>n.html==='ソロプレナー多くないか？'));assert(impact.n.some(n=>n.k==='impact-shape'&&n.w===800&&n.h===800&&n.r===400));assert(impact.n.some(n=>n.k==='take'&&n.html==='世界を獲る'&&n.c==='#FFFFFF'));
const logo=slides.find(s=>s.logoFilm);assert(logo);assert(logo.n.some(n=>n.k==='logo-film'&&n.type==='film'&&n.w===1920&&n.h===1080));assert(fs.existsSync(path.resolve(path.dirname(source),'logo-film.js')));
const mission=slides.find(s=>s.missionSequence);assert(mission);assert.equal(mission.steps.length,2);assert(mission.steps[0].includes('t1'));assert(mission.steps[1].includes('t2'));
for(const s of slides){const keys=new Set(s.n.map(n=>n.k));assert.equal(keys.size,s.n.length);for(const k of s.steps.flat())assert(keys.has(k),k);for(const n of s.n)if(n.src)assert(fs.existsSync(path.resolve(path.dirname(source),n.src)));}
assert.equal(slides.find(s=>s.title==='8人の仲間').n.filter(n=>n.type==='photo').length,8);
console.log('PASS 21 light slides, four-stage impact story, commit 8db4a7f logo film, no single-member page/QR, valid steps, all 8 member photos and Slack copy');
