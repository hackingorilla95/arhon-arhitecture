const {createRequire}=require('module');const path=require('path');const r=createRequire(path.resolve(__dirname,'../package.json'));const {chromium}=r('playwright');
const OUT=process.argv[2];const BASE=process.argv[3]||'http://localhost:3210';
(async()=>{const b=await chromium.launch();
for(const [w,h,tag,span] of [[1440,900,'d',1.8],[390,844,'m',1.3]]){
const c=await b.newContext({viewport:{width:w,height:h},isMobile:tag==='m',hasTouch:tag==='m'});await c.addInitScript(()=>localStorage.setItem('arhon-consent-v1','{}'));
const p=await c.newPage();const errs=[];p.on('console',m=>m.type()==='error'&&errs.push(m.text()));await p.goto(BASE+'/',{waitUntil:'networkidle'});await p.waitForTimeout(3200);
for(const t of [0,0.2,0.4,0.55,0.7,1.0]){await p.evaluate(y=>scrollTo(0,y),Math.round(h*span*t));await p.waitForTimeout(1500);await p.screenshot({path:`${OUT}/h-${tag}-${String(Math.round(t*100)).padStart(3,'0')}.png`});}
console.log(tag,'errors',errs.length,errs.slice(0,3));await c.close();}
await b.close()})();
