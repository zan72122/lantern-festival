import {createRequire} from 'node:module'
import {fileURLToPath} from 'node:url'
import {mkdirSync,writeFileSync,readdirSync,existsSync} from 'node:fs'
import {homedir} from 'node:os'
import {execFileSync} from 'node:child_process'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import assert from 'node:assert/strict'
const require=createRequire(import.meta.url)
let pw
try{pw=require('playwright')}catch{pw=require('../../wp-tools/node_modules/playwright-core')}
const cache=homedir()+'/.cache/ms-playwright/'
const exe=process.env.CHROME || (existsSync(cache)&&readdirSync(cache).filter(s=>s.startsWith('chromium_headless_shell-')).sort().reverse().map(s=>cache+s+'/chrome-headless-shell-linux64/chrome-headless-shell').find(s=>existsSync(s)))
const root=new URL('../',import.meta.url),args=process.argv.slice(2)
const sky=args.includes('--sky'),empty=args.includes('--empty'),persist=args.includes('--persist'),starsMode=args.includes('--stars')
const quick=empty||sky||persist||starsMode||args.includes('--quick')||args.includes('--lake'),bench=args.includes('--bench'),auto=args.includes('--auto'),manual=quick||bench||auto
const out=fileURLToPath(new URL('qa/'+(process.env.RUN||'')+'/',root))
mkdirSync(out,{recursive:true})
const options={executablePath:exe||undefined,args:['--disable-accelerated-2d-canvas','--no-zygote','--single-process','--disable-gpu-sandbox','--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
let browser,temp
try{browser=await pw.chromium.launch(options)}
catch(e){
 // Some offline test hosts support local socket pairs but no half-close.
 if(!e.message.includes('shutdown: Operation not permitted'))throw e
 temp=mkdtempSync(tmpdir()+'/lantern-pw-')
 const so=temp+'/local-pair.so'
 execFileSync('cc',['-shared','-fPIC',fileURLToPath(new URL('scripts/local-pair.c',root)),'-ldl','-o',so],{stdio:'inherit'})
 browser=await pw.chromium.launch({...options,env:{...process.env,LD_PRELOAD:so}})
}
try{
 const width=bench?1024:args.includes('--panorama')?1920:1280,height=bench?768:960
 const page=await browser.newPage({viewport:{width,height},hasTouch:true})
 const errors=[],states={}
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text());if(['warning','error'].includes(m.type()))console.log(m.text().slice(0,1400))})
 page.on('pageerror',e=>{errors.push(e.message);console.error(e)})
 page.on('request',r=>{if(!r.url().startsWith('file:'))errors.push(r.url())})
 await page.addInitScript(()=>{window.requestAnimationFrame=f=>{window.draw=f;return 1}})
 await page.goto(new URL(process.env.GAME||'dist/index.html',root).href,{timeout:90000})
 assert(await page.evaluate(()=>!!window.__lantern))
 const scene=n=>page.evaluate(n=>__lantern.goScene(n),n)
 // The offline headless shell can suspend its compositor indefinitely.
 // In normal mode drive the same game's callback on a wall clock and wait
 // for rendering to finish before queuing another frame.
 const tick=async(ms,wait=0)=>page.evaluate(async({ms,wait,manual})=>{
  if(manual){window.lastFrame=ms+100;draw(lastFrame);return}
  const gl=document.querySelector('canvas').getContext('webgl2')
  const p=new Uint8Array(4),end=performance.now()+wait
  do{
   window.lastFrame=performance.now()
   draw(lastFrame)
   gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,p)
   await new Promise(done=>setTimeout(done,10))
  }while(performance.now()<end)
 },{ms,wait,manual})
 const capture=async name=>{
  // Read immediately after drawing so Chromium may discard the buffer afterwards.
  const png=await page.evaluate(manual=>{
   draw(manual?lastFrame:performance.now())
   return document.querySelector("canvas").toDataURL().split(",")[1]
  },manual)
  const state=await page.evaluate(()=>__lantern.state())
  states[name]=state;console.log(name,state)
  assert.equal(state.errorCount,0)
  assert(png.length>100000)
  writeFileSync(out+name+".png",Buffer.from(png,"base64"))
 }
 const tap=(x,y)=>page.evaluate(([x,y])=>{
  const c=document.querySelector('canvas')
  for(const type of ['pointerdown','pointerup'])c.dispatchEvent(new PointerEvent(type,{pointerId:31,pointerType:'touch',clientX:x*innerWidth,clientY:y*innerHeight}))
  return __lantern.state()
 },[x,y])
 const stroke=()=>page.evaluate(()=>__lantern.stroke([[.50,.69],[.61,.58],[.73,.61],[.81,.49]]))
 await tick(0,400)
 if(bench){
  await stroke();await tick(3500)
  const stats=await page.evaluate(({only,ab})=>{
   const gl=document.querySelector('canvas').getContext('webgl2'),p=new Uint8Array(4)
   const gpu=gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)
   function run(t){const begin=performance.now();draw(t);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,p);return performance.now()-begin}
   const result={gpu,width:innerWidth,height:innerHeight}
   for(const scene of (only?['lake','boat']:ab?['pier','wide','lake','boat']:['pier','wide','lake','boat','balcony','sky'])){
    if(scene==='lake'){__lantern.goScene(scene);__lantern.stroke([[.18,.6],[.43,.51],[.87,.74]]);run(8000)}
    if(scene==='balcony'){__lantern.goScene(scene);run(24000)}
    const base=scene==='sky'?41000:scene==='balcony'?39000:scene==='lake'?14500:scene==='boat'?15600:scene==='wide'?7460:6450
    __lantern.goScene(scene)
    for(let i=0;i<5;i++)run(base+i*21)
    const times=Array.from({length:25},(_,i)=>run(base+150+i*31))
    result[scene]={times,medianMs:times.slice().sort((a,b)=>a-b)[12],meanMs:times.reduce((a,b)=>a+b)/times.length}
   }
   if(!only&&!ab){
    // Expansion: the village festival, then the pier and its festival with
    // all six friends and their lanterns.
    const tap=(u,v)=>{const c=document.querySelector('canvas');for(const type of ['pointerdown','pointerup'])c.dispatchEvent(new PointerEvent(type,{pointerId:41,pointerType:'touch',clientX:u*innerWidth,clientY:v*innerHeight}))}
    __lantern.goScene('village');run(50000)
    const T=__lantern.targets()
    for(let k=0;k<6;k++){tap(...T.tree);run(50300+k*300)}
    run(53000);run(54500);run(55500)
    const measure=(name,scene,base)=>{
     __lantern.goScene(scene)
     for(let i=0;i<5;i++)run(base+i*21)
     const times=Array.from({length:25},(_,i)=>run(base+150+i*31))
     result[name]={times,medianMs:times.slice().sort((a,b)=>a-b)[12],meanMs:times.reduce((a,b)=>a+b)/times.length}
    }
    // Measured with the friends' and the tree's lanterns all in the air.
    run(57000);measure('village','village',58000)
    result.villageState=__lantern.state()
    __lantern.goScene('pier');run(61000);__lantern.stroke([[.50,.69],[.61,.58],[.73,.61],[.81,.49]])
    run(63000);run(64500)
    measure('pierFriends','pier',67000)
    result.pierFriendsState=__lantern.state()
   }
   result.lakeAvgMs=(result.lake.medianMs+result.boat.medianMs)/2
   if(!only)result.avgMs=(result.pier.medianMs+result.wide.medianMs)/2
   return result
  },{only:args.includes("--only-b"),ab:args.includes("--ab")})
  console.log(stats);writeFileSync(out+'bench.json',JSON.stringify(stats,null,2))
 }else if(empty){
  await scene('balcony');await tick(350);await capture('empty')
  await tick(15500);await capture('empty-wings')
  assert.equal(states['empty-wings'].wing,1)
  assert.equal(states['empty-wings'].lit,0)
  assert.equal(states['empty-wings'].seenStars,0)
  await tap(.626,.208);await tick(15900);await capture('empty-touch')
  assert(states['empty-touch'].petalCount>=1)
  await scene('sky');await tick(20000);await capture('empty-sky')
  assert.equal(states['empty-sky'].skyKept,0)
  await scene('boat');await tick(21000)
  await page.evaluate(()=>__lantern.stroke([[.44,.64]]))
  await tick(22200);await scene('balcony');await tick(22400);await capture('one-flying')
  assert.equal(states['one-flying'].flying,1)
  await tick(37500);await capture('one-star')
  assert.equal(states['one-star'].seenStars,1)
  assert.equal(states['one-star'].skyKept,1)
  await tap(.627,.207);await tick(37800);await capture('one-touch')
  assert.equal(states['one-touch'].opened,states['empty-touch'].opened+1)
  await tick(42500);await scene('sky');await tick(42700)
  await tap(.65,.22);await tick(43100);await capture('one-again')
  assert.equal(states['one-again'].opened,states['one-touch'].opened)
  assert.equal(states['one-again'].petalCount,states['one-touch'].petalCount+1)
  assert.equal(states['one-again'].skyKept,1)
  writeFileSync(out+'states.json',JSON.stringify({manual,states,errors},null,2))
 }else if(persist){
  // What the child made is kept in this browser and restored next time.
  await capture('fresh')
  assert.equal(states.fresh.restored,false)
  await stroke();await tick(3500);await tick(22500)
  await scene('village');await tick(22700)
  const v=await page.evaluate(()=>__lantern.targets())
  await tap(...v.tree);await tick(23000);await tap(...v.tree);await tick(23300);await tick(25000)
  await capture('persist-village')
  assert.equal(states['persist-village'].friends,2)
  await scene('boat');await page.evaluate(()=>__lantern.stroke([[.2,.7],[.5,.75],[.85,.72]]));await tick(25400)
  await scene('balcony');await tick(26000)
  for(let k=0;k<8;k++){await page.evaluate(k=>__lantern.stroke([[.45+k*.06,.12],[.48+k*.06,.3],[.5+k*.06,.45]]),k);await tick(26400+k*350)}
  await tick(52000);await tick(55000)
  await capture('persist-before')
  const kept=states['persist-before']
  assert(kept.saves>0)
  assert(kept.gardenCount>0)
  assert(kept.petalCount>0)
  await page.reload();await page.evaluate(()=>draw(100))
  await tick(400);await capture('restored')
  const back=states.restored
  assert.equal(back.restored,true)
  for(const key of ['friends','gardenCount','constellations','starDots','lit','celebrations'])assert.equal(back[key],kept[key],key)
  assert.equal(back.skyKept,kept.skyKept+kept.flying)
  assert.equal(back.treeLights,kept.treeLights)
  await scene('pier');await tick(700);await capture('restored-pier')
  await scene('village');await tick(1000);await capture('restored-village')
  await scene('sky');await tick(1400);await capture('restored-sky')
  assert.equal(states['restored-sky'].seenStars,back.skyKept)
  await page.evaluate(()=>__lantern.forget())
  await page.reload();await page.evaluate(()=>draw(100))
  await tick(400);await capture('forgotten')
  assert.equal(states.forgotten.restored,false)
  for(const key of ['friends','gardenCount','constellations','skyKept','lit'])assert.equal(states.forgotten[key],0,key)
  writeFileSync(out+'states.json',JSON.stringify({manual,states,errors},null,2))
 }else if(starsMode){
  // Constellations: each lantern turned to petals in C lights one star; a
  // finished figure runs across the sky and then rests in every sky.
  await stroke();await tick(3500);await tick(22500)
  await scene('balcony');await tick(23000);await capture('stars-start')
  assert.equal(states['stars-start'].starDots,0)
  let t=23000,built=null
  for(let k=0;k<80&&!built;k++){
   const x=.43+(k*.137)%.52,y=.08+(k*.293)%.4
   await page.evaluate(([x,y])=>__lantern.stroke([[x,y],[x+.03,y+.02],[x+.06,y]]),[x,y])
   t+=400;await tick(t)
   const st=await page.evaluate(()=>__lantern.state())
   if(st.starDots>0&&!states['stars-build'])await capture('stars-build')
   if(st.constellations>0)built=st
  }
  assert(built,'a constellation is completed')
  await tick(t+1600);await capture('stars-awake')
  await tick(t+6500);await capture('stars-rest')
  assert.equal(states['stars-rest'].constellations,1)
  for(const [k,name] of ['pier','wide','lake','boat','sky','village'].entries()){
   await scene(name);await tick(t+6800+k*300);await capture('stars-'+name)
   assert.equal(states['stars-'+name].constellations,1)
  }
  writeFileSync(out+'states.json',JSON.stringify({manual,states,errors},null,2))
 }else if(sky){
  await scene('pier');await stroke();await tick(3500);await tick(22500)
  await scene('balcony');await tick(22900);await capture('balcony-start')
  await tick(28700);await capture('balcony')
  await tap(.626,.208);await tick(29250);await capture('balcony-touch')
  await tick(30800);await capture('balcony-petals')
  await scene('sky');await tick(34900);await capture('sky')
  await tick(94900);await capture('sky-idle')
  assert.equal(states.balcony.skyKept,states.balcony.seenStars)
  assert(states.balcony.skyKept>=312)
  assert(states['balcony-touch'].opened>0)
  assert.equal(states.sky.wing,1)
  assert.equal(states['sky-idle'].skyKept,states.sky.skyKept)
  writeFileSync(out+'states.json',JSON.stringify({manual,states,errors},null,2))
 }else if(args.includes('--lake')){
  await scene('lake');await tick(340);await capture('lake')
  await scene('boat');await tick(520);await capture('boat')
  await stroke();await tick(960);await capture('boat-touch')
  await tick(7400);await capture('boat-bloom')
  await scene('lake');await tick(9200);await capture('lake-river')
  await tick(61000);await capture('lake-idle')
  assert.equal(states.lake.river,0)
  assert.equal(states['boat-bloom'].river,1)
  assert(states['boat-touch'].gardenCount>1)
  assert.equal(states['lake-idle'].skyKept,states['boat-touch'].lit)
  writeFileSync(out+'states.json',JSON.stringify({manual,states,errors},null,2))
 }else if(auto){
  await tick(14020);await tick(17800);await capture('auto-pier')
  await tick(18200);await tick(18900);await capture('auto-transition')
  await tick(20200);await capture('auto-wide')
  await tick(34100);await tick(36500);await capture('auto-back')
  assert(states['auto-pier'].flying>=300)
  assert.equal(states['auto-wide'].scene,'wide')
  assert.equal(states['auto-back'].scene,'pier')
  assert.equal(states['auto-back'].skyKept,312)
  await page.evaluate(()=>{
   const c=document.querySelector('canvas')
   for(let j=0;j<20;j++)c.dispatchEvent(new PointerEvent(j===0?'pointerdown':j===19?'pointerup':'pointermove',{pointerId:9,pointerType:'touch',clientX:120+46*j,clientY:490-9*j}))
  })
  await tick(36700);await capture('drag')
  assert(states.drag.lit>320)
  await tick(40200);await tick(46900);await capture('repeat')
  assert(states.repeat.flying>=300)
  await scene('lake');await tick(47200);await capture('auto-lake')
  await tick(63700);await capture('auto-river')
  assert.equal(states['auto-lake'].river,0)
  assert.equal(states['auto-river'].river,1)
  assert.equal(states['auto-river'].gardenCount,0)
  assert.equal(states['auto-river'].skyKept,states.repeat.lit)
  await scene('boat')
  await page.evaluate(()=>{
   const c=document.querySelector('canvas')
   for(let j=0;j<15;j++)c.dispatchEvent(new PointerEvent(j===0?'pointerdown':j===14?'pointerup':'pointermove',{pointerId:19,pointerType:'touch',clientX:120+68*j,clientY:600+12*j}))
  })
  await tick(64000);await capture('boat-drag')
  assert(states['boat-drag'].gardenCount>=9)
  assert.equal(states['boat-drag'].scene,'boat')
  await scene('balcony');await tick(64500);await capture('auto-balcony')
  assert.equal(states['auto-balcony'].seenStars,states['auto-river'].skyKept)
  await tick(80100);await scene('sky');await tick(80400);await capture('auto-sky')
  assert.equal(states['auto-sky'].seenStars,states['boat-drag'].lit)
  assert.equal(states['auto-sky'].wing,1)
  await page.evaluate(()=>{
   const c=document.querySelector('canvas')
   for(let j=0;j<17;j++)c.dispatchEvent(new PointerEvent(j===0?'pointerdown':j===16?'pointerup':'pointermove',{pointerId:17,pointerType:'touch',clientX:574+38*j,clientY:232-7*j}))
  })
  await tick(80900);await capture('sky-drag')
  assert(states['sky-drag'].opened>5)
  assert.equal(states['sky-drag'].lit,states['boat-drag'].lit)
  writeFileSync(out+'auto.json',JSON.stringify({manual,states,errors},null,2))
 }else{
  await scene('pier');await tick(220,180);await capture('pier')
  await scene('wide');await tick(400,160);await capture('wide')
  await scene('pier');await tick(600,120)
  await page.evaluate(()=>{const c=document.querySelector('canvas');for(const type of ['pointerdown','pointerup'])c.dispatchEvent(new PointerEvent(type,{pointerId:3,pointerType:'touch',clientX:637,clientY:670}))});await stroke()
  await tick(930,230);await capture('lit')
  assert(states.lit.lit>1)
  await tick(4200,3000);await tick(7290,2250);await capture('pier-flight')
  await scene('wide');await tick(9300,1100);await capture('wide-flight')
  assert(states['wide-flight'].flying>200)
  assert.equal(states['wide-flight'].scene,'wide')
  if(quick){
   await scene('lake');await tick(9400);await capture('lake-flight')
   await scene('wide');await tick(9500);await capture('return-flight')
   assert.equal(states['lake-flight'].flying,states['wide-flight'].flying)
   assert.equal(states['return-flight'].flying,states['lake-flight'].flying)
  }
  const start=performance.now()
  await tick(69300,60000)
  const idleMs=performance.now()-start
  if(!manual)assert(idleMs>=60000)
  await capture('idle60')
  assert(states.idle60.skyKept>=300);if(!manual)assert(states.idle60.fps>0)
  const kept=states.idle60.skyKept
  await scene('lake');await tick(69400,120);await capture('lake')
  assert.equal(states.lake.scene,'lake')
  assert.equal(states.lake.skyKept,kept)
  await scene('boat');await tick(69600,150);await capture('boat')
  assert.equal(states.boat.scene,'boat')
  await stroke();await tick(69900,210);await capture('boat-touch')
  assert(states['boat-touch'].lit>states.boat.lit)
  assert(states['boat-touch'].gardenCount>1)
  await tick(76100,5900);await capture('boat-bloom')
  await scene('lake');await tick(77500,200);await capture('lake-river')
  assert.equal(states['lake-river'].river,1)
  const lakeStart=performance.now()
  await tick(137500,60000)
  const lakeIdleMs=performance.now()-lakeStart
  if(!manual)assert(lakeIdleMs>=60000)
  await capture('lake-idle')
  assert(states['lake-idle'].skyKept>kept)
  assert.equal(states['lake-idle'].flying,0)
  await scene('pier');await tick(137700,150);await capture('return-pier')
  assert.equal(states['return-pier'].scene,'pier')
  assert.equal(states['return-pier'].skyKept,states['lake-idle'].skyKept)
  assert.equal(states['return-pier'].lit,states['lake-idle'].lit)
  await scene('boat');await tick(137900,100);await capture('return-boat')
  assert.equal(states['return-boat'].gardenCount,states['boat-touch'].gardenCount)
  assert.equal(states['return-boat'].river,1)
  assert.equal(states['return-boat'].skyKept,states['return-pier'].skyKept)
  if(quick){
   await scene('pier')
   assert.equal((await tap(.90,.57)).scene,'lake')
   await tick(138200)
   assert.equal((await tap(.234,.32)).scene,'wide')
   await tick(138500)
   assert.equal((await tap(.90,.75)).scene,'lake')
   await tick(138800)
   assert.equal((await tap(.518,.685)).scene,'boat')
   await tick(139000)
   assert.equal((await tap(.49,.49)).scene,'lake')
   await tick(139300)
   assert.equal((await tap(.518,.685)).scene,'boat')
   await tick(139500)
   assert.equal((await tap(.69,.31)).scene,'pier')
  }
  await scene('balcony');await tick(139800,180);await capture('balcony-start')
  const reserve=states['return-boat']
  const checkReserve=s=>{
   for(const key of ['lit','skyKept','gardenCount','river','flying'])assert.equal(s[key],reserve[key],key)
   assert.equal(s.seenStars,reserve.skyKept)
  }
  // Pointer navigation from the quick tour also lights A/B lanterns.
  if(!quick)checkReserve(states['balcony-start'])
  await tick(145500,5300);await capture('balcony')
  await tap(.625,.206);await tick(146050,260);await capture('balcony-touch')
  assert(states['balcony-touch'].opened>0)
  await page.evaluate(()=>__lantern.stroke([[.41,.26],[.68,.14],[.87,.37]]))
  await tick(147400,900);await capture('balcony-petals')
  assert(states['balcony-petals'].petalCount>states['balcony-touch'].petalCount)
  await scene('sky');await tick(153600,5400);await capture('sky')
  assert.equal(states.sky.wing,1)
  const skyStart=performance.now()
  await tick(213600,60000)
  const skyIdleMs=performance.now()-skyStart
  if(!manual)assert(skyIdleMs>=60000)
  await capture('sky-idle')
  assert.equal(states['sky-idle'].seenStars,states['sky-idle'].skyKept)
  assert.equal(states['sky-idle'].opened,states.sky.opened)
  await scene('boat');await tick(213900,100);await capture('after-sky-boat')
  await scene('pier');await tick(214100,100);await capture('after-sky-pier')
  if(!quick){
   for(const name of ['balcony','balcony-touch','balcony-petals','sky','sky-idle','after-sky-boat','after-sky-pier'])checkReserve(states[name])
  }else{
   assert.equal((await tap(.338,.205)).scene,'balcony')
   await tick(214500)
   assert.equal((await tap(.235,.52)).scene,'sky')
   await tick(214800)
   assert.equal((await tap(.891,.084)).scene,'balcony')
   await tick(215000)
   assert.equal((await tap(.125,.32)).scene,'pier')
   await scene('wide');await tick(215600)
   assert.equal((await tap(.656,.32)).scene,'sky')
   await tick(216000)
   assert.equal((await tap(.125,.32)).scene,'wide')
  }
  // Scene D: the forest village across the lake. Lights carried to each
  // home, the friends' festival, and the friends coming to the pier.
  await scene('lake');await tick(216300,150)
  const beacon=(await page.evaluate(()=>__lantern.targets())).village
  assert.equal((await tap(...beacon)).scene,'village')
  await tick(216600,300);await capture('village')
  assert.equal(states.village.friends,0)
  const spots=await page.evaluate(()=>__lantern.targets())
  await tap(...spots.homes[4]);await tick(217900,1300);await capture('village-deliver')
  assert.equal(states['village-deliver'].friends,1)
  for(let k=0;k<5;k++){await tap(...spots.tree);await tick(218100+k*250,220)}
  await tick(221000,2000);await capture('village-friends')
  assert.equal(states['village-friends'].friends,6)
  await tick(225200,4200);await tick(226200,1000);await tick(228200,2000);await capture('village-party')
  assert.equal(states['village-party'].celebrations,1)
  assert(states['village-party'].lit>=states['village-deliver'].lit+68)
  assert(states['village-party'].treeLights>states.village.treeLights)
  assert(states['village-party'].flying>=40)
  await tap(...spots.homes[3]);await tick(228500,300);await capture('village-friend-touch')
  assert.equal(states['village-friend-touch'].lit,states['village-party'].lit+1)
  const villageStart=performance.now()
  await tick(286800,60000)
  const villageIdleMs=performance.now()-villageStart
  if(!manual){assert(villageIdleMs>=60000);assert(states['village-friend-touch'].fps>=0)}
  await capture('village-idle')
  assert.equal(states['village-idle'].flying,0)
  assert.equal(states['village-idle'].skyKept,states['village-idle'].lit)
  await scene('pier');await tick(287000,150);await capture('pier-friends')
  assert.equal(states['pier-friends'].friends,6)
  const visitors=(await page.evaluate(()=>__lantern.targets())).friends
  await tap(...visitors[0]);await tick(287300,250);await capture("pier-friend-touch")
  assert.equal(states['pier-friend-touch'].lit,states['pier-friends'].lit+2)
  await tick(290800,3500);await tick(293800,3000);await capture('pier-friends-festival')
  assert(states['pier-friends-festival'].lit>=states['pier-friend-touch'].lit+312+72)
  assert(states['pier-friends-festival'].flying>=300)
  if(quick){
   await scene('village');await tick(294000)
   const d=await page.evaluate(()=>__lantern.targets())
   assert.equal((await tap(...d.boat)).scene,'lake')
   await scene('village');await tick(294300)
   assert.equal((await tap(...d.castle)).scene,'wide')
   await tick(294600)
   const w=await page.evaluate(()=>__lantern.targets())
   assert.equal((await tap(...w.village)).scene,'village')
  }
  writeFileSync(out+'states.json',JSON.stringify({manual,idleMs,lakeIdleMs,skyIdleMs,villageIdleMs,states,errors},null,2))
 }
 assert.deepEqual(errors,[])
 console.log('PASS',out)
}finally{await browser.close();if(temp)rmSync(temp,{recursive:true})}
