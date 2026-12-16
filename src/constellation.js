// Constellations. On the balcony every lantern the child opens sends a star
// to the next point of a figure; the last point wakes the figure, which runs
// across the sky and then stays, in every scene's sky, from then on.
// Points are in a unit box (x right, y down); edges join point indices.
const SHAPES=[
 {pts:[[-1,-.68],[-.85,-.75],[-.65,-.6],[-.55,-.2],[-.45,.15],[-.55,.45],[0,.6],[.95,.35],[.45,.05],[.2,-.2],[.75,-.35]],
  edges:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,4],[4,9],[9,10],[10,7]]}, // swan
 {pts:[[-.35,-1],[-.05,-.95],[-.3,-.45],[-.65,-.3],[-.45,-.1],[-.4,.3],[-.45,.75],[.35,.8],[.65,.35],[.85,.25],[.3,-.15]],
  edges:[[0,2],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[8,10],[10,2]]}, // rabbit
 {pts:[[-.5,-1],[-.15,-.95],[-.3,-.65],[-.85,-.45],[-.4,-.3],[-.35,.2],[-.35,.8],[.35,.75],[.25,-.15],[.5,.6],[.95,-.1]],
  edges:[[0,2],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,9],[9,10],[7,8],[8,2]]}, // fox
 {pts:[[-.45,-.95],[-.6,-.7],[-.95,-.55],[-.4,-.2],[-.45,.15],[-.5,.95],[.1,.25],[.55,.95],[.7,0],[.85,-.12],[.1,-.15]],
  edges:[[0,1],[1,2],[1,3],[3,10],[10,8],[8,9],[8,7],[3,4],[4,5],[4,6],[6,8]]}, // fawn
 {pts:[[-.5,-.9],[.5,-.9],[-.28,-.5],[.28,-.5],[0,-.3],[-.7,.1],[.7,.1],[-.25,.95],[.25,.95],[0,.4]],
  edges:[[0,1],[0,5],[1,6],[5,7],[6,8],[7,8],[2,4],[4,3],[4,9]]}, // owl
 {pts:[[-.45,-.95],[-.4,-.6],[-.75,-.45],[-.35,0],[-.55,.15],[-.2,.9],[.2,.6],[.35,.75],[.6,-.6],[.95,-.85],[.85,.1]],
  edges:[[0,1],[1,2],[1,3],[3,4],[3,5],[5,6],[6,7],[7,10],[10,8],[8,9],[6,1]]}, // squirrel
 {pts:[[-.95,.3],[-.55,-.05],[-.35,-.55],[0,-.75],[.4,-.65],[.75,-.3],[.9,.4],[.5,.7],[-.35,.7],[-.6,.5]],
  edges:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,0]]}, // hedgehog
 {pts:[[-.55,-.95],[.55,-.95],[-.45,-.55],[.45,-.55],[0,-.35],[-.6,0],[.6,0],[-.5,.95],[.5,.95],[0,.45]],
  edges:[[0,2],[2,4],[4,3],[3,1],[2,5],[3,6],[5,7],[6,8],[7,9],[9,8]]}, // bear
 {pts:[[-.5,-.9],[.3,-.9],[-.45,-.5],[.3,-.5],[-.08,-.3],[-.55,.2],[-.35,.9],[.3,.9],[.5,.6],[.95,.1]],
  edges:[[0,2],[1,3],[2,4],[4,3],[2,5],[5,6],[6,7],[7,8],[8,9],[3,8]]}, // tanuki
 {pts:[[-.6,-.7],[-.05,-.75],[-.35,-.35],[-.9,-.15],[-.45,.05],[-.35,.6],[.35,.6],[.4,0],[.75,.55],[.98,.05]],
  edges:[[0,2],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,2],[6,8],[8,9]]} // mouse
]
// Village friends unlock their own figure (index into the six homes).
const unlockBy=[-1,-1,-1,-1,0,1,2,3,4,5]
const starDone=new Uint8Array(SHAPES.length),starOrder=[],dotAt=new Float32Array(12).fill(-99)
const comets=Array.from({length:12},()=>({t:-99,x:0,y:0,k:0}))
let starShape=0,starDots=0,awake=-1,awakeAt=-99,cometIndex=0
// Ten resting places per composition, x as a fraction of W and y of 1000.
const SLOTS={
 pier:[[.55,.07],[.67,.05],[.79,.08],[.91,.06],[.61,.17],[.73,.18],[.85,.17],[.96,.15],[.52,.27],[.64,.29]],
 wide:[[.31,.05],[.40,.04],[.33,.15],[.44,.14],[.30,.27],[.41,.25],[.88,.06],[.96,.12],[.90,.2],[.36,.36]],
 lake:[[.36,.05],[.46,.04],[.56,.05],[.66,.04],[.40,.14],[.50,.13],[.60,.14],[.70,.18],[.45,.23],[.55,.23]],
 boat:[[.06,.05],[.16,.04],[.26,.05],[.36,.04],[.46,.05],[.10,.14],[.20,.13],[.30,.14],[.40,.13],[.52,.15]],
 balcony:[[.43,.05],[.53,.04],[.63,.04],[.74,.05],[.97,.17],[.42,.16],[.82,.16],[.96,.30],[.41,.28],[.86,.27]],
 sky:[[.40,.05],[.50,.04],[.60,.05],[.71,.04],[.97,.17],[.40,.15],[.80,.16],[.96,.28],[.45,.25],[.85,.27]],
 village:[[.04,.05],[.13,.04],[.22,.06],[.06,.15],[.16,.14],[.25,.17],[.10,.25],[.20,.27],[.93,.22],[.96,.32]]
}
function available(k){return unlockBy[k]<0||(friendMask>>unlockBy[k]&1)}
function nextShape(){
 for(let k=0;k<SHAPES.length;k++)if(!starDone[k]&&available(k))return k
 // Everything known is in the sky: brighten the faintest one again.
 let best=0
 for(let k=1;k<SHAPES.length;k++)if(available(k)&&starDone[k]<starDone[best])best=k
 return best
}
function figure(batch,k,cx,cy,size,alpha,lit=99,t=0,beam=1){
 const S=SHAPES[k],n=S.pts.length
 for(const [a,b] of S.edges){
  if(a>=lit||b>=lit)continue
  const [x0,y0]=S.pts[a],[x1,y1]=S.pts[b]
  const X0=cx+x0*size,Y0=cy+y0*size,X1=cx+x1*size,Y1=cy+y1*size
  batch.put((X0+X1)/2,(Y0+Y1)/2,Math.hypot(X1-X0,Y1-Y0),21,alpha*.62*beam,Math.atan2(Y1-Y0,X1-X0),2+size*.035)
 }
 for(let j=0;j<n;j++){
  const [x,y]=S.pts[j],on=j<lit
  const tw=.75+.25*sin(t*2.6+j*1.7+k)
  batch.put(cx+x*size,cy+y*size,on?7+size*.16:5+size*.08,12,alpha*(on?tw:.28*tw))
  if(on&&size>60)batch.put(cx+x*size,cy+y*size,size*.2,22,alpha*.5*tw,t*.3+j)
 }
}
// All woken figures in their resting places for the given composition.
function skyFigures(batch,where,t){
 const slots=SLOTS[where]
 if(!slots)return
 for(let o=0;o<starOrder.length;o++){
  const k=starOrder[o]
  if(k===awake&&aloft&&skyTime-awakeAt<5)continue
  const [u,v]=slots[o%slots.length]
  const glow=min(1,.6+.15*starDone[k])
  figure(batch,k,u*W,v*1000,34,glow,99,t,.8)
 }
}
function cometTo(k){
 const S=SHAPES[starShape],[x,y]=S.pts[k],close=mode==='balcony'
 return [W*(close?.5:.47)+x*(close?118:104),(close?165:145)+y*(close?118:104)]
}
// Called when a touch opens a lantern in scene C.
function starStep(x,y){
 const t=skyTime,S=SHAPES[starShape]
 if(starDots>=S.pts.length)return
 const c=comets[cometIndex];cometIndex=(cometIndex+1)%comets.length
 c.t=t;c.x=x;c.y=y;c.k=starDots
 dotAt[starDots]=t+.6
 starDots++
 bell(starDots);remember()
 if(starDots>=S.pts.length){
  if(!starDone[starShape])starOrder.push(starShape)
  starDone[starShape]=min(9,starDone[starShape]+1)
  awake=starShape;awakeAt=t+.7
  remember()
 }
}
function bell(step){
 if(!audio)return
 const t=audio.currentTime,f=523.25*2**([0,2,4,7,9,12,14,16,19,21,24,26][min(11,step-1)]/12)
 const o=audio.createOscillator(),g=audio.createGain()
 o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.04,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+1.1)
 o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+1.2)
}
function skyStars(close){
 const t=skyTime,cx=W*(close?.5:.47),cy=close?165:145,size=close?118:104
 skyFigures(stardust,mode,now)
 // Comets fly from the opened lantern to their point.
 for(const c of comets){
  const a=(t-c.t)/.6
  if(a<0||a>1)continue
  const [X,Y]=cometTo(c.k),u=smooth(a)
  for(let j=0;j<6;j++){
   const v=max(0,u-j*.05)
   stardust.put(c.x+(X-c.x)*v,c.y+(Y-c.y)*v-sin(pi*v)*60,22-3*j,j?11:12,1-j*.15)
  }
 }
 const age=t-awakeAt
 if(awake>=0&&age>-.7&&age<5){
  // Flash, then a playful run across the sky, then off to its resting place.
  const S=SHAPES[awake],o=starOrder.indexOf(awake),[u,v]=SLOTS[mode][o%10]
  let x=cx,y=cy,s=size,a=1
  if(age>.5){
   const k=clamp((age-.5)/3.6)
   x=cx+sin(k*tau*.5)*W*.22*(1-k*.2)+k*W*.05
   y=cy+60-abs(sin(k*pi*5))*70*(1-k*.3)-sin(k*pi)*40
   s=size*(1+.25*sin(k*pi))
  }
  if(age>4.1){const k=smooth((age-4.1)/.9);x+=(u*W-x)*k;y+=(v*1000-y)*k;s+=(34-s)*k}
  const flash=age<.5?smooth((age+.7)/1.2):1
  figure(stardust,awake,x,y,s,a*flash,99,now,1.4)
  if(age<.6&&age>-.2)stardust.put(cx,cy,size*3,13,.5*(1-abs(age-.2)*2))
  for(let j=0;j<20;j++){
   const p=fireflies[j],b=(now*.8+p.u)%1
   stardust.put(x+(p.u-.5)*s*1.6-b*60,y+(p.v-.5)*s*1.4+b*20,p.r*.7,11,(1-b)*.6)
  }
  if(age>=4.9&&starDots>=S.pts.length){starDots=0;dotAt.fill(-99);starShape=nextShape()}
  return
 }
 if(awake>=0&&age>=5&&starDots>=SHAPES[starShape].pts.length){starDots=0;dotAt.fill(-99);starShape=nextShape()}
 // The figure being built: faint guide points, lit points and their lines.
 let lit=0
 while(lit<starDots&&t>=dotAt[lit])lit++
 figure(stardust,starShape,cx,cy,size,.9,lit,now)
 // The next point to reach pulses gently.
 const S=SHAPES[starShape]
 if(lit<S.pts.length){
  const [px,py]=S.pts[lit],k=(now*.7)%1
  stardust.put(cx+px*size,cy+py*size,20+k*40,25,.5*(1-k))
 }
}
function skyMemory(){return {done:Array.from(starDone),order:starOrder.slice(),shape:starShape,dots:starDots}}
function skyRecall(d){
 if(Array.isArray(d.done))d.done.forEach((n,k)=>{if(k<SHAPES.length)starDone[k]=min(9,+n||0)})
 if(Array.isArray(d.order))for(const k of d.order)if(starDone[k]&&!starOrder.includes(k))starOrder.push(k)
 // A figure saved mid-awakening is already counted: start the next one.
 const dots=max(0,floor(+d.dots||0))
 if(!SHAPES[d.shape]||dots>=SHAPES[d.shape].pts.length){starShape=nextShape();starDots=0}
 else{starShape=d.shape;starDots=dots}
 for(let j=0;j<starDots;j++)dotAt[j]=-50
}
