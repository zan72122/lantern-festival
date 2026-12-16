// The two views share the same boat coordinates and the same garden.
function fir(x,y,h,depth){
 begin(x,y,h/200)
 const bark=path('M-6 0L-1 -184L1 -184L6 0Z',lin(-5,0,5,0,'#4a3033','#794037','#231c2e','#181528'))
 begin();c.clip(bark);c.globalCompositeOperation='multiply';c.drawImage(relief[2],-26,-195,56,210);end()
 for(let j=0;j<56;j++){
  const k=j/56,b=-201+172*k,l=(j%2?1:-1)*(4+42*k)*rr(.48,1.15)
  const shade=depth?pick(['#09162a','#0d1e35','#101e31','#112b3e']):pick(['#152840','#162342','#192f50'])
  line(0,b,l,b+abs(l)*.45,shade,3)
  for(let i=0;i<14;i++){
   const f=i/14,X=l*f,Y=b+abs(l)*f*.45
   line(X,Y-2,X+l*rr(.04,.36),Y+rr(3,15)*(1-.58*f),shade,rr(2,5))
   if(rand()<.38)line(X,Y,X+l*.14,Y-rr(2,6),k>.68&&rand()<.29?'#bc744968':'#46618079',1.2)
  }
 }
 end()
}
function willow(){
 begin(W,0)
 path('M0 0Q-186 -30 -294 104Q-139 0 -86 58Q-25 120 0 391','#110e21','#684239',5)
 for(let j=0;j<138;j++){
  let x=rr(-335,10),y=15+.001*x*x+rr(-72,-16),h=rr(80,359)
  if(x< -230)h*=.52
  for(let i=0;i<h;i+=6){
   let X=x-46*sin(i*.009)+3*sin(i*.044+j),Y=y+i
   line(X,Y,X-.4,Y+7,'#533d34a9',1)
   const side=rand()<.5?1:-1
   oval(X+side*3,Y,rr(1,3),rr(6,16),pick(['#0a1a2c','#283647','#4d5951','#172838','#0f182b','#223e46']),side*rr(-.64,.17))
   if(rand()<.085)line(X,Y,X+side*3,Y+8,Y>210?'#ffbf66b0':'#83a2c57a',1)
  }
 }
 end()
}
function forest(close){
 heaven(W*(close?.693:.757),close?74:115)
 // The same palace seen up the valley, partly screened by conifers.
 const scale=close?.315:.69
 castleX=W*(close?.69:.234);shining=true
 const baseY=shore-(close?66:142)
 begin(castleX,baseY,scale)
 const rocks=path('M-461 256L-369 -15L-210 -62L153 -73L289 -42L441 238Z',lin(0,-58,0,246,'#332035','#20203e','#111930'))
 begin();c.clip(rocks);c.globalCompositeOperation='multiply';c.drawImage(cliffMap,-451,-85,901,357);end()
 for(let j=0;j<260;j++){
  const u=rr(-325,325),v=rr(10,212)
  if(j%7===0)pine(u,v,rr(35,119),'#121931','#9f5b48')
  foliage(u,v,rr(5,26),j%10===0)
  if(j%9===0)light(u,v,rr(1.2,3.1))
 }
 end()
 begin(castleX,baseY,scale)
 begin(-castleX,-shore)
 palace(false);palace(true);terraces()
 end()
 for(let j=0;j<185;j++){
  const x=rr(-350,350),y=rr(-4,104)+abs(x)*.18
  if(j%5===0)pine(x,y+40,rr(40,119),'#111831','#7c5349')
  foliage(x,y,rr(6,26),j%5===0)
  if(j%6===0)light(x,y,rr(1,3))
 }
 for(let i=0;i<12;i++){
  begin(-182+i*31,93+sin(i*.27)*-16)
  path('M-18 27V-13H17V27H13V16Q13 -10 0 -10Q-13 -10 -13 16V27Z',lin(-17,0,16,0,'#281e31','#87514a','#412637'))
  line(-18,-13,17,-13,'#e2a077',1.8);light(-13,-16,1.8)
  end()
 }
 end()
 glow(castleX,shore-(close?100:181),close?171:280,'#ff87562b')
 for(let j=0;j<2;j++){
  for(let x=-15;x<W+40;x+=rr(9,26)){
   const u=x/W,g=min(1,abs(u-(close?.425:.545))*2.5)
   let h=(43+g*(close?157:196))*rr(.68,1.35)*(j?.78:1)
   if(abs(x-castleX)<(close?103:169))h*=.48
   fir(x,shore-rr(0,21),h,j)
  }
  glow(W*.5,shore-36,W*.72,j?'#766b9638':'#6788c255',.15)
 }
 for(let i=0;i<156;i++)foliage(rand()*W,shore-rr(1,15),rr(4,22),rand()<.14)
 for(let i=0;i<400;i++)light(rand()*W,shore-2-rand()**2*54,rr(.36,1.48),rr(.28,.93))
 mist()
 glow(W*.49,shore-5,W*.65,'#a6b9fa4f',.044)
 grain(W,shore,14000)
}
function makeLake(close){
 near=!close;shore=close?446:564;seed=close?725:971
 const bg=surface(W,shore,1.31);forest(close)
 const lamps=[]
 for(let x=12;x<W;x+=rr(114,187)){
  const y=shore-rr(15,56)
  for(let i=0;i<8;i++){
   const X=x+rr(-52,52),Y=y+sin((X-x)*.045)*11+rr(-4,5)
   lamps.push({x:X,y:Y,r:rr(.82,2.35)})
   if(i%4===0)light(X,Y,1.62)
  }
 }
 const glass=surface(W,shore,1.31);c.drawImage(bg,0,0,W,shore)
 for(const s of lamps){
  glow(s.x,s.y,s.r*28,'#ff732a19',1.5)
  light(s.x,s.y,s.r,.86)
  if(s.r>2.1)sparkle(s.x,s.y,7)
 }
 mist()
 const fg=surface(W,1000,1.25)
 if(close){
  willow()
  begin(W,0)
  for(let j=0;j<59;j++){
   const x=rr(-147,8),y=rr(416,604)+abs(x)*.55,r=rr(8,32)
   oval(x,y,r,r*.66,rad(x-.41*r,y-.6*r,1.34*r,'#92807d','#393047','#151b30','#090f20'),rr(-.42,.27))
   if(j%3===0)light(x,y-10,rr(1,3))
  }
  for(let j=0;j<10;j++)garden(-31-j*8,435+18*j,.69,19)
  for(let i=0;i<6;i++){
   const x=rr(-130,-45)
   path(`M${x} 515q-9 -91 12 -139`,null,'#d8874e',1.2)
   for(let k=0;k<24;k++)oval(x+rr(-9,7),rr(396,508),rr(4,9),3,pick(['#ca8a49','#4b473a','#293543','#987541']),rr(-1,1))
  }
  glow(-84,415,152,'#ff82244d')
  for(let j=0;j<137;j++){
   let x=rr(-209,0),y=rr(164,339)
   oval(x,y,1.3,rr(3,9),y>265?'#fec57976':'#d69a5866',rr(-.65,.5))
   if(j%13===0)light(x,y,1.24)
  }
  for(let j=0;j<34;j++)foliage(rr(-121,6),rr(456,554),rr(12,42),j%3===0)
  end()
  lanternPole(W-104,338,.92)
  glow(W-104,322,128,'#ff993857')
 }else{
  branch(-152,42,142,-.19,4)
  begin(W,0,-1,1);branch(-112,16,114,.1,4);end()
 }
 for(let j=0;j<24;j++){
  const x=W-j*(close?7:6),y=(close?494:671)+j*(close?23:16)
  if(j%4===0)rushes(x+58,y+48,.86)
  garden(x+31,y,.74+j*.035,27)
 }
 if(!close)for(let j=0;j<19;j++)garden(23*j-56,824+j*13,1.42,31)
 return {back:skyMap(bg),glass:skyMap(glass),front:texture(fg),env:environment(glass),lamps,h:shore}
}
const pearl=['#575785','#b4b0d9','#fff4dd','#ffca99','#8e5870']
function swan(){
 // The curled neck has cool reflected sky on its back and gold under the chin.
 const neck=path('M822 425 C791 305 647 269 640 169 C634 114 660 88 687 116 Q706 141 748 131 Q766 101 739 72 C700 28 614 45 594 123 C558 247 682 329 660 405Z',lin(587,201,717,151,...pearl),'#ffe8c4',2)
 begin();c.clip(neck)
 rect(566,28,280,420,rad(794,291,183,'#fff6de','#ffe0c7bb','#89748b00'))
 rect(562,28,226,159,rad(688,63,98,'#fff9ef','#f5e6d3','#dbadc1ab','#8481a400'))
 grain(850,430,16900)
 for(let j=0;j<240;j++){
  const x=rr(580,820),y=rr(135,408)
  path(`M${x} ${y}q3 14 17 20q-4 -11 -17 -20`,null,'#fff3de42',.89)
 }
 end()
 path('M748 131Q774 156 799 152Q803 149 773 130L754 103Z',lin(764,126,752,146,'#7e3027','#ff9a38','#ae3525','#411432'),'#502039',1.7)
 path('M723 86Q748 79 760 106Q767 111 757 115Q757 122 748 133L741 130Q750 105 723 86','#21142b')
 oval(730,97,7.7,8,'#201726',0,'#de994f',2);oval(733,94,2.5,2.5,'white')
 path('M754 129Q772 145 797 151',null,'#592231',1.4)
 path('M619 79Q652 30 724 69Q686 14 679 44Q629 2 641 40Q590 17 619 79Z',null,'#d19754',3)
 jewel(665,44,11);sparkle(667,36,9)
}
function globe(x,y,r,col){
 begin(x,y,r/40)
 band(-12,-45,24,10,gold)
 oval(0,0,40,39,rad(-6,13,48,'#fff9ae',col,col,'#421834'),0,'#ffc779',1.5)
 for(let i=-3;i<=3;i++){
  path(`M0 -38Q${i*26} 0 0 38`,null,'#803539aa',1.36)
  path(`M-38 ${i*9}Q0 ${i*10+9} 38 ${i*9}`,null,'#ffe9c97d',1.05)
 }
 for(let i=0;i<22;i++){let a=rand()*tau,s=rand()*34;sparkle(s*cos(a),s*sin(a),rr(1,5))}
 band(-10,36,20,5,gold)
 glow(0,5,85,col+'4c');light(0,12,3)
 end()
}
function hull(front,small){
 if(!front){
  swan()
  const shell=path('M53 462C182 284 820 277 899 460L826 592L170 600Z',lin(0,302,0,561,'#bebee4','#ffedcc','#965968','#3e1c2e','#2d1937'),'#ffc578',6)
  begin();c.clip(shell);masonry(50,320,870,205,true);end()
  path('M54 459C170 283 820 277 899 460',null,'#fff2cc',8)
  for(let j=0;j<12;j++)garden(95+j*69,449+sin(j*.28)*-44,.56,23)
  if(!small){begin();c.clip(new Path2D('M55 252H823V589H120L50 458Z'));begin(408,93,1/1.04);gown();end();end()}
  return
 }
 const rim='M49 408C119 592 789 673 902 432'
 const p=path(rim+'Q883 616 729 653Q362 737 146 594Q81 560 49 408',lin(0,473,0,681,'#696392','#fbdeb6','#a88696','#51446b','#221b39'),'#ecb475',3)
 begin();c.clip(p);masonry(45,431,879,246,true);end()
 for(let j=0;j<4;j++){begin(0,j*5);path(rim,null,['#fff9d2','#b26a39','#ffe397','#634049'][j],5);end()}
 for(let j=0;j<7;j++){
  begin(559-j*57,634-j*4,1-j*.048,1-j*.014,-.04*j)
  path('M0 0Q118 -28 173 -96Q136 -1 0 0',lin(96,-91,125,-4,...pearl),'#ffe2a0',2)
  path('M29 -6Q108 -20 163 -83',null,'#b6845b',1.7)
  end()
 }
 for(let j=0;j<14;j++){
  const x=102+j*54,y=506+sin(j*.235)*67
  garden(x,y,.48,17)
 }
 const colors=['#ec334d','#ef7721','#813ced','#219def','#ff6720','#9135f5','#13d8cd']
 for(let j=0;j<(small?7:4);j++){
  const x=164+j*91,y=445+sin(j*.49)*68
  globe(x,y,small?56:39+(j%2)*6,colors[j])
 }
}
function boatArt(front,small,empty=false){
 const a=surface(1000,700,small?.81:1.42)
 hull(front,small)
 if(small&&!empty){
  begin();c.clip(new Path2D("M95 0H840V554H95Z"));begin(415,103,.94);gown();princess();begin(75,76,.5,.5,.36);eyes(16);eyes(17);eyes(18);end();end();end()
  begin(632,472,1.35);pet(false,true);pet(false);end()
 }
 if(small)hull(true,true)
 const t=texture(a)
 if(!small)t.grid=hullGrid(a)
 t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter
 return t
}
// At build-up of the two close boat layers, drop only cells with a
// transparent bilinear footprint. Keep the original UVs and colour shader.
function hullGrid(a){
 const cols=48,rows=34,index=[],w=a.width,h=a.height
 const alpha=c.getImageData(0,0,w,h).data
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
  const left=max(0,floor(w*i/cols)-3),right=min(w,w*(i+1)/cols+3)
  const top=max(0,floor(h*j/rows)-3),bottom=min(h,h*(j+1)/rows+3)
  scan:for(let y=top;y<bottom;y++)for(let x=left;x<right;x++)if(alpha[4*(w*y+x)+3]){
   const u=j*(cols+1)+i,v=u+cols+1
   index.push(u,v,u+1,v,v+1,u+1)
   break scan
  }
 }
 const grid=new T.PlaneGeometry(2,2,cols,rows)
 grid.setIndex(index)
 return grid
}
const smallGrid=new T.PlaneGeometry(2,2,24,18)
function vessel(order,reflect=false){
 const u={...U,art:{value:null},box:{value:new T.Vector4()}}
 // Split the common lighting into quadratic and linear coefficients.
 // Only the albedo and rim detail need a fragment-rate sample.
 const mesh=add(quad,common+`
 uniform vec4 box;varying vec2 local,p;varying vec3 linearTerm,quadraticTerm;
 void main(){
  local=vec2(uv.x,1.-uv.y);
  p=box.xy+(local-.5)*box.zw;
  vec3 normal=vec3(local.x-.5,.5-local.y,1.);
  vec3 full=surfaceLight(vec3(1.),p,normal);
  vec3 halfLit=surfaceLight(vec3(.5),p,normal);
  linearTerm=4.*halfLit-full;
  quadraticTerm=full-linearTerm;
  gl_Position=vec4(p.x*2./width-1.,1.-p.y*.002,0.,1.);
 }`,common+`
 varying vec2 local,p;uniform sampler2D art;varying vec3 linearTerm,quadraticTerm;
 void main(){
  vec2 st=local;
  ${reflect?'vec3 r=ripple(p);st+=r.xy*vec2(.003,.0019);':''}
  vec4 a=texture2D(art,st);
  float shine=smoothstep(.82,.99,a.r)*smoothstep(.44,.93,a.g);
  vec3 light=a.rgb*(linearTerm+quadraticTerm*a.rgb);
  light*=.81;
  gl_FragColor=vec4(sqrt(light*(1.+shine*.23)/3.),a.a);
  ${reflect?'gl_FragColor.rgb*=vec3(.84,.78,.98)*(.88+.54*r.z);gl_FragColor.a*=smoothstep(.04,.89,local.y)*.93;':''}
 }`,order,u)
 mesh.visible=false
 mesh.place=(art,x,y,w,h)=>{
  mesh.visible=true
  const box=u.box.value
  mesh.geometry=art.grid||smallGrid
  u.art.value=art
  box.set(x,y,w,h)
 }
 // Preserve winding when the distant vessel faces left.
 mesh.material.side=T.DoubleSide;mesh.material.forceSinglePass=true
 return mesh
}
const shell=vessel(3.2),rim=vessel(4.3),mirror=vessel(1.1,true)
function moonFlowers(){
 const a=surface(1024,1792)
 for(let i=0;i<28;i++){
  begin(i%4*256+128,floor(i/4)*256+128)
  if(i>=24){
   glow(0,0,120,['#ffa03dbb','#08deffdd','#933affdd','#ff3078dd'][i-24],.74)
   glow(0,0,58,['#ffaf47','#00ceff','#7e28ff','#ff1e68'][i-24])
   oval(0,0,12,10,'#ffffdf');sparkle(0,0,65);end();continue
  }
  const k=(i%8)/7,pink=i>=8&&i<16,violet=i>=16
  oval(-7,46,118,28,'#091427bc')
  oval(0,39,116,25,lin(-79,16,94,56,'#1d3e47','#578281','#12374a','#355259'),-.05,'#b0c2ab',1.2)
  for(let j=0;j<28;j++)line(1,38,108*sin(j),38+19*cos(j),'#9dc29667',.96)
  glow(0,4,112,pink?'#ff734560':'#7776f943')
  for(let row=0;row<3;row++){
   for(let j=-4;j<=4;j++){
    const angle=j*(.025+(.342-.061*row)*k)+row*.075
    const len=(.73+.37*k)*(1-.16*row)*(1-.055*cos(j*4+row))
    begin(0,34,.67+.36*k,len,angle)
    path('M0 1Q-52 -28 0 -105Q48 -29 0 1',lin(-13,-92,7,0,pink?'#ffb1ab':violet?'#dfcaff':'#e9efff',pink?'#ed5475':violet?'#966adb':'#869ada',row===2?'#ffc169':'#4c477e','#41285c'),'#ffebc9c1',1.35)
    for(let f=-2;f<=2;f++)path(`M0 0Q${f*19} -51 0 -102`,null,'#ffefef50',1.1)
    end()
   }
   if(row===2)light(0,-7,1+4*k)
  }
  glow(0,4,73,'#ffaf4f'+(k>.6?'69':'30'))
  for(let j=0;j<21*k;j++)oval(rr(-18,18),rr(-18,2),1.7,3,'#fff6ba')
  end()
 }
 const t=texture(a);t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;return t
}
let dockedArt,smallArt,frontArt,backArt,flowers,foam
function prepareBoat(){
 const restore=seed
 smallArt=boatArt(false,true)
 seed=710
 backArt=boatArt(false,false);frontArt=boatArt(true,false)
 const sheet=moonFlowers()
 flowers=new Batch(135,2.8,undefined,false,sheet)
 foam=new Batch(1800,1.4,T.AdditiveBlending,false,sheet)
 seed=restore
}
const closeGarden=[.064,.728,.16,.835,.698,.936,.776,.865,.705,.952,.825]
const petals=Array.from({length:81},(_,j)=>({u:rand(),v:rand(),r:rr(.64,1.22),i:j%3,a:rand()*tau}))
const glitter=Array.from({length:1380},()=>({u:rand(),v:rand(),r:rr(2,22),a:rand()*tau}))
let lakeTime=0,riverAt=10,river=0,gardenCount=0,steer=0,boatX=0,boatY=0
let lakeTouch=-99
const seeds=new Float32Array(12).fill(-99)
function plant(x){
 const n=min(11,floor(x*12))
 if(seeds[n]<0){gardenCount++;remember()}
 seeds[n]=lakeTime
 riverAt=min(riverAt,lakeTime+1.1)
 lakeTouch=lakeTime
}
function sail(dt){
 const close=mode==='boat'
 lakeTime+=dt
 const t=lakeTime,age=t-riverAt
 river=smooth(age/4)
 const bloom=smooth((age-1.3)/4)
 U.lit.value=bloom
 const follow=pointer>=0?1:1-smooth((t-lakeTouch)/3)
 steer+=(follow*(fingerX-.5)-steer)*min(1,dt*2)
 const x=boatX=close?W*.326+sin(t*.27)*15+steer*97:W*(.636-.119*river+.061*cos(t*.23)+steer*.29)
 const y=boatY=close?696+sin(1.4*t)*6:712+sin(1.73*t)*3+cos(t*.23)*27-40*river+follow*(fingerY-.5)*44
 U.hullPos.value.set(x,y)
 const s=close?1.04:.319
 const lamps=views[mode].lamps
 for(let j=0;j<lamps.length;j++){
  const l=lamps[j]
  if(j%4===0||bloom>.02)water.put(l.x,shore+56,l.r*4,0,j%4===0?.62:.47*bloom,0,169+l.r*34)
  if(j%3===0)sparks.put(l.x,l.y,21+6*sin(t*2+j),11,.27+bloom*.5)
 }
 if(close){
  shell.place(backArt,x,y,1000*s,700*s)
  rim.place(frontArt,x,y,1000*s,700*s)
  const X=x-105,Y=y-267
  const lean=.025*sin(t*1.62)+.11*follow-.06*river
  const a=cos(lean),b=sin(lean),blink=clamp((abs((t+1.1)%4.6-2.3)-.042)*14)
  const ex=X+70*a+164*b,ey=Y+245+70*b-164*a
  body.put(X-5*a+40*b,Y+245-5*b-40*a,560,0,1,lean)
  actors.put(ex,ey,128,16,blink,.36+lean,128*blink)
  actors.put(ex+follow*(fingerX-.48)*6,ey+1.1+follow*(fingerY-.54)*7,128,17,blink,.36+lean,128*blink)
  actors.put(ex,ey,128,18,blink,.36+lean,128*blink)
  actors.put(ex,ey,128,19,1-blink,.36+lean)
  companion(x+155,y+80,-199,14,0,hop(t-lakeTouch),-.17,follow)
  companion(x-275,y+34,-256,15,4,hop(t-lakeTouch-.26)*.56,-.09,follow)
  magic.put(X+208,Y+201,97,10,.85,.16*sin(t*4))
  sparks.put(X+208,Y+197,208,13,.45+.09*sin(t*8))
  sparks.put(x-126,y+98,386,13,.26+.05*sin(t*3))
  for(let j=0;j<4;j++)sparks.put(x+(-336+91*j)*s,y+(95+sin(j*.49)*68)*s,216,13,.48+.12*sin(t*4+j))
 }else{
  shell.place(smallArt,x,y,-1000*s,700*s)
  mirror.place(smallArt,x,y+626*s,-1000*s,-581*s)
  for(let j=0;j<7;j++){
   const X=x+(336-91*j)*s
   water.put(X,y+139,24,(j+1)%7,.84,0,205)
   sparks.put(X,y+43,53,11,.58+.33*sin(t*4+j))
  }
  for(let j=0;j<4;j++)water.put(x-67-j*7,y+144,14,0,.41,0,176)
  // The far-shore village calls with a ring; each friend adds a porch light.
  const vx=W*.82,vy=shore-24,ring=(t*.5)%1
  for(let k=0;k<3+friends;k++){const a=k*2.4;sparks.put(vx+cos(a)*(14+k*8),vy+sin(a)*5-k,54+7*k,13,.42+.14*sin(t*2+k))}
  air.put(vx,vy-66-6*sin(t*1.3),74,friends?FRIENDS[floor(t*.3)%6].hue:4,.95,.1*sin(t))
  sparks.put(vx,vy-66-6*sin(t*1.3),120,13,.45+.1*sin(t*3))
  sparks.put(vx,vy-44,70+ring*170,25,.62*(1-ring))
  water.put(vx,shore+38,9,4,.52,0,118)
 }
 // A spreading wake. The star reserve widens the blue and pink strands.
 const memory=clamp(skyKept/312),power=.16+.74*river+.1*follow
 const number=floor((close?610:995)*power+memory*209+gardenCount*10)
 for(let j=0;j<number;j++){
  const g=glitter[j],u=(g.u+t*.168)%1
  const v=g.v*2-1,side=(j%5===0?Math.sign(v):v)
  const Y=close?y+249-u*461:y+81+u*223
  const X=close?x+342+u*W*.245+sin(5*u)*46:x+66+W*u*.267+sin(3*u)*52
  const offset=side*(12+u*131)+sin(u*40+t*2+g.a)*14
  const a=power*(1-smooth((u-.85)/.15))*(.56+.43*sin(t*5+g.a))
  const color=u<.15||abs(v)>.45+memory*.22+gardenCount*.016?24:(v<-.12?26:v<.29?25:27)
  foam.put(X+offset*(close?1:-.51),Y+offset*(close?.31:.62),g.r*(1.22+u),color,a,0,g.r*(.45+u*.43))
 }
 if(!close){
  for(let j=0;j<7;j++){
   const phase=(t*.31+j/7)%1
   foam.put(x+12+phase*130,y+88+phase*37,290+phase*104,24,.39*(1-phase),.07,9+phase*12)
  }
 }
 for(let j=0;j<petals.length;j++){
  const p=petals[j],big=j<11
  const z=big?.28+.72*(j/10):p.v*p.v*(close?.59:.27)
  const u=big?(close?closeGarden[j]:j%2?.067+.09*abs(sin(j)):.914+.055*sin(j)):p.u
  const X=u*W+sin(t*.37+p.a)*6,Y=shore+11+z*(close?494:412)+sin(t*1.5+p.a)*z*3
  if(!big&&(close?(z>.27&&u<.64)||(z>.12&&u>.79):z>.11&&abs(X-x)<226))continue
  const index=min(11,floor(u*12)),since=t-seeds[index]
  const k=max(j%5===0?1:0,seeds[index]>=0?smooth(since*1.6):0,smooth((age-1.25-2*p.u-p.v)*.68))
  const r=(big?57+z*95:18+z*124)*p.r
  const hue=big?(j%4===1?2:j%3===0?1:0):p.i
  // Once a section has bloomed, it echoes future strokes across the water.
  const echo=t-lakeTouch-abs(u-fingerX)*1.28
  const answer=seeds[index]>=0?hop(echo):0
  const size=r*(.57+.43*k+.17*hop(since)+.24*answer)
  if(answer>0&&j%3===0){
   foam.put(X,Y-26*answer,size*.9,25+j%3,answer)
   sparks.put(X,Y-73*answer,27,12,answer)
  }
  water.put(X,Y+r*.49,size*.36,hue===0?6:hue===1?1:2,.36+.48*k,0,r*1.73)
  if(k>.22)water.put(X,Y+r*.63,size*.18,0,.81*k,0,r*1.97+43)
  flowers.put(X,Y,size,hue*8+floor(k*7+.5),.97,.045*sin(p.a+t),size*(big?.96:.74))
  if(big||j%6===0)sparks.put(X,Y-4,r*.94,13,k*(.24+.17*sin(t*3+p.a)))
 }
 flowers.flush();foam.flush()
}
