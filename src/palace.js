let shining=false
const stone=['#363554','#67668a','#aca1ad','#f9cfaa','#b79087','#735675','#433750']
const gold=['#673d43','#d59553','#fff0ad','#b36f44','#51283d']
function band(x,y,w,h,p=stone){
 rect(x,y,w,h,lin(x,0,x+w,0,...p));rect(x,y,w,h*.17,'#ffe2c375');rect(x,y+h,w,h*.4,'#1b133854')
}
function arch(w,h,f,l,b){
 path(`M${-w/2} 0V${-h*.612}Q${-w/2} ${-h*.854} 0 ${-h}Q${w/2} ${-h*.854} ${w/2} ${-h*.612}V0Z`,f,l,b)
}
function slit(x,y,h){
 begin(x,y)
 arch(h*.52,h*1.22,'#57364a','#f9ccaaba',h*.073)
 arch(h*.28,h,lin(0,-h,0,0,'#ff935f','#fff4c5'))
 glow(0,-.35*h,h*1.47,shining?'#ff751f52':'#ff762730')
 if(shining){
  light(0,-h*.45,h*.107,.93)
  line(0,-h*.95,0,0,'#9e512d',max(.65,h*.033))
  line(-h*.16,-h*.54,h*.16,-h*.54,'#ab5739',max(.5,h*.03))
 }
 end()
}
function roof(r,h){
 const p=lin(-r,0,r,0,'#472941','#233976','#5684bb','#263572','#0d153d','#10122f','#b76459')
 path(`M${-r} 0 Q${-r*.36} ${-h*.27} 0 ${-h} Q${r*.32} ${-h*.28} ${r} 0Z`,p,'#dd9665',1)
 begin();c.clip(path(`M${-r} 0 Q${-r*.36} ${-h*.27} 0 ${-h} Q${r*.32} ${-h*.28} ${r} 0Z`))
 for(let y=2;y<h;y+=4)path(`M${-r} ${-y}q${r} 4 ${2*r} 0`,null,'#bfa2b443',.6)
 end()
 for(let i=-3;i<=3;i++){
  path(`M${r*i/3} 0Q${r*i/10} ${-h*.28} 0 ${-h}`,null,i===-2?'#b2daff':'#edb59b77',.9)
 }
 band(-r,0,r*2,3,gold)
 line(0,-h+8,0,-h-23,'#d28850',1.6);oval(0,-h,2.4,5,'#edb069')
 sparkle(0,-h-20,4)
}
function tower(x,y,r,h,cap,flag=false){
 begin(x,y)
 band(-r*.76,-h,1.52*r,h)
 masonry(-r*.76,-h,1.52*r,h)
 for(let j=0;j<75;j++)rect(rr(-.75,.58)*r,-rand()*h,r*.14,h*.015,pick(['#ffeac42d','#582e3a2d']))
 for(let j=0;j<2;j++)band(-r*.8,-h*.48-j*5,r*1.6,3)
 for(let j=0;j<3;j++)slit((j-1)*r*.46,-h*.58,r*.59)
 begin(0,-h)
 band(-r*.91,-5,r*1.82,11);band(-r,-12,r*2,8,gold)
 for(let j=-4;j<=4;j++)band(j*r*.21-r*.056,-7,r*.112,15)
 band(-r*.92,-r-11,r*1.84,r)
 for(let j=-2;j<=2;j++)slit(j*.35*r,-14,r*.61)
 band(-r,-r-13,2*r,5,gold)
 begin(0,-r-14);roof(r*1.14,cap)
 if(flag)path(`M0 ${-cap-18}q-13 -8 -24 -2t-28 -2q14 17 28 13T0 ${-cap-6}`,'#e85172','#ffb678',1)
 end();end()
 if(shining){
  glow(-r*.36,-h*.48,r*1.32,'#ff8a2672',2.2)
  glow(-r*.39,-h-11,r*1.07,'#ff962d58',1.46)
  glow(r*.47,-h*.29,r*.69,'#f97a2663',2.65)
  light(-r*.62,-h*.48,r*.081)
 }
 end()
}
function windowFrame(x,y,s,glass){
 begin(x,y,s,s*1.16)
 if(!glass){
  for(let i=4;i>=0;i--){
   let d=i*7
   arch(100+d*2,169+d*1.51,lin(-70,0,70,0,...(i%2?gold:stone)),i%2?'#331f3e':'#fbcdad',2)
  }
  // Fluted voussoirs along the pointed arch.
  for(let k of [-1,1]){
   begin(0,0,k,1)
   for(let j=0;j<9;j++){
    let t=j/9,u=1-t
    const x=74*(1-t*t),y=-121-91*t+8*t*t
    line(x,y,x-20*u,y+27*t,'#42233e99',1.2)
    oval(x-7*u,y+11*t,2,2,'#ffe2a6')
   }
   for(let j=0;j<3;j++)band(53+j*7,-117,5,116,j===1?gold:stone)
   band(50,-122,25,8);band(50,-19,26,15)
   if(shining){glow(57,-56,31,k>0?'#7fbbff66':'#ff805d89',2.8);light(66,-21,3.4)}
   end()
  }
  arch(98,168,lin(0,-168,0,0,'#161e50','#2366a6','#7e4577','#fb9864'),'#321738',5)
  for(let k of [-1,1]){
   tower(k*77,0,13,162,54)
   glow(k*68,-9,40,'#ff7e3273',1.7)
  }
 }else{
  glow(0,-81,124,'#ff897a49',1.2)
  glow(0,-115,87,'#58abff30',1.2)
  glow(0,-24,112,'#ff983b52',.54)
 }
 begin()
 c.clip(path('M-49 0V-102Q-49 -143 0 -168Q49 -143 49 -102V0Z'))
 if(glass){
  rect(-50,-170,100,170,lin(-49,-103,49,-62,'#7c28ff','#fa2174','#ff9b22','#fff484','#27ffc1','#00a5fc','#7749ff','#ed3381'))
  for(let i=0;i<260;i++){
   let x=rr(-54,54),y=rr(-172,0)
   path(`M${x} ${y}l7 -9 6 8 -7 11Z`,pick(['#fff7ac66','#fffafb52','#edffb04f','#ff376573','#3b38ff55']),'#62277888',.7)
  }
 }
 c.globalAlpha=glass?.85:.75
 for(let i=-3;i<=3;i++){
  let u=i*15
  path(`M${u} 0v-61q0 -15 15 -29q15 14 15 29V0`,null,'#331f4c',2.5)
  path(`M${u} 0l15 -34l-15 -22l-15 22Z`,null,'#432253',1.3)
 }
 begin(0,-111)
 for(let j=0;j<12;j++){
  c.rotate(pi/6)
  path('M0 0Q-17 -27 0 -48Q17 -27 0 0',glass?['#ffe66bc4','#32fce9bb','#6380ffc4','#fa3367bd','#ff9144df','#e858ffc7'][j%6]:'#3b488c88','#382042',2)
 }
 oval(0,0,39,39,null,0,'#401d49',2);oval(0,0,10,10,'#ffca62',0,'#731d4d',2)
 end();end()
 if(glass){glow(0,-103,61,'#fff89c0d');glow(0,-47,41,'#ffccb414');sparkle(0,-111,15)}
 end()
}
function palace(glass){
 begin(castleX,shore-(near?92:101),near?.65:.87)
 if(!glass){
  tower(-187,-41,17,103,64)
  tower(-138,-65,21,128,86);tower(-83,-120,27,147,96)
  tower(103,-82,21,162,72);tower(-30,-124,45,180,121,true)
  band(-110,-198,206,160);begin(-35,-195,1,.9);roof(86,86);end()
  tower(-69,-187,15,107,47);tower(8,-188,16,124,62)
  tower(49,-138,23,121,93)
  for(let i=0;i<6;i++)slit(-99+i*32,-146,29)
  for(let i=-2;i<=2;i++){
   let w=105,h=[87,132,155,117,78][i+2],x=i*w-w*.5
   rect(x,-h,w,h,lin(x,0,x+w,0,'#674c5e','#c49687','#fad3b4','#9b7378','#70475a'))
   masonry(x,-h,w,h)
   for(let j=0;j<140;j++)rect(x+rand()*(w-10),-rand()*h,rr(3,10),rr(1,4),pick(['#ffebc538','#573a5524']))
   for(let j=0;j<10;j++)band(x+j*10,-h-10,6,12)
   band(x,-h,w,5,gold);band(x,-h+6,w,8);band(x,-12,w,12)
   for(let j=0;j<3;j++)light(x+12+j*32,-h-5,1.9)
   for(let j=0;j<3;j++)slit(x+16+j*34,-19,h*.5)
   if(shining)glow(x+38,-17,60,'#ff902449',1.8)
   for(let k of [5,99]){band(x+k-6,-h,12,h);glow(x+k,-11,49,'#ff751981',1.86);light(x+k,-8,3)}
  }
  for(let k of [-1,1]){
   begin(27,-4,k,1)
   for(let j=0;j<2;j++){
    begin(61+j*52,-34+j*10,.82,.82)
    path('M0 -149Q52 -88 95 -84L95 -63Q46 -86 29 -23H22Q39 -89 0 -106Z',lin(3,-88,78,-131,...stone),'#efc691',1.6)
    path('M0 -143Q52 -82 95 -78',null,'#573147',2)
    end()
   }
   end()
  }
  tower(-249,0,23,111,56);tower(-160,0,27,179,77)
  tower(246,0,16,94,57);tower(156,0,19,131,96)
  rect(-46,-164,169,165,lin(-46,0,123,0,...stone))
 }
 windowFrame(-106,-9,.44,glass);windowFrame(197,-9,.36,glass)
 windowFrame(38,-5,1,glass)
 if(!glass){
  for(let i=0;i<36;i++){let x=rr(-261,261);if(abs(x-38)>56)foliage(x,-6,rr(4,20),rand()<.34)}
  band(-282,-2,554,10);band(-273,8,542,52,['#271a33','#6e505e','#604255','#292239'])
  for(let i=0;i<25;i++){
   let x=-266+i*22
   band(x,4,6,54,['#25182f','#af7562','#3e263d']);light(x+2,0,rr(1,2.4))
   if(i%2)slit(x+13,48,24)
   if(shining&&i%3)glow(x,16,26,'#ff8c2b59',1.48)
  }
 }
 end()
}
function terraces(){
 begin(castleX,shore,near?.77:.98)
 for(let side of [-1,1]){
  begin(0,0,side,1)
  // Offset ledges with a descending line of lamps.
  for(let j=0;j<4;j++){
   const x=176+j*46,y=-87+j*19+(side>0?4:-8)
   begin(x,y)
   const edge=path('M-46 2L-19 -7L26 -6L61 6L74 91L-53 87Z',lin(0,0,0,91,'#604047','#282031','#0c1424'))
   begin();c.clip(edge)
   c.globalCompositeOperation='multiply';c.drawImage(cliffMap,12+j*102,0,97,155,-55,-8,134,108);end()
   for(let k=0;k<24;k++){
    let u=rr(-44,52)
    line(u,0,u+rr(-11,7),rr(9,51),pick(['#ffc39a23','#0c0a1f9b']),rr(.6,4))
   }
   if(j%2===0)pine(38,3,rr(60,118),'#0f1b2e','#8f5239')
   for(let k=0;k<8;k++)foliage(rr(-47,37),rr(-3,18),rr(4,17),shining&&k%3===0)
   for(let k=0;k<3;k++){
    const u=-19+k*19
    rect(u,-14,2,19,'#452238')
    light(u,-14,rr(1.2,2.5),shining?.93:.48)
   }
   glow(-5,-4,68,shining?'#ff763638':'#86496a18',.7)
   end()
  }
  end()
 }
 end()
}
function landscape(){
 heaven()
 for(let i=0;i<500;i++){
  let x=rand()*W,d=abs(x/W-(near?.71:.315)),h=rr(8,32)+min(.55,d)*rr(10,256)
  pine(x,shore,h,pick(['#101b36','#121b33','#1b2541']),'#8e574d')
 }
 glow(W*.5,shore,W*.76,'#956ba441',.098)
 for(let i=0;i<550;i++){
  let x=rand()*W,y=shore-rand()**2*67
  if(i%4===0)foliage(x,shore-rr(1,15),rr(3,18),rand()<.35)
  if(i%2===0)light(x,y,rr(.35,1.9),rr(.38,1))
 }
 lakeside()
}
function waterfront(){
 glow(castleX,shore-152,350,shining?'#ff863a50':'#ffa36428')
 palace(false)
 // Trailing plants catch the light along the terrace.
 begin(castleX,shore-(near?92:101),near?.65:.87)
 for(let j=0;j<58;j++){
  const x=rr(-262,256),h=rr(10,65)
  for(let k=0;k<h;k+=2){
   const u=x+sin(k*.18)*4+rr(-4,4)
   oval(u,k-6,rr(2,6),rr(1,3),pick(['#0b1629','#293038','#363239','#4d5139','#996336']),rr(-1,1))
  }
  if(shining&&j%5===0)glow(x,-9,56,'#ff8a3926')
 }
 end()
 if(shining){const restore=seed;palace(true);seed=restore}
 terraces()
 for(let i=0;i<285;i++){
  let x=rr(-365,365),k=(1-(x/399)**2)*(near?.82:1)
  let r=rr(5,30)*k,y=shore-rand()*k*51
  foliage(x+castleX,y,r,rand()<(shining?.46:.22))
  if(i%6===1)light(x+castleX,y-7,rr(1,2.4))
 }
 if(!near){
  for(let x=castleX-60;x<W+100;x+=65){
   let h=25+(x-castleX)*.064
   begin(x,shore);rect(-33,-h,67,h+2,'#8f6659')
   masonry(-33,-h,67,h)
   for(let j=-2;j<3;j++)band(j*13-1,-h-11,2,12,gold)
   band(-33,-h-12,67,2,gold)
   arch(46,h-6,lin(0,-h,0,0,'#140e23','#2e1a22','#8c4226'),'#dc9966',2)
   light(0,-6,3)
   for(let k of [-1,1])band(k*27-3,-h+3,6,h,gold)
   band(-34,-h,68,4,gold);band(-3,-h-13,6,13)
   light(0,-h-16,2.9)
   if(x>castleX+100){
    for(let j=0;j<6;j++)foliage(rr(10,34),-h+rr(-17,6),rr(2,9),j%2)
    glow(4,-h,46,'#ff7f303e')
   }
   end()
  }
 }
 if(!near)gazebo()
 mist()
 for(let i=0;i<44;i++){
  let x=rand()*W
  glow(x,shore-rr(1,25),rr(42,123),i%3?'#a3a4e019':'#ffbf9232',rr(.09,.34))
 }
 glow(W*.5,shore,W*.74,'#ff9d742e',.025)
 grain(W,shore,19000)
}
function lakeside(){
 // Low houses nestled between trees, lit on one elevation.
 for(let j=0;j<44;j++){
  const x=rand()*W
  if(abs(x-castleX)<229)continue
  const y=shore-rr(6,30),s=rr(.27,.93)
  foliage(x,y+9,s*23)
  begin(x,y,s)
  rect(-12,-14,24,14,lin(-12,0,11,0,'#241733','#ab5443','#452333'))
  path('M-17 -13L-7 -25H9L16 -13Z','#12152b','#725462')
  for(let k=-1;k<=1;k++)light(k*7,-6,1.02)
  end()
 }
}
function gazebo(){
 begin(castleX-48,shore-24)
 for(let i=-2;i<=2;i++){
  let x=i*16
  band(x-1.7,-38,3.4,39,gold)
  if(i<2)path(`M${x} -16q8 -32 16 0`,null,'#bc8558',1.5)
 }
 path('M-45 -36Q-27 -38 -18 -55Q-9 -67 0 -68Q12 -67 22 -51Q29 -39 45 -36Z',lin(-34,-50,39,-50,'#281538','#525478','#1a264e','#0c1227','#a06b46'),'#d18c51')
 for(let i=-2;i<=2;i++)path(`M0 -68Q${i*9} -64 ${i*19} -37`,null,'#edbc7980',1.3)
 band(-42,-38,84,4,gold)
 line(0,-67,0,-81,'#c48441',2);sparkle(0,-80,4)
 light(0,-16,4);end()
}
function boat(x,y,s){
 begin(x,y,s,s,-.055)
 oval(0,3,93,9,'#0e0a21b8')
 for(let j=0;j<55;j++){
  let u=rr(-71,71),v=rr(3,27)
  line(u,v,u+rr(4,34),v,rand()<.32?'#f799493b':'#160f2370',rr(.7,2))
 }
 path('M-90 -29Q-20 -20 88 -32Q80 -11 56 -1Q0 8 -61 0Q-80 -6 -90 -29',lin(0,-29,0,3,'#9f4f33','#522a29','#120d1d','#281721'),'#c68659',1)
 path('M-86 -28Q-20 -21 86 -31Q15 -3 -86 -28','#140d1e','#cd8152',1.6)
 for(let j=0;j<3;j++)path(`M-80 ${-21+j*5}Q0 ${4+j*5} 79 ${-23+j*4}`,null,'#ffbf7049',1.1)
 line(-35,-36,63,-12,'#e9a66c',2)
 rect(-62,-40,8,14,'#6e3b2d');light(-58,-35,4)
 end()
}
function rushes(x,y,s){
 begin(x,y,s)
 for(let j=0;j<48;j++){
  let u=rr(-62,62),v=rr(-16,25),h=rr(35,188),b=rr(-42,48)
  path(`M${u} ${v}q${b*.3} ${-h*.89} ${b} ${-h}q${-b*.48} ${h*.25} ${4-b} ${h}`,pick(['#19343c','#121729','#16252a','#4c4434']),'#ffd58236',.6)
  if(j%8===0)oval(u+b,v-h,3.3,16,lin(u+b-3,0,u+b+3,0,'#ed9953','#512e23','#251524'),b/h)
 }
 end()
}
