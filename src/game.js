let now=0,lit=0,flying=0,skyKept=0,fps=0,first=14,launch=-10,awaken=-10,locked=false,journey=0
let fingerX=0,fingerY=0,touchTime=-10,pointer=-1,nextTone=0,audio
const clamp=x=>max(0,min(1,x))
function smooth(x){x=clamp(x);return x*x*(3-2*x)}
seed=444
const floats=Array.from({length:142},(_,i)=>({u:rand(),v:((i+2)/144)**2,r:rr(.6,1.25),i:rand()<.22?8+(i%2):pick([0,4,1,0,4,5,2]),a:rand()*tau}))
const fireflies=Array.from({length:270},()=>({u:rand(),v:rand(),a:rand()*tau,r:rr(4,21)}))
const cloud=Array.from({length:208},(_,i)=>({u:rand(),v:rand(),a:rand()*tau,r:i<180?rr(5,25):rr(37,128),i:pick([0,4,1,0,2,5,0,3])}))
const wishes=Array.from({length:768},()=>({x:0,y:0,i:0,t:-50,a:0,u:0,v:0,r:0,j:0,group:false}))
const stars=Array.from({length:1200},()=>({hue:0,u:rand(),v:rand(),r:rr(2,12),i:pick([11,12,11]),a:rand()*tau}))
const trail=Array.from({length:420},()=>({x:0,y:0,vx:0,vy:0,t:-9,r:0}))
let wi=0,ti=0
function wish(x,y,i,start,size,group=false,span=0){
 const s=wishes[wi];wi=(wi+1)%wishes.length
 s.group=group;s.x=x;s.y=y;s.t=start;s.i=i;s.a=rand()*tau;s.u=rand();s.v=rand();s.r=size
 // A hand-lit lantern starts several seconds before the festival launch.
 s.j=span||rr(group?9:13,15)
 lit++
}
const festivalColors=[0,0,0,1,4,4,5,2,7,3]
function burst(){
 launch=now;if(awaken<0)awaken=now;journey=1
 for(let j=0;j<312;j++){
  let u=rand(),v=rand()
  wish(u,v,pick(festivalColors),now+v*1.9,(j%12===0?rr(105,163):rr(7,51))*(.63+v*.45),true)
 }
 if(friends)friendBurst()
}
function chime(x,y){
 if(!audio||now<nextTone)return
 nextTone=now+.115
 const t=audio.currentTime,f=440*2**(([0,2,4,7,9,12,14,16][min(7,floor(x*8))]+(y<.4?12:0))/12)
 for(let i=1;i<3;i++){
  const o=audio.createOscillator(),g=audio.createGain()
  o.frequency.value=f*i;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.044/i,t+.017);g.gain.exponentialRampToValueAtTime(.0001,t+1.36)
  o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+1.45)
 }
}
function paint(x,y,down){
 if(village){villageTap(x,y,down);return}
 if(aloft){if(!tapTarget)gather(x,y,down);return}
 if(down&&near&&!boating)pierTap(x,y)
 const d=Math.hypot((x-fingerX)*W,(y-fingerY)*1000)
 if(!down&&d<13)return
 let n=down?1:min(28,Math.ceil(d/45))
 for(let j=1;j<=n;j++){
  let u=down?x:fingerX+(x-fingerX)*j/n,v=down?y:fingerY+(y-fingerY)*j/n
  if(boating)plant(u)
  if(d>32||down||now-wishes[(wi+767)%768].t>.075)wish(u,v,(floor(u*8)+floor(now*.45))%8,now,down?146:rr(64,119))
  for(let i=0;i<(down?29:9);i++){
   const m=trail[ti];ti=(ti+1)%trail.length
   m.x=u;m.y=v;m.t=now;m.vx=rr(-99,99);m.vy=rr(-142,47);m.r=rr(6,22)
  }
 }
 fingerX=x;fingerY=y;touchTime=now;chime(x,y)
 if(boating||tapTarget)return
 if(launch<0)first=min(first,now+3.3)
 else if(now-launch>21)first=min(first,now+3.3)
}
function track(e,down){paint(clamp(e.clientX/innerWidth),clamp(e.clientY/innerHeight),down)}
const canvas=renderer.domElement
let tapTarget='',downX=0,downY=0
function destination(x,y){
 if(village){
  const L=views.village.L
  if(abs(x-L.boat.x)<95&&abs(y-L.boat.y)<70)return 'lake'
  if(abs(x-L.castle)<70&&y<L.shore+10&&y>L.shore-200)return 'wide'
  return ''
 }
 if(aloft){
  if(x<W*.165&&y<560)return mode==='balcony'?'pier':'wide'
  if((x<W*.395&&y>401)||(abs(x-W*.891)<65&&y<150))return mode==='balcony'?'sky':'balcony'
  return ''
 }
 if(!boating){
  if(abs(x-castleX)<(near?116:163)&&y<shore-58&&y>shore-(near?385:529))return near?'balcony':'sky'
  if(Math.abs(x-W+134)<104&&Math.abs(y-(near?568:756))<75)return 'lake'
  if(!near&&x<W*.36&&y>shore-110&&y<shore+30)return 'village'
 }else if(mode==='lake'){
  if(abs(x-boatX)<160&&abs(y-boatY)<116)return 'boat'
  if(abs(x-W*.82)<110&&y<shore+40&&y>shore-150)return 'village'
  if(abs(x-W*.234)<163&&y<shore)return 'wide'
 }else{
  if(abs(x-W*.69)<124&&y<shore)return 'pier'
  if(x>boatX+61&&x<boatX+370&&y>boatY-320&&y<boatY+32)return 'lake'
 }
 return ''
}
canvas.onpointerdown=e=>{
 downX=e.clientX;downY=e.clientY
 tapTarget=destination(downX/innerWidth*W,downY/innerHeight*1000)
 pointer=e.pointerId;if(e.isTrusted)canvas.setPointerCapture(pointer)
 if(e.isTrusted&&!audio&&window.AudioContext)audio=new AudioContext()
 if(audio?.state==='suspended')audio.resume()
 track(e,true)
}
canvas.onpointermove=e=>{
 if(e.pointerId!==pointer)return
 if(Math.hypot(e.clientX-downX,e.clientY-downY)>16)tapTarget=''
 track(e,false)
}
canvas.onpointerup=canvas.onpointercancel=e=>{
 if(e.pointerId!==pointer)return
 pointer=-1
 if(e.type==='pointerup'&&tapTarget&&Math.hypot(e.clientX-downX,e.clientY-downY)<17){
  locked=false;journey=0;change(tapTarget,true)
 }
 tapTarget=''
}
function keepStar(s){
 s.t=-50
 if(skyKept<stars.length)stars[skyKept++].hue=s.i
 dirty=true
}
function drift(){
 const t=now,festival=awaken<0?0:smooth((t-awaken)*.45)
 U.touch.value.set(fingerX*W,fingerY*1000,pointer>=0?1:1-smooth(t-touchTime))
 U.time.value=t;U.lit.value=festival*(.97+.03*sin(t*3))
 if(!boating&&!near){
  for(let x=castleX-60;x<W+100;x+=65){
   water.put(x,shore+127,15,0,.83,0,344,1)
   water.put(x+5,shore+126,8,4,.48,0,321,1)
  }
  for(let j=0;j<25;j++)water.put(castleX+(-264+j*22)*.87,shore+174,11+(j%3)*4,0,.39+festival*.44,0,434,1)
  for(let j=0;j<7;j++)water.put(castleX+33+(j-3)*12,shore+263,17,j===0?2:j===1?1:j===4?3:j===5?6:j===6?5:4,festival*.74,0,264,1)
 }
 for(let j=0;j<(boating?57:near?64:208);j++){
  const s=cloud[j],d=s.v
  let x=W*(boating?.35+.56*s.u:near?.43+.56*s.u:.085+.438*s.u+.094*d)+sin(t*.21+s.a)*16
  let y=shore*(.93-d*.96)+sin(t*.52+s.a)*10
  let r=s.r*(boating?.58:near?.71:1)
  if(near&&j%9===0)r*=2.52
  if(!near&&x>W*.55)r*=.51
  air.put(x,y,r,s.i,.93,sin(s.a+t*.4)*.13)
  if(r>17)water.put(x,shore+(shore-y)*.51,max(7,r*.24),s.i,.64,0,(near?90:171)+r*2.42,1)
 }
 for(let j=0;j<(boating?0:near?142:51);j++){
  const s=floats[j],v=s.v,x=W*s.u+sin(s.a+t*.29)*(v*16+4),y=shore+4+v*(near?445:242)+sin(t+s.a)*v*3
  if(near?(x<W*.45&&v>.13)||(v>.53&&x<W*.65)||(v>.39&&j%4===1):v>.46)continue
  const r=(16+v*(near?175:90))*s.r
  const a=.94
  water.put(x,y+.39*r,r*.4+5,s.i,.82*a,0,r*1.56+(near?34:93),1)
  air.put(x,y-.10*r,r,s.i,a,.036*sin(t+s.a))
 }
 for(let i=0;i<skyKept;i++){
  const s=stars[i],x=s.u*W,y=shore*(.12+.21*(1+sin(s.u*6+1))+.36*(s.v-.5))
  air.put(x,y,s.r*1.42,s.i,.76+.24*sin(t*1.8+s.a))
 }
 flying=0
 for(let j=0;j<wishes.length;j++){
  const s=wishes[j],age=t-s.t
  if(s.t<0||age<0)continue
  let k=age/s.j
  if(k>=1){keepStar(s);continue}
  const u=smooth(k),twirl=sin(pi*k),d=sin(s.a+age*.94)
  let x=W*(s.x+u*(s.u-s.x))+twirl*(d*88+108*sin(k*5)),y=s.y*1000*(1-k)+k*(10+s.v*shore*.41)-twirl*78
  let r=s.r*(1-.89*u)*(.45+.55*smooth(age*4))
  if(s.group){
   const phase=k*7+s.a,radial=.045+.18*s.v+.03*sin(k*9)
   const center=near?.717+.046*sin(k*9):.321+.054*sin(k*8)
   const spin=cos(phase)*radial*(.45+.55*twirl)
   x=W*(center+spin+.317*(s.u-.5))
   y=(shore+s.v*(near?380:92))*(1-k)+k*(s.u-.44)*shore*.54-twirl*(166+sin(phase)*145)
   r*=.64+.32*sin(phase)
  }
  if(!s.group){
   // Lift off from the actual stroke before drifting away in the breeze.
   const release=smooth(age*3.9)*(1-smooth((age-1.4)*.48))
   x+=release*(s.u-.5)*47
   y-=release*(9+s.v*76)
   r*=1-.24*release*(1-s.v)
   if(age<.95){
    let ring=51+201*age,energy=1-smooth(age/.95)
    if(s.r>120||j%2===0)sparks.put(s.x*W,s.y*1000,ring,25,energy*.83,0,ring*(s.y*1000>shore?.48:.9))
    if(s.y*1000>shore)water.put(x,s.y*1000+33,r*.34,s.i,.72*energy,0,154)
   }
   const right=near?W*.503:W*.46
   const steer=smooth((age-.8)/2.1)
   if(near)x+=max(0,right+s.v*W*.11-x)*steer
   else if(!boating)x-=max(0,x-right)*steer
  }
  if(age>.36)flying++
  if(y<shore&&r>25)water.put(x,shore+(shore-y)*.56,r*.23+6,s.i,.38,0,r*2+92,1)
  const layer=!s.group&&(age<1.6||s.r>104)?magic:air
  layer.put(x,y,r,s.i,1-smooth((k-.92)/.08),.16*d)
  if(age<1.35)sparks.put(x,y,r*1.08,13,.15*(1-age/1.35))
 }
 skyFigures(sparks,mode,t)
}
// Look up during the ascent and settle back before the camera returns.
function watchFlight(){
 const t=now-launch
 return launch<0?0:smooth((t-.42)*.65)*(1-smooth((t-12)*.23))
}
function hop(d){return d<=0?0:max(0,1-d/1.24)*abs(sin(d*8))}
function companion(x,y,size,which,phase,jump,turn,look){
 const t=now
 const focus=(fingerX*W-x)/W
 const offset=(which===15?-1.4:2)*(1-look)+focus*6*look
 const flip=size<0?-1:1
 size=abs(size)
 const h=size+sin(t*2.3+phase)*3
 const tilt=turn+sin(t*1.52+phase)*.043+offset*.016
 const up=y-jump*size*.2
 actors.put(x,y+size*.266,size*.72,23,1-.58*jump,0,size*.59)
 const sky=watchFlight()
 if(which!==15)actors.put(x,up,flip*size,20,1,tilt+.12*jump+.082*sin(phase+t*2)-.19*sky,h)
 actors.put(x,up,flip*size,phase===2?27:which,1,tilt,h)
 if(which===15){
  const dx=-.05*size*flip,dy=-.12*h
  actors.put(x+dx*cos(tilt)-dy*sin(tilt),up+dx*sin(tilt)+dy*cos(tilt),flip*size*.808,26,1,tilt+(.08*sin(t*2)+.26*look+.46*sky)*flip,size*.808)
 }

}
function foreground(){
 const t=now,dt=t-touchTime
 if(!boating){
  const y=near?568:756
  shell.place(dockedArt,W-134,y+sin(t*2)*2,-177,124)
  water.put(W-132,y+73,52,0,.69,0,102)
  sparks.put(W-136,y+24,116,13,.34+.17*sin(t*3))
 }
 if(near){
  let x=W*.34,y=440
  const blink=clamp((abs((t+1.1)%4.6-2.3)-.042)*14)
  const follow=pointer>=0?1:1-smooth(dt/2)
  const gazeX=(fingerX-.37)*6*follow+sin(t*.88)*.7
  const gazeY=1.65+follow*(fingerY-.7)*6+sin(t*.61)*.52
  const lean=follow*.145-.115*watchFlight()+sin(t*1.62)*.023
  const co=cos(lean),si=sin(lean),hip=y+245
  body.put(x-5*co+40*si,hip-5*si-40*co,560,0,1,lean)
  const ex=x+70*co+164*si,ey=hip+70*si-164*co+2*(1-blink)
  actors.put(ex,ey,128,16,blink,.36+lean,128*blink)
  actors.put(ex+gazeX,ey+gazeY*blink,128,17,blink,.36+lean,128*blink)
  actors.put(ex,ey,128,18,blink,.36+lean,128*blink)
  actors.put(ex,ey,128,19,1-blink,.36+lean)
  const watch=watchFlight()
  actors.put(x-324+.97*60,y+294-.97*113,256*.97/1.46,24,1,.061*sin(t*1.83)+.17*follow-.43*watch)
  const rabbit1=hop(dt-.04),rabbit2=hop(dt-.28),fox=hop(dt-.49)
  companion(x+55,y+431,183,14,0,rabbit1,-.13-rabbit1*.22-.12*watch,follow)
  companion(x+146,y+466,209,14,2,rabbit2,.055+rabbit2*.15-.29*watch,follow)
  companion(x+319,y+439,321,15,4,fox*.45,.06+fox*.13,follow)
  const heat=.81+.14*sin(t*8)+.05*sin(t*15)
  const pulse=pointer>=0?1:1-smooth(dt/1.1)
  sparks.put(x+132,y+312,374,13,.4*heat+pulse*.31)
  sparks.put(x+225,y+256,252,13,.31+.21*sin(t*3.3))
  sparks.put(x+96,y+120,205,13,.21*heat)
  sparks.put(x+230,y+427,317,13,.47*heat,0,138)
  sparks.put(x+415,y+361,208,13,.53*heat)
  sparks.put(x-291,y+46,180,13,.54*heat)
  magic.put(x+225,y+317,217+5*sin(t*3.3),8,1)
  // A rising glint invites a sweep, then gives way to the child's own trail.
  if(dt>3){
   const u=(t*.42)%1
   for(let k=0;k<12;k++){
    const v=u-.018*k
    if(v>0)sparks.put(x+225+104*v,y+246-58*v-24*sin(v*pi),43-2.5*k,11,sin(pi*v)*.79)
   }
  }
  magic.put(x+225,y+252,136+sin(t*8)*6,10,.91,sin(t*4)*.11,156+sin(t*11)*9)
  sparks.put(x+203,y+253,253,13,.43+sin(t*8)*.11)
  sparks.put(x-313,y+495,136,13,.41+.16*sin(t*7))
  for(let j=0;j<52;j++){
   const s=fireflies[j],k=(t*.46+s.u)%1
   sparks.put(x+186+40*k+sin(k*7+s.a)*k*61,y+208+k*105-51*sin(pi*k),s.r,11,sin(pi*k))
  }
 }
 for(let j=0;j<fireflies.length;j++){
  const s=fireflies[j]
  sparks.put(W*s.u+cos(t*.45+s.a)*14,shore-125+s.v*(1150-shore)+sin(t*.51+s.a)*13,s.r,s.i||11,.29+.4*sin(t*1.5+s.a))
 }
 for(let j=0;j<trail.length;j++){
  const s=trail[j],d=t-s.t
  if(d<1.25)sparks.put(s.x*W+d*s.vx,s.y*1000+d*s.vy+d*d*38,s.r*(1-d*.6),11,.56*(1-d*.8),d*2)
 }
 if(dt<.84||pointer>=0){
  let x=fingerX*W,y=fingerY*1000,a=pointer>=0?1:clamp(1-dt/.84)
  magic.put(x,y-34,114,10,a*.86,sin(t*6)*.12)
  sparks.put(x,y,219,13,a*.46)
  sparks.put(x,y,100+min(.84,dt)*67,22,a*.58,t*.87)
 }
 if(near)pierFriends()
 else if(!boating){
  // The forest village on the far shore calls with a ring of its own.
  const ring=(t*.5)%1,vx=W*.17,vy=shore-28
  for(let k=0;k<3+friends;k++)sparks.put(vx-60+k*22,vy+sin(t*2+k)*3,44+5*k,13,.35+.12*sin(t*2+k))
  air.put(vx,vy-50-5*sin(t*1.3),64,friends?FRIENDS[floor(t*.3)%6].hue:4,.95,.1*sin(t))
  sparks.put(vx,vy-50-5*sin(t*1.3),110,13,.4+.1*sin(t*3))
  sparks.put(vx,vy-34,60+ring*150,25,.55*(1-ring))
 }
}
let origin=0,frames=0,last=0
function frame(stamp){
 if(!origin)origin=last=stamp
 const previous=now
 now=(stamp-origin)/1000
 if((boating||aloft||village)&&launch<0&&first>=14)first+=now-previous
 if(now>=first){first=Infinity;burst()}
 if(!aloft&&!boating&&!village&&!locked&&journey===1&&now-launch>4){change('wide',true);journey=2}
 if(!aloft&&!boating&&!village&&!locked&&journey===2&&now-launch>20){change('pier',true);journey=0}
 if(village)villageDance(now-previous)
 else if(aloft){
  flying=0
  for(let j=0;j<wishes.length;j++){
   const s=wishes[j]
   if(s.t<0)continue
   if(now-s.t>=s.j)keepStar(s)
   else if(now-s.t>.36)flying++
  }
  skyDance(now-previous)
 }else{
  drift()
  if(boating)sail(now-previous)
  foreground()
 }
 body.flush();water.flush();air.flush();actors.flush();magic.flush();sparks.flush()
 veil.visible=now-cutAt<1.45;fade.amount.value=1-smooth((now-cutAt)/1.45)
 renderFrame()
 keepMemory()
 frames++
 if(stamp-last>=1000){fps=Math.round(frames*10000/(stamp-last))/10;frames=0;last=stamp}
 requestAnimationFrame(frame)
}
const originalSeed=seed
dockedArt=boatArt(false,true,true)
seed=originalSeed
recall()
resize()
let timer
addEventListener('resize',()=>{clearTimeout(timer);timer=setTimeout(resize,160)})
window.__lantern={
 state(){return {fps,errorCount:errors,lit,flying,skyKept,scene:mode,gardenCount,river,wing,opened,petalCount,seenStars,friends,treeLights,celebrations,constellations:starOrder.length,starDots,saves,restored}},
 goScene(name){if(['wide','pier','lake','boat','balcony','sky','village'].includes(name)){locked=true;change(name)}},
 // Forget what was kept (for tests): nothing is saved again in this page.
 forget(){forgotten=true;try{localStorage.removeItem(memoryKey)}catch(e){}},
 // Normalised tap points of the current composition, for tests.
 targets(){
  const n=(x,y)=>[x/W,y/1000]
  if(village){const L=views.village.L;return {homes:L.spots.map(s=>n(s[0],s[1]-s[2]*.35)),tree:n(L.TX,L.ground-450),boat:n(L.boat.x,L.boat.y),castle:n(L.castle,L.shore-90)}}
  if(mode==='lake')return {village:n(W*.82,shore-60)}
  if(mode==='wide')return {village:n(W*.17,shore-50)}
  if(mode==='pier')return {friends:pierSpots().map(s=>n(s[0],s[1]-s[2]*.4))}
  return {}
 },
 stroke(points){
  let down=true
  for(const p of points){
   let x=p.x??p[0],y=p.y??p[1]
   if(x>1||y>1){x/=innerWidth;y/=innerHeight}
   if(Number.isFinite(x+y)){paint(clamp(x),clamp(y),down);down=false}
  }
 }
}
requestAnimationFrame(frame)
