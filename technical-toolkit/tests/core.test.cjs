/* Dependency-free regression checks against the actual code embedded in index.html. */
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const pages=JSON.parse(html.match(/<script id="die-all-tools-json" type="application\/json">([\s\S]*?)<\/script>/)[1]);
function load(slug,name){
  const code=[...pages[slug].matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(m=>m[1]).find(s=>s.includes('root.'+name+'=api'));
  assert.ok(code,`Missing ${name}`);
  const ctx=vm.createContext({});vm.runInContext(code,ctx);return ctx[name];
}
const A=load('rozmiary-opon','S49ToolsCore');
const B=load('wysokosc-siodla','S49ToolsExtra');
let ok=0,bad=0;
function test(name,fn){try{fn();console.log('PASS',name);ok++;}catch(e){console.error('FAIL',name,e.message);bad++;}}
function eq(name,actual,expected){test(name,()=>assert.equal(actual(),expected));}
function reject(name,f){test(name,()=>assert.throws(f));}
eq('33 embedded tools',()=>Object.keys(pages).length,33);
eq('measured wheel 2100 mm',()=>A.wheelCircumference('40-622',2100).mm,2100);
eq('40/20 gearing, 2 m wheel, 60 rpm',()=>A.gearing({front:40,rear:20,cadence:60,etrto:'40-622',circumference:2000}).speed,14.4);
eq('ideal charge time',()=>A.chargeTime({ah:10,amps:2,from:20,to:80}).ideal,3);
test('manufacturer pressure limits',()=>{let x=A.pressure({rider:80,bike:13,luggage:2,width:40,min:2,max:3});assert.ok(x.frontBar>=2&&x.frontBar<=3&&x.rearBar>=2&&x.rearBar<=3)});
eq('SOH 410/500 Wh',()=>B.batteryHealth({nominalWh:500,measuredWh:410}).soh,82);
test('10S4P 3.5 Ah NMC',()=>{let x=B.batteryPack({chemistry:'nmc',s:10,p:4,cellAh:3.5});assert.equal(x.nominalV,36);assert.equal(x.fullV,42);assert.equal(x.ah,14);assert.equal(x.wh,504)});
eq('SAG 140 mm * 25%',()=>B.sag({travel:140,target:25,measured:35}).targetMm,35);
eq('4-bolt BCD',()=>B.bcd({bolts:4,spacing:70.710678}).bcd,100);
eq('chain wear threshold',()=>B.chainWear({wear:0.5,mode:'11-13'}).level,'danger');
eq('brake rotor below minimum',()=>B.brakeWear({rotorMeasured:1.6,rotorMin:1.8}).level,'danger');
eq('charging cost',()=>B.chargeCost({wh:500,from:0,to:100,efficiency:80,price:2}).cost,1.25);
eq('saddle estimate',()=>B.saddleHeight({inseam:850}).height,751);
eq('drivetrain ratio 32/16',()=>B.drivetrainCompare({aFront:32,aSmall:10,aLarge:40,bFront:32,bSmall:16,bLarge:40}).b.high,2);
reject('invalid resting voltage',()=>A.batteryTest({nominal:36,rest:'abc'}));
reject('non-numeric charge current',()=>A.chargeTime({ah:10,amps:'abc',from:20,to:80}));
reject('negative charging start',()=>A.chargeTime({ah:10,amps:2,from:-1,to:80}));
reject('fractional gear teeth',()=>A.gearing({front:40.5,rear:20,cadence:60,etrto:'40-622',circumference:2000}));
reject('invalid wheel measurement',()=>A.wheelCircumference('40-622',-5));
reject('loaded voltage above rest',()=>A.batteryTest({nominal:36,rest:39.4,loaded:39.8,current:5}));
reject('invalid rider mass',()=>A.pressure({rider:'abc',bike:13,width:40}));
eq('reported brake issue requires urgent inspection',()=>A.servicePlan({km:0,months:0,symptoms:['brakes']}).level,'red');
reject('missing charging start value',()=>A.chargeTime({ah:10,amps:2,from:'',to:80}));
reject('invalid cadence',()=>A.gearing({front:40,rear:20,cadence:'abc',etrto:'40-622'}));
// FIX 1: execute the real language initialization with simulated preferences.
const languageInit=html.match(/const LANGUAGE_KEY='die\.toolkit\.public\.lang';[\s\S]*?let lang=requestedLang==='pl'\|\|requestedLang==='en'\?requestedLang:stored\(\);/)[0];
function startLang(search,prefs){return vm.runInNewContext(languageInit+'\nlang;', {URLSearchParams,location:{search},localStorage:{getItem:k=>prefs[k]??null}});}
eq('English ignores legacy Polish setting',()=>startLang('',{'die.toolkit.lang':'pl'}),'en');
eq('saved public Polish preference respected',()=>startLang('',{'die.toolkit.public.lang':'pl'}),'pl');
eq('explicit English overrides Polish preference',()=>startLang('?lang=en',{'die.toolkit.public.lang':'pl'}),'en');
eq('explicit Polish overrides English preference',()=>startLang('?lang=pl',{'die.toolkit.public.lang':'en'}),'pl');
eq('invalid language parameter falls back to English',()=>startLang('?lang=invalid',{}),'en');
test('no portfolio anchors in main or tool pages',()=>{for(const text of [html,...Object.values(pages)])assert.doesNotMatch(text,/<a\b[^>]*href="https:\/\/digiteyes\.pl\/"/i)});
console.log(`\n${ok}/${ok+bad} passed`);process.exitCode=bad?1:0;
