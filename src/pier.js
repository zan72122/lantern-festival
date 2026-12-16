// Layered silks, ringlets and small companions, painted at device-independent scale.
function jewel(x,y,r){
 begin(x,y,r)
 path('M0 -1Q1 .15 .55 .63Q0 1.3 -.55 .63Q-1 .15 0 -1',lin(-.5,-.2,.6,.3,'#fbffff','#6afaff','#3374ec','#672c99'),'#ffe0a4',.15)
 sparkle(-.2,.1,.45);end()
}
// A lock is a spline of cross sections [x,y,radius]. Offset the secondary
// glint along the fibres and let a few flyaways separate from the silhouette.
function lock(nodes,phase,light=1){
 const n=nodes.length-1
 function sample(t,k){
  let j=max(0,min(n-1,floor(t))),u=t-j
  const a=nodes[max(0,j-1)][k],b=nodes[j][k],d=nodes[j+1][k],e=nodes[min(n,j+2)][k]
  return b+.5*u*((d-a)+u*(2*a-5*b+4*d-e+u*(3*(b-d)+e-a)))
 }
 const sections=[]
 for(let j=0;j<=n*10;j++){
  let t=j/10,x=sample(t,0),y=sample(t,1)
  let a=Math.atan2(y-sample(t-.005,1),x-sample(t-.005,0))
  sections.push([x,y,-sin(a)*sample(t,2),cos(a)*sample(t,2),t])
 }
 c.save();c.lineCap='round'
 for(let i=0;i<88;i++){
  const loose=i>=68,off=loose?rr(-1.24,1.24):i/33.5-1
  const k=rr(.87,1.05)*light,z=rr(-.09,.09),w=rr(.26,.85)
  let X,Y
  for(let [x,y,dx,dy,t] of sections){
   const u=off+sin(t*3+phase+i*.27)*(loose?.125:.028)
   let a=x+u*dx,b=y+u*dy
   if(X!==undefined){
    const v=t*4+u*.77+phase+z, ridge=1-u*u
    let l=k*(.22+.23*ridge+.26*Math.exp(-9*(u+.51)**2)+.32*Math.max(0,cos(v))**5+.15*Math.max(0,cos(v*1.7+1))**8)
    if(off>.84)l+=.23*(off-.84)*6
    if(loose)l=off>0?l+.31:l*.56
    line(X,Y,a,b,`rgba(${floor(212*l+31)},${floor(147*l*l+20)},${floor(79*l*l+20)},${loose?.52:1})`,loose?w:max(.95,Math.hypot(dx,dy)*.071))
   }
   X=a;Y=b
  }
 }
 c.restore()
}
function gown(){
 begin(-82,452,1,.24);oval(0,0,347,347,rad(0,0,347,'#10081cff','#13091fb2','#130b2400'));end()
 const hem='M-79 219 Q-126 248 -185 329C-253 412 -436 398 -423 469Q-399 491 -359 486C-300 508 -349 544 -235 531Q-193 522 -143 535Q-96 537 -61 495Q36 486 71 451Q140 457 190 396C136 325 166 173 48 210Z'
 begin();c.clip(path(hem,lin(-253,435,138,305,'#575493','#584278','#342953','#b286ae','#513b6f','#edac8b')))
 // Broad train folds. Each layer darkens the cloth beneath its rolled edge.
 for(let j=0;j<22;j++){
  let f=j/21,x=-470+f*637,y=485+sin(f*4)*54-f*f*46,u=-83+f*190
  const w=rr(36,102),dx=rr(26,147),k=f>.75?55:12
  const g=lin(x+dx*.52,y-76,x+dx*.52+w,y-37, '#28204d26','#26173a8a','#6b629475','#c4ceff99','#ffc6d166','#280e3499')
  path(`M${u} 219 C${u+k} 348 ${x+dx} ${y-48} ${x-26} ${y} q${w*.68} 39 ${w+32} -12 C${x+dx+w} ${y-51} ${u+85} 303 ${u} 219`,g)
 }
 rect(-422,193,660,370,rad(79,250,196,'#e9b4ad','#ac68796e','#3c1a5900'))
 for(let j=0;j<12;j++){
  let f=j/11,x=-420+f*554,y=450+sin(f*4)*62-f*49,u=-80+f*166
  const w=rr(48,89),dx=rr(58,119)
  path(`M${u} 231C${u+35} 343 ${x+dx} ${y-11} ${x} ${y}q${w*.56} 33 ${w} -2 C${x+dx+64} ${y-6} ${u+75} 327 ${u} 231`,lin(u,230,x,y,'#fff0ce00','#44357055','#ffcecc3e','#c6d7ff31'),'#ffe2db42',1.1)
  for(let k=0;k<93;k++){
   let t=rand(),v=1-t,a=v*v*v*u+3*v*v*t*(u+35)+3*v*t*t*(x+dx)+t*t*t*x,b=v*v*v*231+3*v*v*t*343+3*v*t*t*(y-11)+t*t*t*y
   oval(a+rr(-7,7),b+rr(-4,4),rr(.3,1.4),.82,'#ffefcf9a')
   if(k===0)sparkle(a,b,4)
  }
 }
 // A soft crease under the arm and small scattered thread highlights.
 begin(14,266,1,.35,-.14)
 oval(0,0,119,119,rad(0,0,119,'#421435bd','#35183900'));end()
 for(let j=0;j<2100;j++){
  let u=rr(-385,146),v=rr(244,511)
  oval(u,v,rr(.26,1.3),rr(.28,.85),j%3?'#fff2ce57':'#3728554e',rr(-1,1))
 }
 rect(-440,199,670,380,rad(195,322,148,'#ffe4a3db','#ff92596b','#3c1a5900'))
 begin(-206,465,1,.4);glow(0,0,123,'#ff92437e');end()
 end()
}
function princess(angle=.36){

 const skin=lin(2,165,58,122,'#a44c4a','#e5906d','#732735')
 // Long waves behind the cheek and shoulders
 for(let j=0;j<5;j++)lock([[39,58,26],[67+j*4,129,21],[58+j*6,171,15],[77+j*8,219,12],[64+j*9,258,1]],j,.77)
 path('M45 162Q78 178 93 232Q116 284 163 334Q181 349 177 373Q173 381 170 367L167 360L166 378Q162 384 160 377L155 355Q98 316 58 250L28 195Z',lin(73,253,115,226,'#793347','#d57458','#ffb476','#fff4bc'))
 path('M44 164Q77 147 86 187Q88 207 119 232L105 244L89 241L82 253L36 223Z',lin(42,244,94,176,'#58285dcf','#ee9da8b8','#fff7d5aa'),'#ffe3c5ac')
 path('M-14 78L45 86Q33 147 62 165L16 219L-53 170Q-10 168 -8 95',skin)
 const bodice=path('M-47 154Q-3 135 27 198Q43 181 56 157Q87 184 60 220L28 263Q-33 278 -91 242Z',lin(-61,193,68,207,'#2c2357','#714384','#b56694','#ffbba1','#ffdaa1'))
 begin();c.clip(bodice)
 for(let j=0;j<9;j++){
  let u=-74+j*13
  path(`M${u} 246 Q${u+19} 224 ${-12+9*j} 172`,null,j%2?'#ffccab57':'#52174343',2)
 }
 end()
 for(let i=0;i<45;i++){
  let u=i/44
  oval(-41+u*96,153+u*6+sin(u*pi)*40,1.6,2,'#fff1d8')
  oval(-87+u*115,242+sin(u*2)*22,1.85,2,'#ffd672')
 }
 jewel(26,200,8)
 for(let i=0;i<9;i++){
  const x=i*9,a=rr(-14,9)
  lock([[18+i*2,44,24],[-40+x*.53,107,30],[-103+x+a,145+a,25],[-126+x+a,203,28],[-169+x,241+a,20],[-184+x+a,288,14],[-228+x,329+a,1]],rr(0,6),i<2?1.15:.88)
 }
 // Bent elbow, palm and separately curled fingers
 path('M-32 170Q-9 135 14 182L40 230Q66 229 134 210Q145 201 161 200L179 204Q198 217 197 222Q196 226 191 223L177 212L163 210L146 223Q74 263 20 265Q-4 252 -32 182Z',lin(40,209,54,259,'#fcbe89','#e98b60','#9e4644','#6b2836'))
 for(let j=0;j<3;j++){
  begin(158-j*3,208+j*5,1-.11*j,1)
  path('M-9 4Q2 -5 17 0L33 13Q34 18 29 16L14 7L0 10Z',lin(5,-2,4,12,'#ffe1a2','#f3915e','#b84a44'))
  end()
 }
 path('M130 212Q157 187 191 216M40 231Q88 225 134 210',null,'#fff1bb',1.35)
 path('M-51 164Q-30 134 1 157Q16 198 34 218Q9 248 -12 235Q-42 262 -82 243Q-54 202 -51 164',lin(-59,217,24,184,'#3e31639d','#905b8fbf','#e98c97a3','#fff1cebc'),'#ffe6deaa')
 for(let j=0;j<11;j++){
  let x=-79+j*11,y=241-sin(j)*6-j*2
  path(`M-25 154Q-26 186 ${x} ${y} l11 -4 Q-14 183 -25 154`,lin(-27,155,x,y,'#fff2de00','#fff2de44','#fff2de19'),'#fff2de40',1)
  for(let k=0;k<12;k++){let t=rand();oval(-26+(x+26)*t*t+rr(-5,5),154+(y-154)*t,1,1,'#fff1ddb0')}
 }
 for(let i=0;i<10;i++)oval(126+9*i/9,211+i*2,2,2,'#fff6cf',0,'#b76851',.75)
 // Profile, lit from below
 begin(39,69,.87,.9,angle)
 path('M-58 42Q-95 -29 -49 -55Q18 -96 48 -39L0 29Q-30 23 -45 72Z',rad(4,-44,97,'#ffda82','#aa562e','#612327','#301526'))
 for(let i=0;i<5;i++){
  lock([[-19,-36,36],[-56+i*9,18,28],[-44+i*8,59,24],[-82+i*10,98,13],[-89+i*5,142,1]],i,.85)
 }
 path('M-34 13Q-33 -56 20 -55Q57 -53 57 -18Q58 -5 55 4L65 15Q66 19 57 21L56 25Q58 28 54 32Q52 35 53 39Q51 52 41 54Q17 55 -10 38L-34 23Z',rad(58,38,85,'#ffdfa5','#ef9e6e','#cb7054','#772d39','#461a28'),'#ffc485',1)
 oval(-15,12,9,13,'#ed9468',-.33);oval(-14,11,5,8,'#ae4f43',-.4)
 oval(29,19,24,17,rad(29,19,23,'#cb3d409b','#fb667000'))
 oval(38,-1,21,12,rad(36,-4,19,'#5913318c','#7f1a4500'))
 path('M54 4Q58 10 65 15Q58 13 53 14', '#ffefb575')
 path('M-7 34Q12 44 35 51Q7 50 -7 34','#7c293e63')
 oval(33,14,9,4,'#ffd4974c',-.14)
 path('M22 -8Q32 -21 49 -12Q34 -16 22 -8','#6a2d25')
 path('M49 17Q53 19 59 18Q54 23 49 17','#b44938')
 path('M38 27Q47 30 56 26Q52 36 38 27','#ad3236')
 path('M43 29Q49 31 54 28',null,'#fff0d8',.94)
 for(let j=0;j<14;j++)oval(rr(24,46),rr(13,21),rr(.35,.78),.56,'#8c373360')
 path('M-31 28Q-94 -44 -10 -69Q52 -83 64 -26Q68 -16 58 -3Q54 -25 39 -34Q28 -4 -19 1Q-17 21 -31 28',rad(5,-56,62,'#ffbd77','#a5552c','#4e1d21'))
 for(let j=0;j<4;j++){
  lock([[48,-45,11],[23,-61+j*6,14],[-17,-60+j*7,18],[-54,-33+j*5,18],[-61,24+j*7,3]],j,.85)
 }
 lock([[38,-47,11],[55,-38,11],[59,-18,7],[55,-5,.6]],3,1.07)
 lock([[38,-44,9],[16,-28,17],[-24,-15,15],[-38,19,9],[-51,38,.5]],4,.98)
 lock([[41,-42,6],[20,-19,10],[-21,1,6],[-19,32,.6]],1.6,.94)
 oval(-14,24,3,3,'#fff3bf');jewel(-11,34,6)
 path('M-62 -26Q-24 -55 13 -54L5 -71L-3 -65L-23 -85L-31 -61L-53 -66Z',lin(-52,-78,-37,-48,...gold),'#ffec9b',1.4)
 jewel(-22,-65,8);sparkle(-23,-84,9)
 for(let i=0;i<56;i++){let x=rr(-62,13);blossom(x,-55-x*.38+rr(-5,5),rr(1,5))}
 end()
}
// Short tapered guard hairs. Follow the contour at the cheeks and haunches.
function coat(d,f,x,y,w,h,n,angle=0){
 const outline=path(d,f,'#ffddac33',.7)
 begin();c.clip(outline)
 for(let i=0;i<n;i++){
  let a=rr(x,x+w),b=rr(y,y+h),l=rr(1.2,4)
  line(a,b,a+l*(angle+rr(-.32,.32)+(a-x)/w-.5),b+l,pick(['#fff0bf37','#ffdeb532','#29132938','#32112223']),rr(.21,.72))
 }
 end()
 // Break the backlit edge into short guard hairs.
 begin();c.lineWidth=2.2
 const m=c.getTransform()
 for(let j=0;j<n/3;j++){
  let a=rr(x,x+w),b=rr(y,y+h)
  if(c.isPointInStroke(outline,m.a*a+m.c*b+m.e,m.b*a+m.d*b+m.f)){
   line(a,b,a+rr(-2,2)+angle,b+rr(.9,4.5),'#ffd3957c',.56)
   c.lineWidth=2.2
  }
 }
 end()
}
function fawn(){
 begin(-324,294,.97)
 begin(0,5,1,.18);oval(0,0,123,123,rad(0,0,123,'#110820ed','#130920bb','#11082000'));end()
 const cream=rad(19,-112,142,'#fff4cc','#eed5ca','#ac92a2','#534765')
 coat('M-113 -21Q-112 -91 -37 -78Q11 -60 31 -90L57 -126L79 -108Q60 -36 32 -22Q7 1 -76 -2Z',cream,-113,-110,191,108,3900)
 for(let i=0;i<43;i++){let x=rr(-88,-7);oval(x,-58+sin(x*.05)*6+rr(-10,8),rr(1,4),1.6,'#fff2da84')}
 path('M-83 -45Q-141 -3 -81 3L-15 6L-11 -3L-66 -12Q-24 -59 -83 -45M10 -34Q-9 -7 29 -1L73 -6L74 -14L36 -18L39 -41',rad(-70,-33,82,'#e1c6b9','#826480','#40304b'))
 coat('M-100 -15Q-105 -50 -73 -54Q-42 -51 -47 -27L-62 -13L-24 -10Q-11 -9 -14 -1Q-44 3 -82 -3Z',rad(-75,-51,58,'#dac3c5','#a08aa1','#584461'),-99,-55,85,54,700)
 coat('M13 -52Q-7 -7 21 -5L67 -4Q73 -13 61 -15L34 -19L46 -48Z',rad(42,-48,50,'#edd4bf','#a88d95','#50415d'),6,-52,64,49,550)

 for(let i=0;i<17;i++)blossom(22+i*2,-78+i*1.42+rr(-3,3),rr(2,6))
 end()
}
function fawnHead(){
 begin(-60,113,1)
 const cream=rad(68,-160,80,'#ffe9c1','#edc6ac','#8c6772')
 for(let i of [-1,1]){
  begin(62+i*19,-136,1,1,i*.72)
  path('M0 0Q-19 -15 -7 -50Q18 -33 8 -7Z',cream,'#ffe5be',2)
  path('M1 -5Q-10 -22 -7 -42Q11 -22 1 -5','#bd7461');end()
 }
 coat('M36 -117Q38 -160 79 -150Q100 -147 105 -121L129 -105Q135 -91 120 -89Q101 -89 87 -95Q48 -84 36 -117',rad(95,-139,66,'#fff1d4','#dba890','#785474'),36,-151,97,67,1900,.76)
 oval(126,-101,7,5,'#3a1a25',-.35)
 oval(89,-121,9,7,'#401f2b',.32);oval(91,-121,6,6,'#201123');oval(94,-124,2.6,2,'white')
 path('M123 -93Q114 -92 111 -95',null,'#6c3845',1.1)
 end()
}
const foxFur=['#ffe0a3','#ef873d','#a63920','#581f25','#29192b']
function pet(fox,ears=false,back=false){
 const f=fox?foxFur:['#fff4db','#ffdec4','#ad8791','#645176','#382339']
 const white=lin(0,-97,3,5,'#ffebc2','#b08a8c','#654363')
 if(back){
  // The second rabbit sits with its back to us, one ear pricked.
  oval(17,-8,12,6,white)
  coat('M-29 -12C-39 -37 -19 -47 -13 -69L16 -67C14 -36 39 -22 23 -8Q-1 8 -29 -12',rad(17,-64,74,'#ffecb8','#b18977','#5e4154','#352536'),-35,-70,72,73,2700,-.23)
  coat('M-27 -12Q-25 -40 -11 -36Q7 -36 9 -6Q-11 5 -27 -12',rad(0,-29,35,'#a07472','#57384e','#36223b'),-27,-36,42,40,620)
  oval(-29,-13,12,11,rad(-33,-19,20,'#ffe5cc','#b69086','#68485a'))
  coat('M-21 -74Q-15 -98 14 -98Q28 -96 34 -76Q46 -67 33 -60Q-14 -43 -21 -74',rad(30,-94,51,'#ffe8c2','#bb8c73','#795461','#4a3040'),-22,-98,64,48,1350,-.6)
  oval(26,-80,3.9,5,'#291728');oval(27,-82,1.6,1.6,'#ffeaca')
  oval(38,-69,2.5,2,'#9e605d')
  return
 }
 if(ears){
  for(let i of [-1,1]){
   begin((fox?-15:12)+i*11,fox?-101:-79,1,1,(fox?.14:-.42)+i*.28)
   path(fox?'M-15 12L-10 -34Q9 -25 12 10Z':'M-8 8Q-21 -56 0 -59Q15 -52 7 8',lin(-12,0,12,0,...f),'#ffc799',1.5)
   if(fox)path('M-13 -19L-10 -34Q0 -30 5 -15L-4 -21Z','#442338')
   path(fox?'M-9 3L-8 -26L5 -3':'M-5 1Q-12 -52 0 -53Q9 -38 4 -4',lin(-6,0,6,0,'#84354a','#f68d6f','#963440'));end()
  }
  return
 }
 if(fox){
  path('M-25 -62L-29 -11Q-41 -7 -31 -2L-14 -3L-9 -72','#2b1521')
  coat('M-30 -89Q-33 -31 -15 -15Q-7 4 36 -3Q64 -5 47 -43Q30 -66 6 -93Z',rad(-23,-92,103,...f),-33,-94,90,95,3000,.5)
  coat('M-31 -86Q-34 -58 -23 -36L-19 -41L-17 -29Q-3 -61 -7 -96',white,-33,-85,32,57,620)
  coat('M-20 -49Q-13 -28 -16 -12Q-29 -8 -24 -3L-6 -3Q-2 -21 -6 -51',lin(-12,-50,-8,-7,'#ad4423','#532029','#291322'),-24,-50,20,45,400)
  coat('M32 -51Q3 -54 1 -26Q-2 -13 12 -11L0 -8L2 -3L38 -3Q63 -23 32 -51',rad(12,-38,45,'#b64d24','#722727','#28172a'),1,-55,50,49,920,.48)
  coat('M39 -35Q73 13 -15 19Q-58 25 -87 -2Q-56 -19 -38 -17Q26 -4 39 -35',lin(0,-31,1,16,...f),-84,-26,144,47,2900,-2)
  coat('M-87 -2Q-57 -18 -40 -17L-49 -11L-32 -12L-45 -5L-30 -4L-51 15Q-72 12 -87 -2Z',lin(-69,-19,-57,18,'#ffdeb6','#b77a5f','#623b46'),-87,-18,60,35,750,-2)
 }else{
  oval(-31,-13,13,13,white)
  coat('M5 -80Q39 -50 18 -8Q-34 16 -34 -29Q-32 -49 5 -80',rad(14,-66,77,...f),-37,-81,77,91,2700)
  coat('M-34 -14Q-35 -39 -17 -38Q-1 -34 -2 -13L-6 -4Q-30 4 -34 -14',rad(-23,-33,34,...f),-34,-39,32,38,650,-.38)
  oval(-9,-5,16,5,rad(-4,-8,17,...f))
  coat('M9 -44Q18 -41 23 -14L30 -9Q32 -2 16 -5Q4 -19 9 -44',lin(8,-14,25,-19,'#745465','#b1928a','#ffe5ca'),8,-44,20,38,380,.2)
  coat('M-16 -70Q-17 -98 13 -98Q33 -98 44 -74Q50 -60 29 -54Q-9 -48 -16 -70',rad(31,-94,53,...f),-18,-98,65,49,1400,.3)
 }
 if(!fox)muzzle(false)
}
function foxHead(){
  coat('M-47 -95Q-38 -125 -8 -114Q19 -110 4 -77Q-17 -67 -38 -72L-65 -82L-66 -90Z',rad(-39,-113,61,...foxFur),-68,-120,77,53,1900,.36)
  coat('M-65 -88Q-37 -82 -21 -91L-9 -85L-21 -83L-14 -80Q-44 -65 -65 -82',lin(-60,-84,-16,-74,'#ffdfac','#cf9272','#85413a'),-66,-92,50,20,520,1.1)
 for(let j=0;j<175;j++){
  let u=rr(-32,-4),v=-73+sin(u*.14)*1.6
  line(u,v-4,u+rr(1,5),v+rr(1,7),j%3?'#ab522c5b':'#ffddad76',rr(.35,1.4))
 }
 muzzle(true)
}
function muzzle(fox){
 const x=fox?-36:25,y=fox?-97:-78
 oval(x,y,5.6,6,'#25141f');oval(x+1,y+2,3.2,2,'#944536');oval(x-1,y-2,2,2,'white')
 oval(fox?-64:43,fox?-89:-67,4,3,fox?'#291320':'#a55052')
 for(let i=0;i<7;i++)line(fox?-51:36,fox?-84:-66,fox?rr(-82,-60):rr(45,67),(fox?-86:-63)+rr(-11,12),'#fff7d680',.5)
}
function lanternPole(x,y,s){
 begin(x,y,s)
 band(-17,0,34,196,['#241523','#a05934','#563128','#2e1a26','#170f20'])
 for(let i=0;i<4;i++)band(-19,9+i*5,38,4,gold)
 band(-21,-5,42,6,gold)
 rect(-15,-44,30,40,lin(0,-44,0,-4,'#3c1a24','#ff9844','#fff494'))
 for(let i of [-16,-9,10,16])rect(i,-45,2,42,'#50252b')
 path('M-21 -45L-5 -59L0 -66L5 -59L21 -45Z',lin(-21,0,22,0,...gold))
 light(0,-20,5.8)
 path('M-14 -41V-7M14 -41V-7',null,'#592d22',2.5)
 for(let j=0;j<96;j++){
  let u=rr(-16,15),v=rr(32,180)
  line(u,v,u+rr(-1,1),v+rr(3,16),j%2?'#290f2359':'#ffc47a49',rr(.35,1.3))
 }
 end()
}
function pierArt(){
 branch(-139,18,122,-.1,4)
 if(!near){
  boat(W-352,shore+114,.73)
  boat(castleX+159,shore+54,.57)
  rushes(W-13,973,1.27);rushes(W-296,1030,.96);rushes(347,1030,.82)
  branch(-202,77,152,.04,5)
  for(let i=0;i<13;i++)garden(i*34-42,973+sin(i*.25)*65,1.4,38)
  for(let i=0;i<12;i++)garden(W-i*36,891+i*13,1.6,28)
  return
 }
 begin(W*.34,440)
 begin()
 c.clip(path('M-1200 73L-208 115L520 560L-1200 580Z'))
 rect(-1200,50,1900,550,'#190e22')
 for(let i=0;i<14;i++){
  let y=91+i*24+i*i*1.4,h=23+i*2.8
  begin(-547,y,1,1,-.112)
  rect(-350,0,1470,h,lin(0,0,0,h,'#c58163','#673536','#4d2b34','#2c1b2c'))
  masonry(-350,0,1470,h,true)
  for(let j=0;j<220;j++)rect(rr(-310,1100),rand()*h,rr(6,134),rr(.4,2),pick(['#ffc4862a','#ffcd9916','#1c0b2066']))
  end()
 }
 glow(-282,158,204,'#ff934162');glow(198,421,243,'#ff8b3845')
 glow(172,314,241,'#ff822680');glow(-304,484,215,'#fd802979');end()
 for(let i=0;i<5;i++)garden(-297-i*69,144-i*6,1.06,43)
 for(let i=0;i<3;i++){
  let x=-291-i*153,y=65-i*12
  path(`M${x} ${y+20}q-73 55 -153 -11`,null,'#301b27',9)
  path(`M${x} ${y+18}q-73 55 -153 -11`,null,'#bc8458',2)
  for(let j=0;j<17;j++)oval(x-j*9,y+20+sin(j*.18)*29-j*.7,2,4,'#d6895966',.55)
 }
 for(let i=0;i<3;i++)lanternPole(-291-i*153,65-i*12,.86)
 fawn()
 gown()
 lanternPole(-313,523,1.23)
 garden(-424,544,1.12,61)
 lanternPole(416,386,1.28)
 const saved=seed
 for(let j=0;j<8;j++){
  let x=423+rr(-17,19)
  path(`M${x} 404 q-43 62 7 154`,null,'#756047',1.7)
  for(let k=0;k<21;k++){
   let y=rr(403,554),u=x-19*sin((y-404)*.02)+rr(-12,11)
   oval(u,y,rr(3,9),rr(2,5),pick(['#342238','#48513c','#624237','#233841','#17202c']),rr(-1.4,1.4))
   if(rand()<.15)blossom(u,y,rr(2,5))
  }
 }
 seed=saved
 garden(497,584,1.6,77)
 end()
 rushes(W-11,1007,1.14)
 garden(W-35,989,1.77,52)
}
function eyes(tile){
 begin(0,0,2)
 {
  begin(0,0,.66,.47)
  if(tile===16)path('M-15 0Q-4 -15 11 -6Q20 5 10 11Q-8 16 -15 0','#fff4de')
  if(tile===17){
   oval(2,2,9.7,10.4,lin(0,-7,0,13,'#251425','#633135','#d37839'))
   oval(3,0,6.8,8,'#301626');oval(-.5,-3,3.4,3.4,'#fff');oval(7,5,1.8,1.8,'#fff9cd')
  }
  if(tile===18)path('M-21 -5Q-16 -2 -12 -6Q5 -20 15 0Q3 -12 -11 1L-10 5Q-16 3 -21 -5','#482031')
  if(tile===19)path('M-20 0Q-3 13 14 1Q0 16 -14 6Z','#502134')
  end()
 }
 end()
}
