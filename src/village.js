// Scene D: a forest village on the far shore. Six homes wait with only a
// night light until the child sends them a lantern. Each resident then comes
// out, is glad, and from then on joins the festival in the other scenes.
const FRIENDS=[
 // Sprite tile, lantern colour, jingle root in semitones above A4.
 {tile:0,hue:6,root:7},  // owl in the hollow of the lantern tree
 {tile:2,hue:0,root:12}, // squirrel in the acorn on the branch
 {tile:4,hue:5,root:4},  // hedgehog under the mushroom
 {tile:6,hue:4,root:-5}, // bear cub in the log cabin
 {tile:8,hue:3,root:0},  // tanuki in the thatched cottage
 {tile:10,hue:2,root:16} // mouse behind the door in the roots
]
const homes=FRIENDS.map(()=>({lit:false,at:-99,joy:-99,taps:0,wait:false}))
const deliveries=Array.from({length:12},()=>({t:-99,h:0,x:0,y:0}))
const releases=new Float32Array(6).fill(99)
let village=false,villageTime=0,villageTouch=-99,villageIdle=7,celebrateAt=-99,lastHome=-1
let friendMask=0,friends=0,treeLights=8,villageReleased=0,celebrations=0,friendSheet,friendBatch,glowBatch,paneBatch,villageBody
function countFriends(){friends=0;for(let i=0;i<6;i++)if(friendMask>>i&1)friends++}
// ---------- painting ----------
function glassDark(w,h){
 // A sleepy home keeps a small warm night light behind blue glass.
 rect(-w/2,-h/2,w,h,lin(0,-h/2,0,h/2,'#141737','#25264c','#3a2a46'))
 glow(0,h*.25,w*.55,'#ff8a4a2c')
}
function panes(w,h,round=false){
 if(round){
  oval(0,0,w/2,h/2,null,0,'#3a2230',4)
  line(-w/2,0,w/2,0,'#3a2230',2.5);line(0,-h/2,0,h/2,'#3a2230',2.5)
  oval(0,0,w/2+3,h/2+3,null,0,'#d39a6c',1.5)
  return
 }
 rect(-w/2-4,-h/2-4,w+8,4,lin(0,0,w,0,...gold));rect(-w/2-6,h/2,w+12,6,lin(-w/2,0,w/2,0,...stone))
 line(-w/2,0,w/2,0,'#3a2230',2.5);line(0,-h/2,0,h/2,'#3a2230',2.5)
 c.strokeStyle='#4a2a2c';c.lineWidth=3;c.strokeRect(-w/2,-h/2,w,h)
}
function plankDoor(w,h){
 arch(w+10,h+8,lin(-w/2,0,w/2,0,'#3a2028','#7b4a36','#3a2028'),'#1e1020',2)
 arch(w,h,lin(-w/2,0,w/2,0,'#4a2620','#9a5a36','#6a3828','#3a1c1c'),'#2a1418',1.5)
 for(let j=-2;j<=2;j++)line(j*w/5,-h*.92,j*w/5,0,'#2e161a90',1.4)
 for(let k of [.3,.7])line(-w/2+2,-h*k,w/2-2,-h*k,'#d08a5260',2)
 oval(w*.3,-h*.42,3,3,'#ffd58a',0,'#6a3a22',1)
}
function home(x,y,s,list){
 // Store a local rectangle (window or door) in scene coordinates.
 return (lx,ly,w,h,shape)=>list.push({x:x+lx*s,y:y+ly*s,w:w*s,h:h*s,shape})
}
function cottage(x,y,s,m){
 const add=home(x,y,s,m.panes)
 begin(x,y,s)
 oval(0,6,178,24,rad(0,6,178,'#06031acc','#06031a00'))
 const wall=path('M-106 2L-101 -110Q0 -118 101 -110L106 2Z',lin(-106,0,106,0,'#3b2c45','#a88d98','#ead0bf','#cfb0a6','#76607a','#2c223f'))
 begin();c.clip(wall)
 masonry(-110,-122,220,126)
 for(let j=0;j<190;j++)oval(rr(-100,100),rr(-112,0),rr(2,9),rr(1,4),pick(['#fff0dc22','#4a32461c','#ffd7b018']),rr(-1,1))
 rect(-110,-34,220,38,lin(0,-34,0,4,'#2a1d3000','#1f142c99'))
 end()
 for(let j=0;j<13;j++)oval(-96+j*16,-1,9,6,pick(['#5c4a5c','#4a3b50','#6d5862']),0,'#2b1f33',1)
 begin(20,0);plankDoor(44,82);end()
 add(20,-41,44,82,2)
 begin(-56,-62);rect(-25,-23,50,46,'#3b2834');glassDark(38,34);panes(38,34);end()
 add(-56,-62,38,34,0)
 begin(70,-64);rect(-14,-17,28,34,'#3b2834');glassDark(20,26);panes(20,26);end()
 add(70,-64,20,26,0)
 const roof=path('M-136 -92Q-126 -120 -96 -152Q-52 -214 0 -240Q52 -214 96 -152Q126 -120 136 -92Q122 -78 96 -84Q0 -99 -96 -84Q-122 -78 -136 -92Z',lin(0,-240,0,-80,'#6b5236','#a8835a','#cfa975','#8c6a44','#3e2c2a'))
 begin();c.clip(roof)
 for(let j=0;j<1100;j++){
  const u=rr(-136,136),v=rr(-242,-80),len=rr(7,20)
  line(u,v,u+u*.05,v+len,pick(['#f2d39a50','#5a3f2a66','#9e7a4c55','#2e1e2455']),rr(.6,1.5))
 }
 for(let k=0;k<4;k++)path(`M-136 ${-96-k*35}Q0 ${-114-k*35} 136 ${-96-k*35}`,null,'#3b2a2450',3)
 rect(-140,-246,280,70,lin(0,-246,0,-176,'#c0ccff38','#c0ccff00'))
 end()
 path('M-136 -92Q-122 -78 -96 -84Q0 -99 96 -84Q122 -78 136 -92',null,'#2a1c1c',3)
 path('M-62 -212Q0 -248 62 -212',null,'#4b3527',8)
 // The eyebrow window rises out of the thatch.
 begin(26,-150)
 path('M-36 8Q-32 -34 0 -36Q32 -34 36 8Q0 0 -36 8Z',lin(0,-36,0,8,'#d9b47a','#8c6a44'),'#3a2a22',1.5)
 begin(0,-10);rect(-16,-11,32,22,'#3b2834');glassDark(26,16);panes(26,16);end()
 end()
 add(26,-160,26,16,0)
 band(-84,-226,20,56,stone);band(-88,-230,28,8,gold)
 garden(-62,6,.62,12);garden(74,6,.55,10)
 end()
 m.hook={x:x+48*s,y:y-92*s};m.peak={x,y:y-236*s};m.eaves=[{x:x-128*s,y:y-90*s},{x:x+128*s,y:y-90*s}]
}
function cabin(x,y,s,m){
 const add=home(x,y,s,m.panes)
 begin(x,y,s)
 oval(0,6,176,24,rad(0,6,176,'#06031acc','#06031a00'))
 const wall=path('M-104 2V-118H104V2Z','#3a2428')
 begin();c.clip(wall)
 for(let j=0;j<8;j++){
  const top=-118+j*15
  rect(-110,top,220,15,lin(0,top,0,top+15,'#2a1618','#8a5236','#c48452','#6a3a28','#24121a'))
  for(let k=0;k<30;k++){const u=rr(-104,104);line(u,top+rr(3,12),u+rr(6,30),top+rr(3,12),pick(['#ffcf9a30','#1e0e1440']),rr(.5,1.2))}
 }
 masonry(-104,-120,208,122,true)
 end()
 for(let side of [-1,1])for(let j=0;j<8;j++){
  const cx=side*104,cy=-110+j*15
  oval(cx,cy,9,8,rad(cx,cy,9,'#e8b07a','#a8683e','#4a2a22'),0,'#2a1616',1)
  oval(cx,cy,4,3.5,null,0,'#7a4a2e',.8)
 }
 begin(-10,0);plankDoor(42,80);end()
 add(-10,-40,42,80,2)
 for(let k of [-1,1]){
  begin(k*58+6,-66)
  rect(-24,-21,48,42,'#2a1618');glassDark(36,32);panes(36,32)
  for(let q of [-1,1]){
   begin(q*30,0)
   rect(-8,-19,16,38,lin(-8,0,8,0,'#3a5a4a','#5a8a6a','#2a4038'))
   line(-7,-17,7,17,'#1a2a2280',1.5);line(-7,17,7,-17,'#1a2a2280',1.5)
   end()
  }
  end()
  add(k*58+6,-66,36,32,0)
 }
 const roof=path('M-130 -106L0 -214L130 -106Q0 -116 -130 -106Z',lin(0,-214,0,-106,'#22323a','#3d5a52','#2a3c3e','#182228'))
 begin();c.clip(roof)
 for(let row=0;row<9;row++){
  const yy=-110-row*12,half=130-row*13.2
  for(let u=-half;u<half;u+=14)path(`M${u} ${yy}q7 7 14 0v-12h-14z`,pick(['#3f5c4e','#4b6a58','#334a42','#57745e']),'#1a262640',1)
 }
 for(let j=0;j<160;j++)oval(rr(-110,110),rr(-200,-108),rr(2,7),rr(1,3),pick(['#7aa06a40','#a4c47a30','#20302c50']),rr(-1,1))
 end()
 path('M-136 -104L0 -218L136 -104',null,'#c48a5a',5);path('M-136 -104L0 -218L136 -104',null,'#4a2a22',2)
 // A small porch roof over the door, and a log stair.
 path('M-44 -92L-10 -112L24 -92Z','#2a3c3e','#c48a5a',2)
 band(-40,-92,4,90,gold);band(16,-92,4,90,gold)
 rect(-40,-2,60,6,lin(0,0,60,0,'#5a3422','#a86a42','#4a2a1e'))
 band(58,-196,18,52,stone);band(54,-200,26,7,gold)
 garden(-70,6,.6,11);garden(76,6,.6,11)
 end()
 m.hook={x:x+14*s,y:y-96*s};m.peak={x,y:y-216*s};m.eaves=[{x:x-132*s,y:y-104*s},{x:x+132*s,y:y-104*s}]
}
function mushroom(x,y,s,m){
 const add=home(x,y,s,m.panes)
 begin(x,y,s)
 oval(0,8,170,26,rad(0,8,170,'#06031add','#06031a00'))
 const stem=path('M-66 2Q-74 -60 -58 -118L58 -118Q74 -60 66 2Z',lin(-70,0,70,0,'#4a3a52','#b8a2a6','#f4e2cc','#e0c8b4','#8a7484','#3a2c44'))
 begin();c.clip(stem)
 for(let j=0;j<240;j++){const u=rr(-66,66);line(u,rr(-118,0),u+rr(-2,2),rr(-118,0),pick(['#fff4e030','#5a466030']),rr(.5,1.4))}
 rect(-70,-122,140,40,lin(0,-122,0,-82,'#1a0c2499','#1a0c2400'))
 end()
 begin(-8,0);plankDoor(40,72);end()
 add(-8,-36,40,72,2)
 begin(38,-70);oval(0,0,17,17,'#3a2834');begin();c.clip(new Path2D('M-14 0a14 14 0 1 0 28 0a14 14 0 1 0 -28 0'));glassDark(28,28);end();panes(28,28,true);end()
 add(38,-70,28,28,1)
 const cap=path('M-152 -108Q-150 -206 -40 -236Q0 -246 40 -236Q150 -206 152 -108Q90 -88 0 -92Q-90 -88 -152 -108Z',rad(-30,-226,220,'#ff8a6c','#d23c3c','#a3223a','#5a1230','#2a0a22'))
 begin();c.clip(cap)
 rect(-160,-140,320,52,lin(0,-140,0,-90,'#3a081e00','#2a061a99'))
 rect(-160,-250,320,60,lin(0,-250,0,-190,'#c8d0ff40','#c8d0ff00'))
 end()
 path('M-152 -108Q-90 -88 0 -92Q90 -88 152 -108Q90 -112 0 -108Q-90 -112 -152 -108',lin(-150,0,150,0,'#6a4a5a','#e8cdb8','#a88a98'))
 for(let j=-9;j<=9;j++)line(j*15,-104,j*17,-96,'#5a3a4a90',1)
 for(let j=0;j<26;j++){
  const a=rr(-2.7,-.45),d=rr(.2,.92),u=cos(a)*150*d,v=-108+sin(a)*130*d
  const r=rr(6,15)*(1-d*.35)
  oval(u,v+2,r,r*.62,'#2a061a66',0)
  oval(u,v,r,r*.62,rad(u-r*.3,v-r*.3,r*1.3,'#fffaf0','#f2dcc4','#b89aa0'),0,'#8a5a6a',.8)
 }
 for(let k of [-1,1]){
  begin(k*112,4,.42)
  path('M-14 0Q-16 -30 -10 -48H10Q16 -30 14 0Z','#e8d6c2')
  path('M-42 -40Q-38 -80 0 -84Q38 -80 42 -40Q0 -32 -42 -40Z',rad(-8,-74,50,'#ff9a7a','#c43a3a','#5a1230'))
  for(let j=0;j<5;j++)oval(rr(-28,28),rr(-74,-48),4,3,'#fff4e8')
  end()
 }
 garden(-96,8,.6,10);garden(92,8,.55,9)
 end()
 m.hook={x:x+24*s,y:y-96*s};m.peak={x,y:y-238*s};m.eaves=[{x:x-148*s,y:y-110*s},{x:x+148*s,y:y-110*s}]
}
function acorn(x,y,s,m){
 const add=home(x,y,s,m.panes)
 begin(x,y,s)
 const body=path('M-62 -40Q-66 -110 0 -124Q66 -110 62 -40Q54 8 0 14Q-54 8 -62 -40Z',rad(-22,-96,110,'#f2b46a','#c47a3a','#8a4a26','#3a1c1c'))
 begin();c.clip(body)
 for(let j=0;j<220;j++){const u=rr(-60,60);line(u,rr(-120,10),u+rr(-3,3),rr(-120,10),pick(['#ffd8a030','#4a201c30']),rr(.5,1.3))}
 end()
 begin(0,8);plankDoor(30,52);end()
 add(0,-18,30,52,2)
 begin(-30,-70);oval(0,0,14,14,'#3a2834');begin();c.clip(new Path2D('M-11 0a11 11 0 1 0 22 0a11 11 0 1 0 -22 0'));glassDark(22,22);end();panes(22,22,true);end()
 add(-30,-70,22,22,1)
 const cap=path('M-74 -104Q-72 -150 0 -158Q72 -150 74 -104Q40 -92 0 -94Q-40 -92 -74 -104Z',lin(0,-158,0,-92,'#8a6040','#5a3a28','#3a2420'))
 begin();c.clip(cap)
 for(let r=0;r<6;r++)for(let u=-80;u<80;u+=11)path(`M${u+(r%2)*5} ${-98-r*10}q5.5 -9 11 0`,null,pick(['#c48a5a90','#2a161490']),1.4)
 end()
 band(-4,-178,8,22,['#3a2420','#7a5034','#3a2420'])
 path('M4 -170q18 -14 30 -4q-14 2 -30 4',lin(4,-176,34,-170,'#3a5a3a','#6a9a5a'))
 end()
 m.hook={x:x+34*s,y:y-44*s};m.peak={x,y:y-160*s};m.eaves=[{x:x-72*s,y:y-104*s},{x:x+72*s,y:y-104*s}]
}
// The lantern tree: a broad oak whose tips keep a lantern for every gift.
function limb(x,y,len,ang,depth,tips){
 const bend=rr(-.25,.25),X=x+cos(ang)*len,Y=y+sin(ang)*len
 const mx=x+cos(ang+bend)*len*.5,my=y+sin(ang+bend)*len*.5
 c.lineCap='round'
 c.strokeStyle='#130e1f';c.lineWidth=1.2+depth*2.1+len*.03
 c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(mx,my,X,Y);c.stroke()
 c.strokeStyle='#6a5868';c.lineWidth=.6+depth*.45
 c.beginPath();c.moveTo(x-1,y-2);c.quadraticCurveTo(mx-1,my-2,X-1,Y-2);c.stroke()
 if(depth>0){
  const n=depth>2?3:2
  for(let j=0;j<n;j++)limb(X,Y,len*rr(.62,.8),ang+rr(-.3,.3)+.6*(j-(n-1)/2),depth-1,tips)
 }else tips.push({x:X,y:Y})
}
// A tapered, curved bough filled as a ribbon.
function bough(x0,y0,cx,cy,x1,y1,w0,w1){
 const L=[],R=[]
 for(let k=0;k<=16;k++){
  const u=k/16,v=1-u
  const x=v*v*x0+2*u*v*cx+u*u*x1,y=v*v*y0+2*u*v*cy+u*u*y1
  const dx=2*v*(cx-x0)+2*u*(x1-cx),dy=2*v*(cy-y0)+2*u*(y1-cy),n=Math.hypot(dx,dy)||1
  const w=(w0+(w1-w0)*u)/2
  L.push([x-dy/n*w,y+dx/n*w]);R.push([x+dy/n*w,y-dx/n*w])
 }
 const p=new Path2D();p.moveTo(...L[0]);for(const q of L)p.lineTo(...q);for(const q of R.slice().reverse())p.lineTo(...q);p.closePath()
 draw(p,'#1c1424')
 begin();c.clip(p)
 for(let k=0;k<60;k++){const a=floor(rand()*15),b=rand();const P=L[a],Q=R[a];line(P[0]+(Q[0]-P[0])*b,P[1]+(Q[1]-P[1])*b,L[a+1][0]+(R[a+1][0]-L[a+1][0])*b,L[a+1][1]+(R[a+1][1]-L[a+1][1])*b,pick(['#0c0814','#3a2c3a','#2a1e2c']),rr(1,2.5))}
 end()
 const up=L[8][1]<R[8][1]?L:R,down=up===L?R:L
 c.lineCap='round'
 for(const [side,col,wd] of [[up,'#8a7a9a90',2],[down,'#0a0610',2.5]]){c.strokeStyle=col;c.lineWidth=wd;c.beginPath();side.forEach((q,k)=>k?c.lineTo(...q):c.moveTo(...q));c.stroke()}
}
function clump(x,y,r){
 // Dark core, cool moonlit crown and a few leaves catching warm light.
 oval(x,y+r*.12,r,r*.72,'#08142a')
 for(let i=0;i<120;i++){
  const a=rand()*tau,s=sqrt(rand()),b=r*rr(.06,.2)
  const top=-sin(a)*s
  const col=top>.45?pick(['#3a6070','#4a7478','#2c5262']):top>-.1?pick(['#163048','#1c3a50','#122a40']):pick(['#0a1830','#0e1e36'])
  oval(x+cos(a)*r*s,y+sin(a)*r*.72*s,b,b*.55,col,a)
 }
 for(let i=0;i<10;i++){const a=rand()*tau;oval(x+cos(a)*r*.8,y+sin(a)*r*.55,r*.05,r*.03,'#b07a4a70',a)}
}
function lanternTree(TX,ground,L){
 const tips=[]
 begin(TX,ground)
 oval(0,10,290,36,rad(0,10,290,'#05031add','#05031a00'))
 // Buttress roots running out under the grass.
 for(let k of [-1,1])for(let j=0;j<3;j++){
  path(`M${k*(26+j*20)} -60Q${k*(64+j*44)} -14 ${k*(118+j*52)} ${8+j*3}Q${k*(70+j*36)} 6 ${k*(16+j*14)} -10Z`,lin(0,-50,0,10,'#4a3a4a','#241a2c','#120c1a'),'#8a6a6a40',1.2)
 }
 const trunk=path('M-122 4Q-70 -10 -62 -90Q-56 -180 -66 -260Q-76 -320 -110 -366Q-70 -372 -30 -330Q-6 -370 18 -372Q30 -330 58 -350Q96 -372 112 -362Q74 -322 66 -250Q58 -170 64 -90Q70 -10 126 4Z',lin(-100,0,100,0,'#140e1c','#3a2c3c','#6a5466','#3c2c3c','#1a1222','#100a16'))
 begin();c.clip(trunk)
 c.globalCompositeOperation='multiply'
 for(let i=0;i<5;i++)c.drawImage(relief[2],-130+i*54,-386,54,392)
 c.globalCompositeOperation='source-over'
 rect(-130,-380,70,390,lin(-130,0,-56,0,'#9aaaff30','#9aaaff00'))
 rect(40,-380,90,390,lin(130,0,40,0,'#ff9a5a26','#ff9a5a00'))
 for(let j=0;j<5;j++){const y=-60-j*60;oval(rr(-30,30),y,rr(6,12),rr(4,8),'#0e0a16a0',0,'#7a6070a0',1)}
 end()
 // Hollow for the owl.
 begin(-6,-262)
 oval(0,4,42,52,lin(0,-46,0,54,'#3a2a3a','#6a5060','#20182a'))
 begin();c.clip(new Path2D('M-30 0a30 40 0 1 0 60 0a30 40 0 1 0 -60 0'));glassDark(60,80);end()
 oval(0,0,32,42,null,0,'#8a6a6a',3)
 for(let j=0;j<16;j++)oval(rr(-34,34),40+rr(-4,6),rr(4,9),rr(2,4),pick(['#3a5a3a','#4a6a40','#2a4030','#5a7a4a']),rr(-1,1))
 end()
 // Little arched door in the roots for the mouse.
 begin(80,-4)
 path('M-32 6Q-36 -46 0 -56Q36 -46 32 6Z',lin(0,-56,0,6,'#3a2a3a','#1a1222'))
 begin(0,0,.78);plankDoor(38,58);end()
 begin(28,-30);oval(0,0,10,10,'#2a1a26');glassDark(14,14);panes(14,14,true);end()
 for(let j=0;j<5;j++)oval(-26+j*13,6,8,5,pick(['#5c4a5c','#4a3b50','#6d5862']),0,'#2b1f33',1)
 end()
 // Boughs, then twigs; their tips carry the lanterns.
 const boughs=[[-90,-350,-200,-400,-300,-372,40,16],[-60,-360,-120,-460,-200,-500,34,14],[-10,-368,-30,-470,-60,-560,30,12],[30,-368,70,-480,110,-540,30,12],[80,-356,150,-440,240,-470,34,14],[100,-356,220,-380,330,-360,38,14]]
 for(const [x0,y0,cx,cy,x1,y1,w0,w1] of boughs){
  bough(x0,y0,cx,cy,x1,y1,w0,w1)
  const a=Math.atan2(y1-cy,x1-cx)
  limb(x1,y1,60,a,3,tips)
  limb((cx+x1)/2,(cy+y1)/2,50,a-.7,2,tips)
 }
 // A rounded crown of overlapping clumps with a few gaps to the stars.
 const crown=[]
 for(let j=0;j<120;j++){
  const a=rand()*tau,r=sqrt(rand())
  const x=cos(a)*330*r,y=-470+sin(a)*190*r
  if(y<-650)continue
  crown.push([x,y,rr(30,52)*(1.1-.3*r)])
 }
 for(const t of tips)if(rand()<.35&&t.y>-660)crown.push([t.x+rr(-10,10),t.y+rr(-10,8),rr(24,36)])
 crown.sort((p,q)=>p[1]-q[1])
 for(const [x,y,r] of crown)clump(x,y,r)
 L.crown=crown.filter(([x,y,r])=>r>28).map(([x,y,r])=>({x:TX+x+rr(-.3,.3)*r,y:ground+y+r*rr(.1,.5)}))
 for(const t of tips)if(rand()<.25)line(t.x,t.y,t.x+rr(-6,6),t.y+rr(6,14),'#130e1f',1.5)
 end()
 L.tips=tips.map(t=>({x:TX+t.x,y:ground+t.y}))
 // The squirrel's acorn sits out on the right bough.
 const b=L.bough
 bough(b.x0,b.y0,(b.x0+b.x1)/2,(b.y0+b.y1)/2-12,b.x1,b.y1,22,10)
 for(let j=0;j<4;j++)limb(b.x1-j*34,b.y1-j*4,rr(30,50),rr(-2.2,-.8),2,[])
}
function onBough(L,x){const b=L.bough,u=(x-b.x0)/(b.x1-b.x0);return b.y0+(b.y1-b.y0)*u-12*4*u*(1-u)}
function villageBack(L){
 near=false;castleX=L.castle
 heaven(W*.86,92)
 for(let i=0;i<340;i++){
  const x=rand()*W,d=abs(x/W-.3)
  pine(x,shore+1,rr(8,26)+min(.5,d)*rr(10,170),pick(['#101b36','#121b33','#1b2541']),'#8e574d')
 }
 glow(W*.5,shore,W*.7,'#956ba441',.098)
 for(let i=0;i<380;i++){
  const x=rand()*W,y=shore-rand()**2*50
  if(i%4===0)foliage(x,shore-rr(1,12),rr(3,14),rand()<.35)
  if(i%2===0)light(x,y,rr(.35,1.6),rr(.38,1))
 }
}
function villageCastle(L,lit){
 near=true;shining=lit;castleX=L.castle
 begin(castleX,shore,.55,.55);c.translate(-castleX,-shore);waterfront();end()
 shining=false
}
function villageFront(L){
 // Forest walls on both sides leave a window onto the lake and the palace.
 for(let j=0;j<2;j++){
  for(let x=-20;x<W+30;x+=rr(14,30)){
   const u=x/W
   if(u>.24&&u<.66)continue
   const h=(170+260*min(1,abs(u-.45)*2.2))*rr(.7,1.15)*(j?.82:1)
   fir(x,610+rr(-8,14)+j*10,h,j)
  }
 }
 // The near bank and meadow.
 const bank=new Path2D()
 bank.moveTo(-2,1002);bank.lineTo(-2,600)
 for(let x=0;x<=W;x+=8)bank.lineTo(x,606+7*sin(x*.021)+5*sin(x*.067)+(x>W*.25&&x<W*.66?12:-6))
 bank.lineTo(W+2,600);bank.lineTo(W+2,1002);bank.closePath()
 draw(bank,lin(0,600,0,1000,'#22344a','#1e2c44','#202840','#15182a'))
 begin();c.clip(bank)
 // Broad mottling, a cool sheen near the water and warm pools by the doors.
 for(let j=0;j<70;j++){const x=rand()*W,y=rr(610,1000);glow(x,y,rr(60,180),pick(['#2c4a5a40','#0a102040','#3a3a6030','#1a2a3a50']),rr(.25,.5))}
 glow(W*.45,640,W*.4,'#7a9ad030',.12)
 for(const [x,y] of [[W*.135,690],[W*.885,700],[W*.77,930],[L.TX+80,750]])glow(x,y,200,'#ff8a4a1c',.35)
 for(let j=0;j<11000;j++){
  const x=rand()*W,y=600+rand()**.8*400,h=rr(3,11)*(.6+(y-600)/320)
  line(x,y,x+rr(-2.5,2.5),y-h,pick(['#3a5a5a48','#1a2a3a60','#6a8a7a30','#0e1626a0','#a8b8c822','#2a3a3060']),rr(.5,1.4))
 }
 for(let j=0;j<160;j++){
  const x=rand()*W,y=rr(640,1000),k=(y-600)/400
  for(let i=0;i<9;i++){const a=rr(-.5,.5);line(x,y,x+sin(a)*22*k,y-cos(a)*(18+20*k),pick(['#2a4a4a','#1a3038','#4a6a5a']),1+k)}
  line(x,y,x+3,y-22*k-14,'#9ab8b060',.8)
 }
 // A pale path winds from the foreground to the tree and the doors.
 const road=[],q0=[W*.5,1012],q1=[W*.54,860],q2=[L.TX,L.ground+6]
 for(let k=0;k<=30;k++){const u=k/30,v=1-u;road.push([v*v*q0[0]+2*u*v*q1[0]+u*u*q2[0],v*v*q0[1]+2*u*v*q1[1]+u*u*q2[1],230-170*u])}
 for(const [spread,col] of [[1.25,'#2a243a40'],[1.1,'#3a324a70'],[1,'#4e4460']]){
  const p=new Path2D();road.forEach(([x,y,w],k)=>k?p.lineTo(x-w*spread/2,y):p.moveTo(x-w*spread/2,y))
  for(const [x,y,w] of road.slice().reverse())p.lineTo(x+w*spread/2,y)
  p.closePath();draw(p,col)
 }
 for(let k=2;k<30;k+=2){
  const [x,y,w]=road[k]
  for(let i=0;i<1;i++){
   const u=x+(k%4?-.18:.18)*w+rr(-.06,.06)*w,r=w*rr(.15,.2)
   oval(u,y+3,r,r*.45,'#120e1c90')
   oval(u,y,r,r*.42,rad(u-r*.3,y-r*.2,r*1.2,'#9a8c9c','#6a5c70','#3a3046'),rr(-.2,.2),'#2a2236',1)
  }
 }
 for(let j=0;j<500;j++){const [x,y,w]=pick(road);oval(x+rr(-.5,.5)*w,y+rr(-8,8),rr(.6,2),rr(.5,1.2),pick(['#a89aa860','#2a223a70']))}
 end()
 for(const [x,y,s] of [[W*.455,780,.5],[L.TX+150,690,.42]]){lanternPole(x,y,s);glow(x,y-10*s,90,'#ff9a4a40')}
 L.posts=[[W*.455,780-10*.5],[L.TX+150,690-10*.42]]
 // Rushes along the water and flowers in the grass.
 for(let x=W*.24;x<W*.68;x+=rr(30,70))rushes(x,618,rr(.32,.5))
 lanternTree(L.TX,L.ground,L)
 const m=L.meta
 cottage(L.tanuki.x,L.tanuki.y,L.tanuki.s,m[4])
 cabin(L.bear.x,L.bear.y,L.bear.s,m[3])
 mushroom(L.hedgehog.x,L.hedgehog.y,L.hedgehog.s,m[2])
 acorn(L.squirrel.x,L.squirrel.y,L.squirrel.s,m[1])
 for(let j=0;j<12;j++)garden(rr(0,W),rr(860,1000),rr(.9,1.5),rr(14,30))
 for(let j=0;j<5;j++)garden(W*.02+j*40,990-j*8,1.5,26)
 for(let j=0;j<5;j++)garden(W*.98-j*40,990-j*8,1.5,26)
 grain(W,1000,9000)
}
function villageLayout(){
 const TX=W*.585,ground=736
 const L={TX,ground,castle:W*.3,shore:528,boat:{x:W*.43,y:590},princess:{x:W*.33,y:560},
  tanuki:{x:W*.135,y:668,s:.9},bear:{x:W*.885,y:676,s:.86},hedgehog:{x:W*.77,y:912,s:.9},
  bough:{x0:TX+30,y0:ground-316,x1:TX+300,y1:ground-376},
  meta:Array.from({length:6},()=>({panes:[],hook:null,peak:null,eaves:null}))}
 L.squirrel={x:TX+236,y:onBough(L,TX+236)-8,s:.82}
 // The hollow and root door are part of the tree.
 const m=L.meta
 m[0].panes.push({x:TX-6,y:ground-262,w:60,h:80,shape:3});m[0].hook={x:TX+30,y:ground-300};m[0].peak={x:TX-6,y:ground-310};m[0].eaves=[{x:TX-60,y:ground-330},{x:TX+60,y:ground-330}]
 m[5].panes.push({x:TX+80,y:ground-26,w:30,h:46,shape:2},{x:TX+108,y:ground-34,w:14,h:14,shape:1})
 m[5].hook={x:TX+52,y:ground-46};m[5].peak={x:TX+80,y:ground-56};m[5].eaves=[{x:TX+46,y:ground-40},{x:TX+112,y:ground-40}]
 return L
}
// Each friend stands by its door. [x, y of feet, sprite size, facing]
function friendSpots(L){
 const m=L.meta
 return [
  [L.TX-6,L.ground-214,124,1],
  [L.TX+158,onBough(L,L.TX+158)+2,116,1],
  [L.hedgehog.x-118,L.hedgehog.y+10,156,1],
  [L.bear.x-138,L.bear.y+14,178,1],
  [L.tanuki.x+140,L.tanuki.y+14,172,-1],
  [L.TX+134,L.ground+6,96,1]
 ]
}
function friendArt(){
 const a=surface(1024,1792)
 for(let i=0;i<28;i++){
  begin((i%4)*256+128,floor(i/4)*256+128)
  if(i<12)critter(i>>1,i%2===1)
  else if(i===12){glow(0,0,120,'#ffb05a90');rect(-92,-92,184,184,rad(0,10,140,'#fff6c8','#ffc86a','#ff8a3a','#c0502a'))}
  else if(i===13){glow(0,0,124,'#ffb05a80');oval(0,0,96,96,rad(0,10,110,'#fff6c8','#ffc86a','#ff8a3a','#c0502a'))}
  else if(i===14){glow(0,0,124,'#ffa04a80');begin(0,110,2.05,1.24);arch(92,176,rad(0,-40,120,'#fff8d0','#ffd07a','#ff9440','#b8482a'));end()}
  else if(i===15){
   glow(0,0,110,'#ff6aa070')
   path('M0 70C-30 40 -92 10 -92 -30C-92 -70 -40 -86 0 -46C40 -86 92 -70 92 -30C92 10 30 40 0 70Z',rad(-20,-40,120,'#fff0f4','#ff9ac4','#ff5a8a','#c02a5a'),'#ffe0ec',4)
   oval(-40,-40,16,10,'#ffffffa0',-.6)
  }else if(i===16){
   glow(0,0,116,'#ffd25a70')
   const p=new Path2D();for(let k=0;k<10;k++){const r=k%2?40:96,a=-pi/2+k*pi/5;k?p.lineTo(r*cos(a),r*sin(a)):p.moveTo(r*cos(a),r*sin(a))}p.closePath()
   draw(p,rad(-10,-20,110,'#fffbe0','#ffe07a','#ffb43a'),'#fff4c0',3)
  }else if(i>=17&&i<21){
   const col=['#ffc46a','#ff8ac8','#7ae8ff','#c49aff'][i-17]
   glow(0,0,118,col+'90');glow(0,0,54,col);oval(0,0,24,28,'#fffbe8');oval(0,-30,10,8,'#6a4a3a')
  }else if(i===21){glow(0,6,120,'#ff9a4a90');oval(0,8,78,100,rad(0,30,110,'#fff0c0','#ffb050','#e06a2a','#7a2a1a'))}
  else if(i>=22&&i<26){
   // Hanging paper lantern for the porches, four colours.
   const col=['#ff6a4a','#ffb84a','#ff7ab4','#8ad0ff'][i-22]
   glow(0,10,120,col+'60')
   line(0,-112,0,-70,'#3a2420',4)
   oval(0,0,64,74,rad(-12,-10,90,'#fff6d0',col,col,'#5a1a2a'),0,'#3a1a1a',2)
   for(let k=-2;k<=2;k++)path(`M0 -72Q${k*34} 0 0 72`,null,'#5a2a2a70',1.5)
   for(let k=-3;k<=3;k++)line(-60*sqrt(1-(k/3.4)**2),k*20,60*sqrt(1-(k/3.4)**2),k*20,'#7a3a2a50',1.2)
   rect(-26,-80,52,12,lin(-26,0,26,0,...gold));rect(-22,68,44,12,lin(-22,0,22,0,...gold))
   line(0,80,0,116,'#ffd27a',3)
  }else if(i>=26){
   // Moonflower (Ipomoea alba), the night-opening bloom carried from the river.
   const pink=i===27
   glow(0,0,122,pink?'#ff9ad060':'#b8dcff60')
   for(const a of [-2.3,-.9,.5,1.9]){
    begin(0,0,1,1,a)
    path('M0 0Q34 -30 96 -8Q40 26 0 0Z',lin(0,0,96,0,'#1e3a2a','#3f6a44','#27452f'),'#8aa86a60',1.2)
    end()
   }
   const p=new Path2D()
   for(let k=0;k<=80;k++){const a=k/80*tau,r=74*(1+.1*cos(5*a));k?p.lineTo(r*cos(a),r*sin(a)*.9):p.moveTo(r*cos(a),r*sin(a)*.9)}
   p.closePath()
   draw(p,rad(0,0,80,'#fffff4',pink?'#ffe6f4':'#eef6ff',pink?'#f4b0d6':'#bcd6ff',pink?'#c070a8':'#7a9ad8'),'#ffffffb0',2)
   for(let k=0;k<5;k++){const a=k/5*tau-pi/2;path(`M0 0Q${30*cos(a+.2)} ${27*sin(a+.2)} ${70*cos(a)} ${63*sin(a)}`,null,pink?'#e0a0c890':'#c8dcf090',3)}
   glow(0,0,40,'#fffbe0c0');oval(0,0,13,12,rad(0,0,14,'#fffce0','#e8f0a0','#b8c870'))
   for(let k=0;k<5;k++)oval(9*cos(k*1.26),8*sin(k*1.26),2.4,2.4,'#fff6c0')
  }
  end()
 }
 const t=texture(a);t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;return t
}
// Six storybook residents. Each is drawn with its feet near y=100.
function happyEyes(x,y,r,col='#2a1420'){
 path(`M${x-r} ${y+1}Q${x} ${y-r*1.15} ${x+r} ${y+1}`,null,col,r*.42)
 oval(x+r*.2,y+r*.9,r*1.2,r*.55,'#ff7a8a55')
}
function eye(x,y,r){
 oval(x,y,r,r*1.08,'#1a0e18');oval(x-r*.3,y-r*.35,r*.36,r*.36,'#ffffff');oval(x+r*.35,y+r*.35,r*.16,r*.16,'#fff4d0')
}
function critter(kind,happy){
 if(kind===0){
  // Owl: round, no ear tufts, pale facial disc with dark rims.
  oval(0,96,60,10,'#0a061a66')
  coat('M0 -78C46 -78 64 -30 60 18C56 70 30 98 0 98C-30 98 -56 70 -60 18C-64 -30 -46 -78 0 -78Z',rad(-20,-40,120,'#e8a872','#b06a3e','#6a3a2a','#2a1826'),-64,-80,128,180,2600,.1)
  coat('M-34 0Q-36 70 0 86Q36 70 34 0Q0 -12 -34 0Z',rad(0,30,70,'#ffe6c0','#e0b088','#a06a48'),-36,-10,72,96,900)
  for(let j=0;j<16;j++){const u=rr(-26,26),v=rr(8,76);path(`M${u-4} ${v}l4 5l4 -5`,null,'#6a3a2a90',1.6)}
  for(let k of [-1,1]){
   path(`M${k*44} -18Q${k*72} 20 ${k*50} 78Q${k*40} 40 ${k*36} -10Z`,lin(k*36,0,k*66,0,'#8a5032','#4a2a22'),'#e8b07a60',1)
   for(let j=0;j<4;j++)oval(k*(50+j*2),-4+j*14,3.4,2.6,'#fff2dc')
  }
  for(let k of [-1,1]){
   oval(k*21,-42,25,27,rad(k*21,-42,30,'#fff0dc','#e8c8a8','#b08a78'),0,'#6a3a2e',2.6)
   oval(k*21,-42,15,16,null,0,'#c89a80',1.4)
  }
  path('M0 -48L8 -30L0 -20L-8 -30Z',lin(0,-48,0,-20,'#ffd27a','#c88a3a'),'#6a4a2a',1)
  if(happy){happyEyes(-21,-42,11);happyEyes(21,-42,11)}else{eye(-21,-42,11);eye(21,-42,11)}
  for(let k of [-1,1])for(let j=0;j<3;j++)line(k*(10+j*6),92,k*(14+j*7),100,'#e0a050',3)
 }else if(kind===1){
  // Red squirrel: tufted ears, bushy tail curled over the back.
  oval(-6,98,58,9,'#0a061a66')
  coat('M30 90Q86 76 92 18Q98 -40 70 -74Q52 -96 28 -88Q56 -62 52 -20Q48 30 14 70Z',rad(70,-40,110,'#ffb070','#d8622a','#8a3218','#3a1418'),10,-96,90,190,3200,.6)
  coat('M-34 96Q-52 60 -44 18Q-36 -20 -6 -26Q26 -26 30 20Q34 70 10 96Z',rad(-14,6,80,'#f49a5a','#c0521e','#6a2a16'),-52,-28,86,126,2400)
  coat('M-22 92Q-32 50 -20 14Q-6 0 6 16Q12 56 2 92Z',rad(-8,40,60,'#fff0d8','#f0c8a0','#b08060'),-32,0,44,94,700)
  coat('M-46 -24Q-56 -70 -18 -82Q20 -88 26 -48Q28 -16 -6 -12Q-36 -8 -46 -24Z',rad(-14,-64,62,'#ffb070','#d8622a','#7a2a16'),-56,-88,84,78,1800,.3)
  for(let k of [-1,1]){
   begin(-14+k*16,-80,1,1,k*.25)
   path('M-8 4L-2 -26L8 2Z',lin(-8,0,8,0,'#d8622a','#7a2a16'))
   for(let j=0;j<9;j++)line(-2+rr(-2,2),-24,-2+rr(-6,6),-38+rr(-4,4),'#c05020',1.4)
   end()
  }
  oval(-46,-38,6,5,'#2a1418')
  if(happy)happyEyes(-24,-56,8);else eye(-24,-56,8)
  for(let k of [-1,1])oval(-30+k*10,8,8,6,'#c86a3a')
 }else if(kind===2){
  // Hedgehog: short spines laid back, soft brown face.
  oval(0,96,74,10,'#0a061a66')
  const back=path('M-70 90Q-84 20 -40 -22Q10 -56 54 -24Q84 4 78 90Z',rad(0,0,100,'#8a6a5a','#5a4040','#2a1e28'))
  begin();c.clip(back)
  for(let j=0;j<1400;j++){
   const a=rr(-pi,0),d=rr(10,96),x=cos(a)*d*.9,y=40+sin(a)*d*.86
   const ang=a-.5
   line(x,y,x+cos(ang)*rr(10,18),y+sin(ang)*rr(10,18),pick(['#f0dcc0c0','#3a2420d0','#8a6a54c0','#c8aa8ab0']),rr(1,2))
  }
  end()
  path('M-70 90Q-84 20 -40 -22Q10 -56 54 -24Q84 4 78 90',null,'#e8d0b060',1.5)
  coat('M-50 92Q-74 60 -66 30Q-58 4 -86 0Q-98 -2 -100 8Q-94 18 -84 22Q-58 60 -24 92Z',rad(-66,30,60,'#f0c49a','#c08a62','#6a4434'),-100,-4,78,98,1500,-.2)
  oval(-100,6,6,5,'#1a0e14')
  for(let k of [-1,1])line(-92,10,-110,6+k*6,'#fff4d860',.8)
  oval(-56,4,6,7,'#b07a5a')
  if(happy)happyEyes(-74,16,6.5);else eye(-74,16,6.5)
  for(let k=0;k<3;k++)oval(-40+k*40,94,9,5,'#b07a5a')
 }else if(kind===3){
  // Bear cub: round ears, pale muzzle, sitting.
  oval(0,98,72,11,'#0a061a66')
  coat('M-58 94Q-72 30 -44 -2Q0 -26 44 -2Q72 30 58 94Z',rad(-18,10,100,'#c08458','#8a5434','#4a2a22','#241418'),-72,-28,144,124,3200)
  coat('M-28 90Q-34 40 0 30Q34 40 28 90Z',rad(0,56,46,'#e8bc8a','#b08058','#7a4a34'),-34,28,68,64,700)
  for(let k of [-1,1])coat(`M${k*58} 96Q${k*76} 82 ${k*68} 64Q${k*50} 60 ${k*40} 94Z`,lin(0,60,0,96,'#8a5434','#4a2a22'),k>0?40:-76,60,36,38,300)
  for(let k of [-1,1]){
   oval(k*36,-86,19,18,rad(k*36,-90,22,'#c08458','#6a3a26'))
   oval(k*36,-84,10,9,'#d89a7a')
  }
  coat('M-50 -30Q-58 -94 0 -98Q58 -94 50 -30Q30 -4 0 -4Q-30 -4 -50 -30Z',rad(-14,-70,74,'#d4966a','#9a5e3a','#5a3424'),-58,-100,116,98,2200)
  oval(0,-34,22,16,rad(0,-38,24,'#f4d0a4','#c8986e'))
  oval(0,-42,8,6,'#1e1016');line(0,-36,0,-28,'#3a1e1e',1.6)
  path('M-8 -24Q0 -18 8 -24',null,'#3a1e1e',1.6)
  if(happy){happyEyes(-20,-58,7.5);happyEyes(20,-58,7.5)}else{eye(-20,-58,7.5);eye(20,-58,7.5)}
 }else if(kind===4){
  // Tanuki: dark eye mask, round ears, fluffy tail without rings.
  oval(4,98,70,10,'#0a061a66')
  coat('M30 92Q90 92 96 50Q100 10 70 4Q60 40 22 70Z',rad(70,40,70,'#a08a70','#6a5644','#2a2024'),20,2,80,92,1400,.4)
  coat('M-54 94Q-66 30 -38 0Q0 -20 38 0Q62 30 50 94Z',rad(-14,10,100,'#b89a72','#7a5e42','#3e2e26','#1e1618'),-66,-22,128,118,3000)
  coat('M-24 92Q-28 46 0 40Q28 46 24 92Z',lin(0,40,0,92,'#4a3a32','#221a1e'),-28,40,56,52,400)
  for(let k of [-1,1]){
   oval(k*34,-84,15,15,rad(k*34,-88,18,'#6a5848','#2a2024'))
   oval(k*34,-82,7,7,'#c8a888')
  }
  coat('M-50 -32Q-56 -92 0 -96Q56 -92 50 -32Q28 -6 0 -6Q-28 -6 -50 -32Z',rad(-14,-70,74,'#d8bc94','#9a7a56','#4a3a2e'),-56,-98,112,94,2100)
  for(let k of [-1,1])path(`M${k*6} -50Q${k*20} -72 ${k*40} -60Q${k*44} -44 ${k*28} -38Q${k*12} -36 ${k*6} -50Z`,'#3a2a2ad8')
  oval(0,-34,16,11,'#f4e6d0');oval(0,-40,7,5,'#1e1016')
  path('M-6 -28Q0 -24 6 -28',null,'#3a1e1e',1.4)
  if(happy){happyEyes(-22,-54,7,'#fff0d8');happyEyes(22,-54,7,'#fff0d8')}else{eye(-22,-54,7.5);eye(22,-54,7.5)}
 }else{
  // Mouse: big round ears, long tail.
  oval(0,98,46,8,'#0a061a66')
  path('M24 92Q80 100 86 70Q90 46 70 50',null,'#d89a9a',3.4)
  coat('M-36 94Q-48 40 -20 10Q10 -6 32 16Q50 50 36 94Z',rad(-6,30,70,'#e4d6d0','#a8969a','#5a4a56'),-48,-6,96,100,2000)
  coat('M-20 92Q-22 56 -2 48Q18 56 16 92Z',rad(0,70,30,'#fff8f0','#e0d0cc'),-22,46,40,46,400)
  for(let k of [-1,1]){
   oval(-6+k*30,-62,24,24,rad(-6+k*30,-66,26,'#d8c8c4','#8a7a80'),0,'#5a4a56',1)
   oval(-6+k*30,-60,15,15,rad(-6+k*30,-60,16,'#ffc4cc','#e08a9a'))
  }
  coat('M-44 -6Q-50 -50 -10 -52Q26 -50 30 -16Q30 8 -8 10Q-36 12 -44 -6Z',rad(-10,-36,50,'#ece0da','#b4a2a6','#6a5a66'),-50,-54,82,66,1500)
  coat('M-44 -14Q-70 -12 -74 -4Q-60 8 -36 4Z',lin(-74,0,-36,0,'#e8d8d4','#a8969a'),-76,-16,42,22,300)
  oval(-74,-6,5,4,'#e86a8a')
  for(let k of [-1,1])line(-66,-4,-90,-8+k*6,'#ffffffa0',.8)
  if(happy)happyEyes(-30,-22,6);else eye(-30,-22,6)
  if(!happy)eye(-4,-24,5.4);else happyEyes(-4,-24,5.4)
 }
}
function prepareVillage(){
 const restore=seed
 seed=909
 friendSheet=friendArt()
 friendBatch=new Batch(80,4.5,undefined,false,friendSheet)
 glowBatch=new Batch(260,6.5,T.AdditiveBlending,false,friendSheet)
 paneBatch=new Batch(40,3.15,T.AdditiveBlending,false,friendSheet)
 const girl=surface(740,740,1.4)
 begin(444,100);gown();princess(-.34);end()
 const art=texture(girl);art.generateMipmaps=true;art.minFilter=T.LinearMipmapLinearFilter
 villageBody=new Batch(1,3.6,undefined,true,art)
 seed=restore
}
// Cells of the foreground mesh that carry any painted pixel.
function paintedCells(a){
 const cols=48,rows=38,index=[],w=a.width,h=a.height
 const alpha=a.getContext('2d').getImageData(0,0,w,h).data
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
  const left=max(0,floor(w*i/cols)-2),right=min(w,Math.ceil(w*(i+1)/cols)+2)
  const top=max(0,floor(h*j/rows)-2),bottom=min(h,Math.ceil(h*(j+1)/rows)+2)
  scan:for(let y=top;y<bottom;y+=2)for(let x=left;x<right;x+=2)if(alpha[4*(w*y+x)+3]>2){
   const u=j*(cols+1)+i,v=u+cols+1
   index.push(u,v,u+1,v,v+1,u+1)
   break scan
  }
 }
 return new T.Uint16BufferAttribute(index,1)
}
function makeVillage(){
 if(!friendSheet)prepareVillage()
 seed=1201
 const L=villageLayout()
 shore=L.shore
 const bg=surface(W,shore,1.32);villageBack(L)
 const start=seed
 const glass=surface(W,shore,1.32);c.drawImage(bg,0,0,W,shore);villageCastle(L,true);mist()
 seed=start;c=bg.getContext('2d');villageCastle(L,false);mist()
 const fg=surface(W,1000,1.3);villageFront(L)
 L.spots=friendSpots(L)
 // Garlands of bulbs hang between neighbouring homes, each lit when both
 // ends have their light. [from home, to home, start point, end point]
 const m=L.meta
 const links=[[4,0,m[4].eaves[1],{x:L.TX-58,y:L.ground-330}],[0,1,{x:L.TX+50,y:L.ground-336},{x:L.squirrel.x-40,y:L.squirrel.y-100}],
  [1,3,{x:L.squirrel.x+50,y:L.squirrel.y-90},m[3].peak],[3,2,m[3].eaves[0],m[2].eaves[1]],[2,5,m[2].eaves[0],{x:L.TX+120,y:L.ground-50}],[5,4,{x:L.TX-90,y:L.ground-60},m[4].hook]]
 L.garlands=links.map(([a,b,p,q])=>{
  const span=Math.hypot(q.x-p.x,q.y-p.y),n=max(6,floor(span/26)),bulbs=[]
  for(let k=0;k<=n;k++){const u=k/n;bulbs.push({x:p.x+(q.x-p.x)*u,y:p.y+(q.y-p.y)*u+span*.12*4*u*(1-u)})}
  return {a,b,bulbs}
 })
 // Lanterns of the tree grow from the lower crown outwards.
 const d=p=>Math.hypot(p.x-L.TX,(p.y-L.ground+430)*1.6)
 const spots=L.crown.filter(p=>p.y>40).sort((p,q)=>d(p)-d(q))
 L.fruit=spots.slice(0,96).map((p,k)=>({...p,hue:k%8,a:rand()*tau}))
 // Each reach of the river planted in B opens a patch of moonflowers in the
 // meadow here, left to right in the same order, around the path.
 L.moon=Array.from({length:12},(_,n)=>Array.from({length:3},(_,k)=>{
  let x=W*(.02+.96*(n+.2+.3*k)/12)+rr(-10,10)
  if(abs(x-W*.51)<150)x=W*.51+(x<W*.51?-150:150)-rr(0,30)*(x<W*.51?1:-1)
  return {x,y:rr(928,982),s:rr(48,70),tile:26+(n+k)%2,a:rand()*tau}
 }))
 return {env:environment(glass),back:skyMap(bg),glass:skyMap(glass),front:texture(fg),index:paintedCells(fg),h:shore,L}
}
// ---------- play ----------
function jingle(root,delay=0){
 if(!audio)return
 const t=audio.currentTime+delay
 ;[0,4,7,12].forEach((step,k)=>{
  const f=440*2**((root+step)/12),o=audio.createOscillator(),g=audio.createGain()
  o.type='triangle';o.frequency.value=f
  g.gain.setValueAtTime(.0001,t+k*.09);g.gain.exponentialRampToValueAtTime(.05,t+k*.09+.02);g.gain.exponentialRampToValueAtTime(.0001,t+k*.09+.6)
  o.connect(g);g.connect(audio.destination);o.start(t+k*.09);o.stop(t+k*.09+.7)
 })
}
function handPoint(L){
 const P=L.princess,scale=.5,lean=-.05,cs=cos(lean),sn=sin(lean),hip=P.y+245*scale
 return {x:P.x+(193*cs+26*sn)*scale,y:hip+(193*sn-26*cs)*scale}
}
function deliver(h){
 const H=homes[h]
 if(H.lit||H.wait)return
 H.wait=true
 const d=deliveries.find(d=>villageTime-d.t>2)||deliveries[0]
 const L=views.village.L,hand=handPoint(L)
 d.t=villageTime;d.h=h;d.x=hand.x;d.y=hand.y
 lastHome=h
}
function arrive(h){
 const H=homes[h],t=villageTime
 H.wait=false;H.lit=true;H.at=t;H.joy=t
 friendMask|=1<<h;countFriends()
 jingle(FRIENDS[h].root)
 remember()
 if(friends===6&&celebrations===0)celebrate(t+1.2)
}
function launchFrom(x,y,hue,n,spread=1){
 for(let k=0;k<n;k++){
  wish((x+rr(-30,30)*spread)/W,(y+rr(-20,10))/1000,k%3===0?pick(festivalColors):hue,now+k*.11,rr(58,120),false,rr(8.5,11))
  villageReleased++
 }
 treeLights=min(96,treeLights+max(1,n>>2))
}
function celebrate(at){
 if(at-celebrateAt<10)return
 celebrateAt=at;celebrations++
 releases.fill(0)
}
function hitHome(x,y){
 const L=views.village.L
 let best=-1,dist=1e9
 for(let h=0;h<6;h++){
  const m=L.meta[h],sp=L.spots[h]
  const pts=[...m.panes,{x:sp[0],y:sp[1]-sp[2]*.35}]
  for(const p of pts){
   const d=Math.hypot(x-p.x,y-p.y)-max(p.w||0,p.h||0)*.5
   if(d<dist){dist=d;best=h}
  }
 }
 return dist<86?best:-1
}
function villageTap(x,y,down){
 const px=x*W,py=y*1000,t=villageTime
 if(!down&&Math.hypot((x-fingerX)*W,(y-fingerY)*1000)<12)return
 fingerX=x;fingerY=y;touchTime=now;villageTouch=t;villageIdle=t+9
 const h=hitHome(px,py)
 if(h>=0){
  const H=homes[h]
  if(!H.lit)deliver(h)
  else if(down||t-H.joy>.5){
   H.joy=t;H.taps++;lastHome=h
   const sp=views.village.L.spots[h]
   launchFrom(sp[0],sp[1]-sp[2]*.7,FRIENDS[h].hue,1)
   jingle(FRIENDS[h].root+(H.taps%3)*2)
   remember()
  }
  return
 }
 const L=views.village.L
 // The tree: once every friend is home, it starts the village festival.
 if(abs(px-L.TX)<150&&py>L.ground-560&&py<L.ground){
  if(friends===6)celebrate(t)
  else{const next=homes.findIndex(H=>!H.lit&&!H.wait);if(next>=0&&down)deliver(next)}
 }
 chime(x,y)
}
function villageSky(){
 // All lanterns in flight, wherever they were lit, cross the village sky.
 const t=now
 flying=0
 for(let j=0;j<wishes.length;j++){
  const s=wishes[j],age=t-s.t
  if(s.t<0||age<0)continue
  const k=age/s.j
  if(k>=1){keepStar(s);continue}
  if(age>.36)flying++
  const u=smooth(k),twirl=sin(pi*k),d=sin(s.a+age*.94)
  const x=W*(s.x+u*(s.u-s.x)*.8)+twirl*(d*70+60*sin(k*5))
  const y=s.y*1000*(1-u)+u*(30+s.v*300)-twirl*60
  const r=s.r*(1-.86*u)*(.45+.55*smooth(age*4))
  // Lanterns rise from the village itself, so they pass in front of the tree.
  magic.put(x,y,r,s.i,1-smooth((k-.92)/.08),.16*d)
  if(age<1)sparks.put(x,y,r*1.1,13,.2*(1-age))
 }
}
function villageDance(dt){
 villageTime+=dt
 const t=villageTime,view=views.village,L=view.L,dtouch=t-villageTouch
 // Teach by example: after a quiet spell a firefly carries the next light.
 if(t>villageIdle){
  villageIdle=t+9
  const order=[4,0,3,2,5,1],next=order.find(h=>!homes[h].lit&&!homes[h].wait)
  if(next!==undefined)deliver(next)
 }
 const party=t-celebrateAt
 const all=homes.reduce((n,H)=>n+(H.lit?1:0),0)
 U.lit.value=min(1,all/6*.6+(party>=0&&party<60?smooth(party/2)*.4:0)+(celebrations?.4:0))
 U.time.value=now
 U.touch.value.set(fingerX*W,fingerY*1000,pointer>=0?1:1-smooth((now-touchTime)/2))
 // Sky: kept stars, then lanterns in flight.
 for(let i=0;i<skyKept;i++){
  const s=stars[i],x=s.u*W,y=shore*(.08+.5*s.v)+16*sin(s.u*7)
  air.put(x,y,s.r*1.3,s.i,.72+.24*sin(now*1.8+s.a))
 }
 villageSky()
 skyFigures(sparks,'village',now)
 // Lights: each lit home, the princess's flame and the tree.
 const lamps=U.lamps.value
 for(let h=0;h<6;h++){
  const H=homes[h],p=L.meta[h].panes[0],on=H.lit?smooth((t-H.at)*1.5):0
  lamps[h].set(p.x,p.y+30,on*(1.5+.12*sin(now*7+h)))
 }
 const hand=handPoint(L)
 lamps[6].set(hand.x,hand.y,.9+.1*sin(now*9))
 lamps[7].set(L.TX,L.ground-300,.25+.04*treeLights+(party>=0&&party<14?1.3*smooth(party):0))
 // Homes: panes glow once lit; dark ones invite with a slow ring.
 for(let h=0;h<6;h++){
  const H=homes[h],on=H.lit?smooth((t-H.at)*1.5):0,m=L.meta[h]
  for(const p of m.panes){
   const tile=p.shape===1?13:p.shape===2?14:p.shape===3?21:12
   if(on>0)paneBatch.put(p.x,p.y,p.w*1.06,tile,on*(.86+.1*sin(now*5+h)),0,p.h*1.06)
   if(on>0)sparks.put(p.x,p.y,max(p.w,p.h)*3.4,13,.42*on)
  }
  if(!H.lit){
   const k=(now*.55+h*.17)%1,p=m.panes[0]
   sparks.put(p.x,p.y,70+k*150,25,.5*(1-k)*(H.wait?0:1))
   sparks.put(p.x,p.y,90,13,.18+.08*sin(now*2+h))
  }else{
   const hook=m.hook,swing=.12*sin(now*1.7+h)+.3*hop(t-H.joy)
   glowBatch.put(hook.x+sin(swing)*10,hook.y+26,44,22+(h%4),.9*on,swing,52)
   sparks.put(hook.x,hook.y+26,140,13,.5*on)
  }
 }
 // Garlands: a lit pair passes the light bulb by bulb (one after another).
 for(let g=0;g<L.garlands.length;g++){
  const G=L.garlands[g],A=homes[G.a],B=homes[G.b]
  if(!A.lit||!B.lit)continue
  const from=max(A.at,B.at),first=A.at>B.at
  const n=G.bulbs.length
  for(let k=0;k<n;k++){
   const q=first?k:n-1-k,b=G.bulbs[q]
   const on=smooth((t-from-.6-k*.07)*4)
   if(on<=0)continue
   const wave=party>=0&&party<12?max(0,sin((party*2.2-q*.25-g*.6)))**4:0
   glowBatch.put(b.x,b.y,22+10*wave,17+(q+g)%4,on*(.75+.25*sin(now*3+q))+wave*.4)
   sparks.put(b.x,b.y,64+40*wave,13,.26*on+.4*wave)
  }
 }
 // The lantern tree keeps one light for every few lanterns given away.
 const fruits=min(L.fruit.length,floor(treeLights))
 for(let k=0;k<fruits;k++){
  const f=L.fruit[k],sway=sin(now*1.3+f.a)*3
  const flash=party>=0&&party<14?smooth((party-1-(L.ground-f.y)*.004)*3)*(1-smooth((party-10)/3)):0
  magic.put(f.x+sway,f.y+14,34+10*flash,f.hue,.95,.1*sin(now+f.a))
  sparks.put(f.x+sway,f.y+16,70+40*flash,13,.32+.5*flash)
 }
 // Moonflowers from the river open as the village is reached.
 for(let n=0;n<12;n++){
  if(seeds[n]<0)continue
  for(const f of L.moon[n]){
   const open=smooth((t-.6-n*.12-f.a*.05)*1.4),sway=sin(now*1.1+f.a)*.08
   friendBatch.put(f.x,f.y-f.s*.2,f.s*open,f.tile,open,sway,f.s*open)
   sparks.put(f.x,f.y-f.s*.2,f.s*2.4,13,.22*open+.06*sin(now*2+f.a))
  }
 }
 // Deliveries in flight from the princess's hand.
 for(const d of deliveries){
  const a=(t-d.t)/.95
  if(a<0)continue
  if(a>=1){if(homes[d.h].wait)arrive(d.h);continue}
  const hook=L.meta[d.h].hook,u=smooth(a)
  const x=d.x+(hook.x-d.x)*u,y=d.y+(hook.y-d.y)*u-sin(pi*a)*140
  magic.put(x,y,112,FRIENDS[d.h].hue,1,.2*sin(a*9))
  sparks.put(x,y,150,13,.6)
  for(let k=1;k<8;k++){const b=max(0,a-k*.03),v=smooth(b);sparks.put(d.x+(hook.x-d.x)*v,d.y+(hook.y-d.y)*v-sin(pi*b)*140,30-3*k,11,.6-.07*k)}
 }
 // Residents.
 for(let h=0;h<6;h++){
  const H=homes[h],[fx,fy,size,face]=L.spots[h]
  if(!H.lit)continue
  const out=smooth((t-H.at-.15)*2.2),pop=1+.18*sin(pi*clamp((t-H.at-.15)*2.2))*(1-out*.0)
  const joy=t-H.joy,j=hop(joy)+(party>.8&&party<9?hop((party-.8-h*.18)%1.3)*.8:0)
  const glad=joy<1.9||(party>.8&&party<9)
  const look=(fingerX*W-fx)/W
  const S=size*out*(out<1?pop:1),breathe=1+.02*sin(now*2.2+h)
  const y=fy-S*100/256-j*size*.3
  friendBatch.put(fx,y,face*S*(1+.04*j),FRIENDS[h].tile+(glad?1:0),out,.06*sin(now*1.4+h)+.08*look*face+.1*j*face,S*breathe*(1-.05*j))
  if(joy<1.8){
   for(let k=0;k<5;k++){
    const a=joy-k*.12
    if(a<0)continue
    const hx=fx+(k-2)*18+sin(a*4+k)*14,hy=fy-size*.9-a*120
    glowBatch.put(hx,hy,22+k*3,k%2?15:16,(1-a/1.8)*.95,.3*sin(a*3+k))
   }
   sparks.put(fx,fy-size*.4,90+joy*160,25,.5*(1-joy/1.8))
  }
 }
 // Village festival: friends release their colours, the tree joins in.
 if(party>=0&&party<14){
  for(let h=0;h<6;h++){
   if(releases[h]===0&&party>1.8+h*.22){releases[h]=1;const sp=L.spots[h];launchFrom(sp[0],sp[1]-sp[2]*.6,FRIENDS[h].hue,8);jingle(FRIENDS[h].root,0)}
  }
  if(releases[0]===1&&party>3.4){releases[0]=2;launchFrom(L.TX,L.ground-420,7,20,5);remember()}
  for(let k=0;k<30;k++){
   const a=k/30*tau+party*.7,r=200+60*sin(party*2+k)
   sparks.put(L.TX+cos(a)*r*1.3,L.ground-300+sin(a)*r*.6,20,11+(k%2),.5*sin(pi*clamp(party/12)))
  }
 }
 // The princess sits on the path and passes her flame to each door.
 const P=L.princess,scale=.5
 const focus=lastHome>=0?L.spots[lastHome]:[fingerX*W,fingerY*1000]
 const look=pointer>=0||dtouch<2?1:.5
 const lean=-.05-.03*sin(now*1.2)+.04*clamp((P.y-focus[1])/400)*look,cs=cos(lean),sn=sin(lean)
 const hip=P.y+245*scale,blink=clamp((abs((now+1.1)%4.6-2.3)-.042)*14)
 villageBody.put(P.x+(-74*cs-25*sn)*scale,hip+(-74*sn+25*cs)*scale,740*scale,0,1,lean)
 const ex=P.x+(68*cs+187*sn)*scale,ey=hip+(68*sn-187*cs)*scale,r=128*scale
 const gx=clamp((focus[0]-ex)/700+.5)-.5,gy=clamp((focus[1]-ey)/700+.5)-.5
 actors.put(ex,ey,r,16,blink,lean-.34,r*blink)
 actors.put(ex+(1+gx*5)*scale,ey+(gy*6)*scale,r,17,blink,lean-.34,r*blink)
 actors.put(ex,ey,r,18,blink,lean-.34,r*blink)
 actors.put(ex,ey,r,19,1-blink,lean-.34)
 magic.put(hand.x,hand.y-18,52+3*sin(now*8),10,.95,.12*sin(now*4))
 sparks.put(hand.x,hand.y-14,170,13,.42+.08*sin(now*8))
 // Fireflies, the finger trail and the docked swan boat.
 for(let j=0;j<60;j++){
  const s=fireflies[j]
  sparks.put(W*s.u+cos(now*.45+s.a)*14,560+s.v*400+sin(now*.51+s.a)*13,s.r*.8,11,.25+.35*sin(now*1.5+s.a))
 }
 if(dtouch<.84||pointer>=0){
  const a=pointer>=0?1:clamp(1-dtouch/.84)
  sparks.put(fingerX*W,fingerY*1000,100+min(.84,dtouch)*67,22,a*.58,now*.87)
  sparks.put(fingerX*W,fingerY*1000,200,13,a*.4)
 }
 shell.place(dockedArt,L.boat.x,L.boat.y+sin(now*2)*2,-150,105)
 water.put(L.boat.x+2,L.boat.y+62,46,0,.6,0,90)
 sparks.put(L.boat.x,L.boat.y+20,100,13,.3+.15*sin(now*3))
 for(const [x,y] of L.posts)sparks.put(x,y,120,13,.45+.08*sin(now*7+x))
 friendBatch.flush();glowBatch.flush();paneBatch.flush();villageBody.flush()
}

