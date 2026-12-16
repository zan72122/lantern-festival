// Painted stonework is generated only on the first visit to each viewpoint.
let tracery,skyBody,petalBatch,stardust
function stoneLace(){
 const a=surface(256,256),im=c.createImageData(256,256)
 for(let i=0,j=720896;i<im.data.length;i+=4){
  for(let k=0;k<3;k++)im.data[i+k]=bakedRGB.charCodeAt(j++)
  im.data[i+3]=255
 }
 c.putImageData(im,0,0)
 c.globalCompositeOperation='multiply'
 rect(0,0,256,256,lin(0,0,0,256,'#392539','#c69790','#867292','#f0bf97','#4a374d'))
 c.globalCompositeOperation='source-over'
 begin();c.globalCompositeOperation='destination-out'
 for(let j=0;j<4;j++)oval(128+51*cos(j*pi/2),128+51*sin(j*pi/2),52,52,'black')
 end()
 return a
}
function roses(x,y,len,r,angle){
 begin(x,y,1,1,angle)
 const phase=rr(0,tau)
 for(let j=0;j<len;j+=r*.18){
  const x=sin(j/r*1.5+phase)*r*.46,y=j
  line(x,y,x,y+r*.42,'#4d483c',r*.075)
  for(let i=0;i<4;i++){
   const a=rr(-pi,pi),d=rand()*r
   const X=x+cos(a)*d,Y=y+sin(a)*d
   oval(X,Y,r*rr(.25,.63),r*.17,pick(['#192338','#233149','#3d4c4e','#5a6664','#7b755f']),a)
   line(X,Y,X+cos(a)*r*.31,Y+sin(a)*r*.31,'#ffd68d70',.78)
  }
  if(rand()<.29){
   begin(x+rr(-r,r),y,r*rr(.21,.59),r*rr(.32,.58),rr(-1,1))
   const pink=pick([['#a54462','#ff9d9f','#fff1c9'],['#734378','#b299ef','#f4daff'],['#bf7975','#ffdcba','#fff8de']])
   for(let i=0;i<13;i++){
    c.rotate(2.42)
    const f=1-i*.054
    oval(0,-f*.61,.51*f,.45*f,lin(0,-f*.1,0,-f,...pink))
   }
   oval(0,0,.17,.15,'#ffc56c');end()
  }
 }
 end()
}
function parapet(w,h,count){
 const dx=w/count
 for(let i=0;i<count;i++){
  const x=i*dx
  begin(x,0,dx/256,h/256)
  c.drawImage(tracery,0,0,257,256)
  end()
  band(x-dx*.073,0,dx*.146,h)
  for(let k of [0,1])band(x-dx*.125,k*h*.89,dx*.25,h*.11,gold)
 }
 for(let y of [-h*.21,h]){
  rect(-10,y,w+22,h*.23,lin(0,y,0,y+h*.23,'#ffe7c2','#d69d83','#6e4c58','#bd8581','#442e49'))
  line(-10,y+h*.04,w+12,y+h*.04,'#fff2dd',2)
 }
}
function spireLamp(x,y,s){
 begin(x,y,s)
 band(-32,-4,64,10,gold);band(-22,-12,44,9)
 rect(-20,-72,40,60,lin(0,-72,0,-12,'#542d3c','#fa8c35','#ffed97','#b45525'))
 for(let i of [-22,-11,11,22])band(i-2,-72,4,61,gold)
 path('M-30 -72Q-4 -83 0 -104Q3 -83 30 -72Z',lin(-27,0,27,0,...gold),'#f4c380',2)
 band(-27,-74,54,5,gold)
 for(let k of [-1,1]){
  begin(0,0,k,1)
  path('M0 -16Q-19 -41 -13 -57Q-9 -70 0 -53Q11 -70 15 -57',null,'#6c3e42',2)
  end()
 }
 jewel(0,-103,5);light(0,-35,8);glow(0,-39,123,'#ff864147');end()
}
function gallery(close){
 const w=W*(close?.354:.322),base=close?635:665
 begin(0,0,w/480,1)
 rect(0,0,462,base,lin(0,0,465,0,'#342841','#945760','#624458','#3c2c48','#cb8e70','#50334a'))
 masonry(0,0,462,base)
 begin(188,base-28,1.99,2.42)
 for(let j=6;j>=0;j--)arch(112+10*j,170+6*j,lin(-75,0,74,0,...(j%2?stone:gold)),'#251730',1.6)
 arch(101,171,'#25274b')
 end()
 windowFrame(188,base-29,1.99,true)
 for(let x of [42,325,427]){
  for(let j=-1;j<=1;j++)band(x+j*14-7,-6,14,base+2)
  for(let y of [112,138,base-70,base-15])band(x-27,y,54,14,gold)
  glow(x,base-60,93,'#ff83364d',3)
 }
 begin(390,base-63,.55,2.1);arch(107,174,'#25274b');end()
 begin(390,base-63,1,2.78);windowFrame(0,0,.55,true);end()
 for(let j=0;j<2;j++){
  const x=j?374:91
  for(let k=0;k<6;k++)line(x,base-52-k*52,x+(j?37:191),base-52-k*52,'#45264c75',2)
 }
 for(let k=-1;k<=1;k+=2){
  begin(188,base-28,k,1)
  for(let j=0;j<22;j++){
   const a=j/22
   const x=111*(1-a*a),y=-260-168*a+3*a*a
   line(x,y,x+39*(1-a),y-62*a,'#633d486a',2)
   oval(x+29*(1-a),y-51*a,2.8,3.2,'#fff5d4')
  }
  end()
 }
 for(let j=4;j>=0;j--){
  const u=460+11*j
  path('M'+u+' 671V225Q'+u+' 50 '+(662+j*14)+' -12H421V671',lin(421,0,u,0,...(j%2?gold:stone)),'#492e4c',2)
 }
 for(let j=0;j<17;j++)sparkle(459+j*j*.62,211-j*14,rr(2,6))
 band(415,209,95,21);band(417,232,89,9,gold)
 for(let i=0;i<6;i++)roses(i*92,-10,rr(47,200),23,i*.06)
 roses(37,46,base-64,24,.02);roses(321,33,221,14,-.04)
 roses(459,base-31,407,32,1.55)
 if(close)spireLamp(398,base-24,1.05)
 if(close){
  // A gathered translucent drape behind the face.
  for(let j=0;j<9;j++){
   const x=355+j*7
   path('M'+x+' 55Q'+(x+16)+' 297 '+(x-28)+' 443L'+(x-19)+' 461Q'+(x+27)+' 317 '+(x+14)+' 39Z',lin(x-27,260,x+4,264,'#41334aea','#8d5e72ee','#694356eb'),'#ffc8907c',1.1)
  }
  glow(426,401,104,'#ef7a3f42',2.1)
 }
 for(let j=0;j<37;j++)roses(j*13,-43,rr(16,86),rr(12,24),rr(-.45,.45))
 roses(72,base-61,141,23,.062)
 glow(167,base-156,159,'#a76cdd4a',1.65)
 end()
}
function valley(close){
 near=true;castleX=W*(close?.87:.535)
 heaven(.891*W,84)
 for(let i=0;i<5400;i++){
  const x=rr(.34,1)*W,z=rr(-1,1),y=(1.17-x/W)*shore+z*abs(z)*99
  if(abs(y-(1.17-x/W)*shore+13*sin(x*.021))<8)continue
  const r=rr(.18,.86)
  oval(x,y,r,r,i%4?'#c3d8fc7e':'#ffdfbcbb')
 }
 for(let i=0;i<240;i++){
  const x=rand()*W
  pine(x,shore+2,rr(15,84),'#111b37','#744441')
 }
 shining=true
 begin(castleX,shore,.53,.53);c.translate(-castleX,-shore)
 waterfront();end()
 shining=false
 const left=W*(close?.54:.62),right=W*(close?.784:.84)
 const dx=(right-left)/6
 for(let i=0;i<6;i++){
  const x=left+(i+.5)*dx
  begin(x,shore)
  rect(-dx*.52,-39,dx*1.04,41,lin(0,-36,0,0,'#855362','#241736','#543346'))
  arch(dx*.81,34,lin(0,-35,0,0,'#100f28','#221e3c','#4f3d55'),'#bd8267',2)
  for(let j=-1;j<=1;j++)band(j*dx*.33-1,-48,2,8)
  band(-dx*.56,-50,dx*1.12,2)
  band(-dx*.58,-39,dx*.16,39)
  glow(-dx*.38,-4,26,'#ff602154')
  for(let k=0;k<5;k++)line(-dx*.52,-4-6*k,-dx*.42,-4-6*k,'#ae7667',.65)
  band(-dx*.55,-42,dx*1.1,4,gold)
  light(-dx*.5,-46,1.7)
  end()
 }
 for(let side of [-1,1]){
  const start=side<0?left:right
  for(let j=0;j<150;j++){
   const x=start+side*rand()*W*.24,y=shore-rr(4,16)
   if(abs(x-castleX)>104)pine(x,y,rr(8,25)+abs(x-start)*rr(.02,.37),'#111a30','#704243')
   foliage(x,y+7,rr(7,22),j%4===0)
   if(j%3===0)light(x,y-rr(0,20),rr(.6,1.65))
  }
 }
 for(let j=0;j<180;j++){
  const x=rr(.44,1)*W
  if(x>left+8&&x<right-8)continue
  const y=shore-rr(1,24)
  if(j%4===0)pine(x,shore,rr(16,67),'#141832','#71464c')
  if(j%3)light(x,y,rr(.55,1.5))
 }
 for(const x of [left-10,right+10]){
  for(let j=0;j<29;j++){
   const u=x+rr(-19,19)
   foliage(u,shore-rr(3,26),rr(6,14),j%5===0)
   if(j%4===0)light(u,shore-rr(21,34),rr(.8,1.5))
  }
  glow(x,shore-26,44,'#ffa44957')
 }
 glow(W*.714,shore-14,214,'#9b9bfb30',.36)
 mist()
}
function terrace(close){
 const edge=W*(close?.552:.438)
 // A high overlook: overlapping dark wooded spurs narrow the lake below.
 for(let j=0;j<3;j++){
  const top=shore+96+j*133
  path('M'+W+' '+top+'l'+(-W*(.157+j*.053))+' 160L'+(.97*W)+' 1001H'+W+'Z','#101b34')
  for(let i=0;i<138;i++){
   const x=W-rr(0,W*(.157+j*.053)),y=shore+127+j*133+(W-x)*.39+sin(x*.017)*24
   const h=rr(31,104)+j*24
   pine(x,y,h,['#182440','#121a32','#0c132a'][j],'#764d58')
   foliage(x,y-7,rr(13,31))
   if(i%4===0)light(x,y-rr(17,59),rr(1,2.4))
  }
 }
 // Warm windows above the wooded shore.
 for(let j=0;j<19;j++){
  const x=W-rr(14,W*.18),y=shore+98+(W-x)*.51+rr(0,144)
  const f=rr(.37,.74)*(.75+(y-shore-80)*.0037)
  begin(x,y,f)
  glow(1,-6,104,'#ff92532f',.64)
  const roofLine=j%3===0?-41:-27
  if(j%2)c.scale(-1,1)
  rect(-13,-16,26,17,lin(-13,0,13,0,'#231b34','#935344','#291d38'))
  path('M-17 -15L-6 '+roofLine+'H9L17 -15Z','#1d1937','#785360',1.1)
  path('M-14 -15L-6 '+roofLine+'L2 -15Z','#895447')
  for(let k=0;k<1+j%3;k++)light(k*7-7,-8,1.47)
  if(j%3===0)light(-6,-22,1.52)
  foliage(0,14,19)
  if(j%3)pine(14,15,33,'#101d34','#ad6350')
  glow(1,-4,66,'#f78c3e39',.75)
  end()
 }
 if(!close){
  for(let j=0;j<300;j++){
   const x=rr(.39,.64)*W,y=900+(x-W*.39)*.64+sin(x*.033)*24
   pine(x,y,rr(31,118),'#101932','#725464')
   foliage(x,y,rr(20,36))
   if(j%12===0)light(x,y-11,rr(.8,2.3))
  }
 }
 gallery(close)
 const floorY=close?716:608
 begin()
 c.clip(path('M-2 '+(floorY-83)+'L'+edge+' '+floorY+'L'+(edge+(close?252:0))+' 1002H-2Z'))
 rect(0,514,W,500,lin(0,563,0,1000,'#574059','#d39d89','#74576c','#423855'))
 for(let j=0;j<8;j++){
  const y=555+26*j+6*j*j
  line(0,y,edge+340,y+46,'#352b48',2);line(0,y+3,edge+340,y+49,'#fdd9ab',1.6)
  line(j*84,551,j*226-544,1002,'#3f2a4291',2)
 }
 begin(213,close?844:639,1,.24,.052)
 for(let r of [267,283,290,336,345])oval(0,0,r,r,null,0,'#edb475b3',6)
 for(let j=0;j<36;j++){
  c.rotate(tau/36)
  path('M0 280Q-37 305 0 339Q37 305 0 280Z','#9656558a','#dca169ad',4)
  oval(0,311,7,12,'#ffd7a687')
 }
 end()
 for(let j=0;j<6900;j++){
  const x=rr(0,edge),y=rr(578,1000)
  line(x,y,x+rr(3,24),y+1,pick(['#f9c89941','#42173e42']),rr(.5,2))
 }
 for(let j=0;j<4;j++)glow(107+62*j,636,42,['#ec64be68','#80c3ff64','#fff0b680','#f1935140'][j],4.4)
 for(let j=0;j<279;j++){
  const x=rr(0,edge+199),y=rr(600,1002)
  const r=rr(2,9)
  oval(x,y+2,r*1.28,r*.53,'#19152e88')
  oval(x,y,r,r*.43,pick(['#d78097','#f6bb94','#9f91c9','#f7d9b8']),rr(-.51,.51))
 }
 glow(edge-43,731,137,'#f290597a',2.3)
 end()
 if(close){
  begin(0,467);c.transform(1,.071,0,1,0,0);parapet(edge,143,7);end()
  band(edge-36,487,67,273);band(edge-45,476,85,20,gold)
  spireLamp(edge,474,1.06);roses(edge+22,479,269,21,-.1)
  roses(edge,486,167,22,1.49)
  for(let j=0;j<5;j++)roses(edge+51*j,752+60*j,104,23,-.58)
  roses(0,968,309,29,-1.46)
  roses(6,808,212,23,.01)
  roses(edge+13,735,311,23,-.75)
  glow(edge,442,169,'#ff9c3946')
  begin(W*.237+497,594,.82);fawn();end()
 }else{
  oval(.204*W,611,104,13,rad(.204*W,611,114,'#26162cd5','#22153300'))
  begin(edge,600);c.transform(-1,175/edge,0,1,0,0)
  rect(0,133,edge,464,lin(0,140,0,390,'#865d64','#473455','#211d3e'))
  masonry(0,143,edge,343)
  parapet(edge,105,9)
  for(let j=0;j<9;j++)roses(j*edge/9,148,rr(48,213),26,rr(-.24,.22))
  roses(0,149,edge,32,-pi/2)
  end()
  roses(edge-25,712,edge*.76,19,1.29)
  roses(edge-115,764,161,19,.12)
  for(let j of [.03,.78])spireLamp(edge*(1-j),579+175*j,1.11+j*.53)
 }
}
function makeBalcony(close){
 if(!tracery)prepareBalcony()
 seed=close?787:173
 shore=close?635:578
 const bg=surface(W,shore,1.38);valley(close)
 const fg=surface(W,1000,1.4);terrace(close)
 const back=skyMap(bg)
 return {env:environment(bg),back,glass:back,front:texture(fg),h:shore}
}