// ---------- friends at the pier (scene A) ----------
// Invited residents come to the pier and join the next festival with a
// lantern of their own colour. [x, y of feet, size, facing]
const pierJoy=new Float32Array(6).fill(-9)
function pierSpots(){
 const X=W*.34
 // Hedgehog and tanuki sit on the flowery bank by the lantern post, the bear
 // in the reeds of the right corner; both banks hold at every aspect ratio.
 return [[X+416,748,150,-1],[X-313,886,124,-1],[X+522,980,176,1],[W-96,996,256,1],[X+646,988,222,1],[X+452,984,94,1]]
}
// Each visitor's own lantern floats just above its head, ready to go.
function pierLamp(h){const [x,y,size,face]=pierSpots()[h];return [x+face*size*.12,y-size*1.02-14]}
function pierFriends(){
 if(!friendSheet||!friends)return
 const t=now,spots=pierSpots(),since=t-launch,party=launch>=0&&since>-.5&&since<7
 for(let h=0;h<6;h++){
  if(!(friendMask>>h&1))continue
  const [x,y,size,face]=spots[h],joy=t-pierJoy[h]
  const j=hop(joy)+(party?hop((since+3-h*.17)%1.25)*.6:0)
  const glad=joy<1.9||party
  const look=(fingerX*W-x)/W
  const S=size*(1+.02*sin(t*2.2+h))
  friendBatch.put(x,y-size*100/256-j*size*.3,face*size*(1+.04*j),FRIENDS[h].tile+(glad?1:0),1,.06*sin(t*1.4+h)+.08*look*face+.1*j*face,S*(1-.05*j))
  const [lx,ly]=pierLamp(h),bob=4*sin(t*2+h)-j*size*.3
  if(!party||since<2.2+h*.2||since>6.5){
   magic.put(lx,ly+bob,104+size*.12,FRIENDS[h].hue,1,.12*sin(t*1.7+h))
   sparks.put(lx,ly+bob,150,13,.3+.08*sin(t*5+h))
  }
  if(joy<1.8)for(let k=0;k<4;k++){
   const a=joy-k*.13
   if(a>0)glowBatch.put(x+(k-1.5)*16+sin(a*4+k)*12,y-size*.95-a*110,20+k*3,k%2?15:16,(1-a/1.8)*.9,.3*sin(a*3+k))
  }
 }
 friendBatch.flush();glowBatch.flush()
}
// A touch near a visitor: it hops and lets its lantern go, as often as wished.
function pierTap(x,y){
 if(!friendSheet||!friends)return
 const spots=pierSpots()
 for(let h=0;h<6;h++){
  if(!(friendMask>>h&1))continue
  const [fx,fy,size]=spots[h]
  if(Math.hypot(x*W-fx,y*1000-(fy-size*.4))>size*.62||now-pierJoy[h]<.45)continue
  pierJoy[h]=now
  const [lx,ly]=pierLamp(h)
  wish(lx/W,ly/1000,FRIENDS[h].hue,now,rr(70,100))
  jingle(FRIENDS[h].root)
 }
}
// The festival grows by a dozen lanterns for every friend.
function friendBurst(){
 for(let h=0;h<6;h++){
  if(!(friendMask>>h&1))continue
  const [lx,ly]=near?pierLamp(h):[0,0]
  for(let k=0;k<12;k++){
   const u=near?(lx+rr(-40,40))/W:rr(.04,.96),v=near?(ly+rr(-30,20))/1000:rr(.72,.96)
   wish(clamp(u),clamp(v),FRIENDS[h].hue,now+2.2+h*.2+k*.09,rr(36,84)*(near?1:.8),true)
  }
 }
}