// One persistent entry per A/B star. A few visiting lights keep a fresh
// page playable without manufacturing stars in the shared reserve.
const skyLights=Array.from({length:1200},()=>({x:0,y:0,r:0,hue:0,burst:-99,bloomed:false}))
const guests=Array.from({length:16},()=>({x:0,y:0,r:0,hue:0,burst:-99,bloomed:false}))
const falling=Array.from({length:660},()=>({t:-99,x:0,y:0,dx:0,dy:0,a:0,r:0,i:0}))
let fallIndex=0,skyTime=0,wingAt=9,wing=0,skyTouch=-99,opened=0,petalCount=0,seenStars=0
function prepareBalcony(){
 tracery=stoneLace()
 const girl=surface(740,740,1.6)
 begin(444,100);gown();princess(-.34);end()
 const art=texture(girl);art.generateMipmaps=true;art.minFilter=T.LinearMipmapLinearFilter
 skyBody=new Batch(1,3.6,undefined,true,art)
 const sheet=surface(1024,1792)
 for(let i=0;i<8;i++){
  begin(128+i%4*256,128+floor(i/4)*256,1.4)
  const col=['#ff9442','#ff6376','#b281f6','#50edeb','#ffb342','#ff86c2','#80bfff','#ffec92'][i]
  glow(0,0,89,col+'32')
  path('M-48 -36Q-24 -69 0 -45C26 -74 69 -31 39 19Q11 57 -9 60Q-62 9 -48 -36',lin(-41,-31,9,58,'#fff2c0',col,'#a33f62'),'#fff2cd',3)
  path('M0 -42Q17 -7 -9 58Q41 -5 0 -42','#ffbf738e')
  end()
 }
 stardust=new Batch(5200,6,T.AdditiveBlending)
 petalBatch=new Batch(670,5.5,undefined,false,texture(sheet))
}
function unravel(s,main){
 const t=skyTime
 s.burst=t;petalCount++
 if(main)starStep(s.x,s.y)
 if(!s.bloomed){s.bloomed=true;opened++}
 const count=main?45:7
 for(let j=0;j<count;j++){
  const p=falling[fallIndex]
  fallIndex=(fallIndex+1)%falling.length
  const a=rr(0,tau),r=rr(26,main?183:93)
  p.x=s.x;p.y=s.y;p.a=a;p.t=t;p.i=j%3===0?5:j%4===0?2:s.hue
  p.dx=cos(a)*r;p.dy=sin(a)*r-rr(5,45);p.r=rr(14,main?54:33)
 }
}
function gather(x,y,down){
 const t=skyTime
 if(!down&&Math.hypot((x-fingerX)*W,(y-fingerY)*1000)<11)return
 const ax=(down?x:fingerX)*W,ay=(down?y:fingerY)*1000,dx=x*W-ax,dy=y*1000-ay
 const list=skyKept?skyLights:guests,n=skyKept||guests.length
 // Sweep the entire segment, including long gaps between pointer events.
 let hit=0,closest=null,best=Infinity
 for(let j=0;j<n;j++){
  const s=list[j]
  if(t-s.burst<3.7||!s.r)continue
  const u=clamp(((s.x-ax)*dx+(s.y-ay)*dy)/max(1,dx*dx+dy*dy))
  const d=Math.hypot(s.x-ax-u*dx,s.y-ay-u*dy)-s.r*.19
  if(d<best){closest=s;best=d}
  if(d<40&&hit<5){unravel(s,!hit);hit++}
 }
 if(!hit&&closest&&best<160)unravel(closest,true)
 fingerX=x;fingerY=y;skyTouch=t;touchTime=now
 wingAt=min(wingAt,t+.65);chime(x,y)
}
function watchers(close){
 const scale=close?1:.27,x=W*(close?.237:.207),y=close?352:465
 const dt=skyTime-skyTouch,look=pointer>=0?1:1-smooth(dt/2)
 const lean=-.045-.061*look+.023*sin(now*1.43),cs=cos(lean),sn=sin(lean)
 const hip=y+245*scale
 const blink=clamp((abs((now+1.1)%4.6-2.3)-.042)*14)
 skyBody.put(x+(-74*cs-25*sn)*scale,hip+(-74*sn+25*cs)*scale,740*scale,0,1,lean)
 const ex=x+(68*cs+187*sn)*scale,ey=hip+(68*sn-187*cs)*scale
 const r=128*scale
 actors.put(ex,ey,r,16,blink,lean-.34,r*blink)
 actors.put(ex+(1+look*(fingerX-.6)*4)*scale,ey+(-1+look*(fingerY-.3)*5)*scale,r,17,blink,lean-.34,r*blink)
 actors.put(ex,ey,r,18,blink,lean-.34,r*blink)
 actors.put(ex,ey,r,19,1-blink,lean-.34)
 const handX=x+(193*cs+26*sn)*scale,handY=hip+(193*sn-26*cs)*scale
 stardust.put(handX,handY,187*scale,13,.62+.23*look)
 for(let j=0;j<34;j++){
  const k=(skyTime*.41+j/34)%1
  stardust.put(handX+(8+164*k+sin(k*8+j)*k*21)*scale,handY-(6+138*k+sin(k*7)*23)*scale,scale*(9+j%17),11,sin(k*pi))
 }
 if(!close){
  companion(x+76,590,-83,15,4,hop(dt)*.5,.16,look)
  companion(x+32,600,44,14,1,hop(dt-.18),-.16,look)
 }else{
  actors.put(x+280,742,140,24,1,-.34-.25*look+.09*sin(now*2))
  companion(x+63,868,194,14,0,hop(dt),-.55,look)
  companion(x+162,879,181,14,2,hop(dt-.21),-.25,look)
  companion(x+332,874,-278,15,4,hop(dt-.47)*.37,-.09,look)
 }
}
function skyDance(dt){
 skyTime+=dt
 const close=mode==='balcony',t=skyTime,d=t-skyTouch
 wing=smooth((t-wingAt)/5)
 U.time.value=now;U.lit.value=wing
 U.touch.value.set(fingerX*W,fingerY*1000,pointer>=0?1:1-smooth(d/2))
 const n=skyKept||guests.length,list=skyKept?skyLights:guests
 seenStars=0
 const cx=W*(close?.65:.673),cy=close?235:246
 const echo=1-smooth(d/2.8)
 // The wings unfurl out of a spiral running from the bridge to the moon.
 for(let j=0;j<n;j++){
  const s=list[j],a=stars[j],u=a.u,v=a.v
  const side=j%2?1:-1,arc=u*3.9+sin(t*.21)*.32
  const reach=u*(.88+.15*v)
  const bx=cx+side*W*.233*reach
  const by=cy-(180+sin(t*.79)*41)*sin(u*1.46)+u*u*76+(v-.5)*(123*u+27)+sin(u*9+t)*8
  const sx=cx+sin(arc*2.7)*W*(.031+u*.16),sy=shore-64-u*475+sin(a.a)*39
  const f=j%6===0?0:wing
  let x=sx+(bx-sx)*f+cos(a.a)*(1-f)*47,y=sy+(by-sy)*f
  let r=(5+v*v*23)*(close?1.15:1)
  if(j%6===0){x=W*(.451+.517*u);y=35+v*349;r=(26+66*stars[j].a/tau)*(close?1.17:.76)}
  if(j!==0&&abs(x-W*.891)<49&&y<131)y+=89
  if(j===0){
   const approach=smooth(t/5)
   x=cx+W*(.104-.127*approach);y=cy+173-201*approach
   r=(close?436:119)*(.49+.51*approach)
  }
  x+=sin(t*.49+a.a)*14;y+=cos(t*.81+a.a)*12
  if(s.bloomed){x+=(fingerX*W-x)*echo*.23;y+=(fingerY*1000-y)*echo*.23}
  const age=t-s.burst,k=smooth((age-2.3)/1.35)
  s.x=x;s.y=y;s.r=r;s.hue=skyKept?a.hue:j%8
  if(j===0)U.hullPos.value.set(x,y)
  const opacity=(.88+.12*sin(t*2+a.a))*k
  const layer=j===0?magic:air
  layer.put(x,y,r*(.43+.57*k),s.hue,opacity,.13*sin(t*.73+a.a))
  if(skyKept)seenStars++ // Includes lights currently showing their petals.
  if(j%6&&r<17)stardust.put(x,y,r*1.17,s.hue%2?12:11,opacity*.73)
  if(j%6===0){
   stardust.put(x,y+.115*r,r*.97,13,.43*opacity)
   water.put(x,shore+54+(shore-y)*.38,max(6,r*.23),s.hue,.68*opacity,0,129+r*.46)
  }
  if(s.bloomed)stardust.put(x,y,24+echo*18,12,.45+.17*sin(a.a+4*t),t)
 }
 for(let j=0;j<1150;j++){
  const a=stars[j],u=(a.u+t*.036)%1,v=a.v,side=j%2?1:-1
  const tail=j%5===0,feather=j%6
  const span=tail?u*.36:u*(.77+.048*feather),sway=sin(t*.79)
  const x=cx+side*W*.233*span+(tail?sin(u*6+t)*u*54:0)+sin(a.a+t)*8
  const y=cy+(tail?u*234:-(180+sway*41)*sin(u*1.46)+u*u*76+(feather-2.5)*(14*u+3))+sin(u*9+t)*8+(v-.5)*16
  const pulse=(.52+.43*sin(t*2.5+a.a))*(.27+.73*smooth(u*5))
  stardust.put(x,y,a.r*(1+echo*.63),j%3?11:12,pulse*wing)
 }
 const lamp=list[0]
 for(let i=0;i<28;i++){
  const z=fireflies[i],k=(t*.31+z.u)%1
  const x=lamp.x+cos(z.a)*lamp.r*.265+sin(t+k*3)*k*26
  const y=lamp.y+lamp.r*(.2+k*(.28+z.v*.64))
  const h=lamp.r*(.19+z.v*.35)
  stardust.put(x,y,7,11,(1-k)*.72,.033*sin(t+i),h)
  stardust.put(x,y+h*.21,16,11,(1-k)*.91)
 }
 
 for(let j=0;j<187;j++){
  const p=fireflies[j],k=(t*.34+p.u)%1
  const x=lamp.x+(p.v-.5)*lamp.r*(.34+.44*k)+sin(t+k*6)*k*39
  const y=lamp.y+lamp.r*(.14+k*(.2+p.v*.67))
  stardust.put(x,y,p.r*.79,11,(1-k)*(.45+.36*sin(t*3+p.a)))
 }
 for(let i=0;i<falling.length;i++){
  const p=falling[i]
  const a=t-p.t
  if(a>5)continue
  const k=1-Math.exp(-a*2.8)
  const x=p.x+p.dx*k+sin(p.a+a*3)*a*19,y=p.y+p.dy*k+a*a*24
  const r=p.r*(1-smooth(a/5))
  petalBatch.put(x,y,r,p.i,1-smooth(a/5),p.a+a*1.4,r*(.21+.83*abs(cos(a*3+p.a))))
  stardust.put(x,y,r*.78,11,.14)
 }
 if(d<1.4||pointer>=0){
  const fade=pointer>=0?1:1-smooth(d/1.4)
  stardust.put(fingerX*W,fingerY*1000,66+119*min(1,d),25,fade)
  stardust.put(fingerX*W,fingerY*1000,177,13,.35*fade)
  if(close){
   stardust.put(W*.237+60,431,153,13,.28*fade)
   stardust.put(W*.237+302,723,128,13,.21*fade)
   stardust.put(W*.237+324,867,156,13,.57*fade)
  }
 }
 for(let j=0;j<74;j++){
  const a=fireflies[j]
  stardust.put(W*a.u+sin(now+a.a)*11,a.v*1000+cos(now*.67+a.a)*12,a.r,11,.42+.33*sin(t*2+a.a))
 }
 skyStars(close)
 watchers(close);skyBody.flush();petalBatch.flush();stardust.flush()
}

