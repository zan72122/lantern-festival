// Painting coordinates use a height of 1000, with the origin at top left.
let c,W,H=1000,seed=13,near,shore,castleX
const pi=Math.PI,tau=pi*2,{sin,cos,pow,sqrt,abs,max,min,floor}=Math
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function rr(lo,hi){return lo+rand()*(hi-lo)}
function pick(a){return a[floor(rand()*a.length)]}
function surface(w,h,s=1){
 const a=document.createElement('canvas');a.width=Math.round(w*s);a.height=Math.round(h*s)
 c=a.getContext('2d',{willReadFrequently:true});c.scale(a.width/w,a.height/h);return a
}
function begin(x=0,y=0,s=1,v=s,a=0){c.save();c.translate(x,y);c.rotate(a);c.scale(s,v)}
function end(){c.restore()}
function grad(g,colors){colors.forEach((a,i)=>g.addColorStop(i/(colors.length-1),a));return g}
function lin(x,y,X,Y,...colors){return grad(c.createLinearGradient(x,y,X,Y),colors)}
function rad(x,y,r,...colors){return grad(c.createRadialGradient(x,y,0,x,y,r),colors)}
function rect(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function draw(p,f,l,w=1){if(f){c.fillStyle=f;c.fill(p)}if(l){c.strokeStyle=l;c.lineWidth=w;c.stroke(p)}return p}
function path(d,...a){return draw(new Path2D(d),...a)}
function oval(x,y,w,h,f,a=0,l,b){
 c.beginPath();c.ellipse(x,y,w,h,a,0,tau)
 if(f){c.fillStyle=f;c.fill()}if(l){c.strokeStyle=l;c.lineWidth=b;c.stroke()}
}
function line(x,y,X,Y,f,w=1){c.strokeStyle=f;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
function glow(x,y,r,f,aspect=1){
 begin(x,y,1,aspect);c.globalCompositeOperation='lighter'
 rect(-r,-r,r*2,r*2,rad(0,0,r,f,'#00000000'));end()
}
function light(x,y,r,k=1){
 begin(x,y);c.globalAlpha*=k
 glow(0,0,r*12,'#ff501424');glow(0,0,r*5,'#ff761b85');glow(0,0,r*2.4,'#ff9b42bf')
 oval(0,0,r,r*1.28,'#fff6be');end()
}
function sparkle(x,y,r,f='#fff4cf'){
 begin(x,y,r);path('M0 -1Q.03 -.06 .76 0Q.04 .04 0 1Q-.03 .04 -.76 0Q-.04 -.06 0 -1',f);end()
}
function grain(w,h,n,scale=1){
 for(let i=0;i<n;i++)rect(rand()*w,rand()*h,rr(.3,2)*scale,rr(.35,1.1)*scale,pick(['#fff6d31c','#04082525','#ffe4c014']))
}
// Multi-octave value noise, also used for the lake normal field.
const field=Float32Array.from({length:65536},()=>rand())
function noise(x,y){
 let a=floor(x),b=floor(y),u=x-a,v=y-b
 u*=u*(3-2*u);v*=v*(3-2*v)
 let i=(a&255),j=(a+1)&255,k=(b&255)*256,l=((b+1)&255)*256
 return (1-v)*(field[k+i]*(1-u)+field[k+j]*u)+v*(field[l+i]*(1-u)+field[l+j]*u)
}
function nebula(){
 const old=c,m=surface(W,shore,.68),im=c.createImageData(m.width,m.height),d=im.data
 for(let y=0,i=0;y<m.height;y++)for(let x=0;x<m.width;x++,i+=4){
  let u=x/m.width,v=y/m.height, a=u*8,b=v*4+u*2,n=0
  for(let j=0;j<7;j++){n+=(noise(a,b)-.5)*pow(.59,j);a=a*2.17+9;b=b*2.13+21}
  const cloud=max(0,n+.17), milky=max(0,1-abs(v-1.21+u*1.04+n*.23)*4)
  const g=cloud*(.24+milky*.55+v*.35)
  d[i]=18+g*80+milky*10;d[i+1]=26+g*59+milky*12;d[i+2]=42+g*80+milky*25;d[i+3]=min(255,255*(cloud+.12))
 }
 c.putImageData(im,0,0);c=old
 begin();c.globalCompositeOperation='lighter';c.drawImage(m,0,0,W,shore);end()
}
function heaven(moonX,moonY){
 rect(0,0,W,shore+2,lin(0,0,0,shore,'#040c2b','#10245a','#224d86','#4263a1','#cd8797'))
 nebula()
 for(let i=0;i<10300;i++){
  let x=rand()*W,y=(i<6400?rand():1.17-x/W+rr(-.17,.17)*rand())*shore
  let r=.18+rand()**8*1.04
  c.globalAlpha=rr(.16,.98)
  oval(x,y,r,r,pick(['#c4e9ff','#ffffff','#a5bdff','#ffe5f1']))
  if(r>1.1&&rand()<.24){glow(x,y,r*6,'#54a8ff88');sparkle(x,y,r*3)}
 }
 c.globalAlpha=1
 let x=moonX??W*(near?.202:.811),y=moonY??(near?90:108),r=near?22:28
 glow(x,y,r*6,'#699cff36');glow(x,y,r*2.25,'#ffe4cb54')
 begin(x,y,r);c.rotate(.05)
 path('M.03 -1A1 1 0 1 0 1 .08C.36 .71 -.57 -.31 .03 -1','#f7e6ca');end()
 for(let i=0;i<4;i++)mountains(i)
}
function pine(x,y,h,color,lit){
 let w=h*rr(.12,.24)
 rect(x-w*.045,y-h*.82,w*.09,h*.83,color)
 for(let j=1;j<22;j++){
  const dy=y-h+j*h/24,s=w*j/22*rr(.55,1.2)
  for(let k=-1;k<=1;k+=2){
   let x1=x+s*k,y1=dy+h*rr(.025,.094)
   line(x,dy-h*.042,x1,y1,color,h*.024)
   line(x,dy,x1,y1+h*.015,color,h*.028)
   if(lit&&rand()<.23)line(x1,y1,x1-s*k*.45,y1-h*.036,lit,h*.009)
  }
 }
}
const cliffMap=(()=>{
 const a=surface(512,256),im=c.createImageData(512,256)
 for(let i=0;i<512*256;i++){
  im.data.fill(bakedRGB.charCodeAt(393216+i),i*4,i*4+3)
  im.data[i*4+3]=255
 }
 c.putImageData(im,0,0)
 return a
})()
function mountains(i){
 const colors=['#34548b','#203e71','#132b50','#0d1b34'],valley=near?.724:.305
 const ridge=new Path2D()
 ridge.moveTo(-1,shore)
 const heights=[]
 for(let x=0;x<W+2;x++){
  let g=min(1,abs(x/W-valley)*2.85)
  const rock=abs(noise(x*.005,i*17)-.53)*.26+abs(noise(x*.019,42+i)-.5)*.09+noise(x*.12,i)*.022+rand()*.007
  const y=shore-(.16-i*.045+(.33-i*.069)*g+rock*(.36+.8*g))*shore
  heights.push(y);ridge.lineTo(x,y)
 }
 ridge.lineTo(W+1,shore);ridge.closePath()
 draw(ridge,lin(0,shore*.42,0,shore,colors[i],i<2?'#395788':'#202e4d'))
 begin();c.clip(ridge)
 c.globalCompositeOperation='multiply';c.globalAlpha=i<2?.47:.41
 for(let j=0;j<3;j++){
  let w=W*.445
  begin(j*w-i*44,shore*.22);if(j%2){c.translate(w,0);c.scale(-1,1)}
  c.drawImage(cliffMap,0,0,w,shore*.8);end()
 }
 end()
 if(i>=1)for(let x=0;x<W;x+=2){
  const g=min(1,abs(x/W-valley)*2.65)
  if(rand()<.64)pine(x,heights[x]+6,rr(6,14)+g*rr(2,31)*i*.74,colors[i])
 }
 for(let j=0;j<49;j++){
  const x=floor(rand()*W)
  glow(x,heights[x]+rr(22,99),rr(64,144),i<3?'#628dd611':'#af9bd612',rr(.09,.27))
 }
 glow(W*valley,shore-63,W*.37,'#708ad727',.21)
}
// Localised wisps cross both sides of the waterline in the reflection.
function mist(){
 const old=c,m=surface(W,122,.74),im=c.createImageData(m.width,m.height),d=im.data
 for(let y=0,i=0;y<m.height;y++)for(let x=0;x<m.width;x++,i+=4){
  let u=x/m.width,v=1-y/m.height
  let heat=noise(12*u,17),a=u*14,b=v*3+noise(20*u,1)*.8
  let n=0
  for(let j=0;j<6;j++){n+=(noise(a,b)-.46)*pow(.58,j);a=a*2.1+11;b=b*2.07+7}
  d[i]=146+heat*83;d[i+1]=156+heat*24;d[i+2]=216-heat*42
  d[i+3]=max(0,.21+n)*194*Math.exp(-v*(2.35+4*noise(23*u,38)))
 }
 c.putImageData(im,0,0);c=old;c.drawImage(m,0,shore-122,W,122)
}
function foliage(x,y,r,lit=false){
 let col=lit?['#371e36','#4a343a','#785044','#b47a41','#f1ad5a']:['#081730','#112541','#1d3951','#2b535b','#58726a']
 oval(x,y,r,r*.79,col[0])
 for(let i=0;i<112;i++){
  let a=rand()*tau,s=sqrt(rand()),b=r*rr(.035,.21)
  oval(x+cos(a)*r*s,y+sin(a)*r*.8*s,b,b*.54,col[min(4,max(0,floor(rr(0,3)-sin(a)*s*2)))],a)
 }
}
function blossom(x,y,r){
 let col=pick(['#ffb6aa','#efa6cd','#ffe6db','#a69cfe']), a=sin(x+y)*.7,s=.74+.26*cos(x-y)
 for(let j=0;j<5;j++)oval(x+cos(j*1.257)*r*.51,y+sin(j*1.257)*r*.51*s,r*.55,r*.39*s,col,j*1.257+a)
 oval(x,y,r*.32,r*.32,'#ffd576')
}
function garden(x,y,s,n){
 begin(x,y,s)
 for(let i=0;i<n;i++){
  let X=rr(-100,100),Y=rr(-62,11),a=rr(-1,1)
  line(X+10,20,X,Y,'#40524a',1.3)
  for(let j=0;j<6;j++)oval(X+rr(-12,12),Y+rand()*24,rr(3,11),rr(1,4),pick(['#102137','#1e4350','#426156','#2b3247','#0c1729']),rr(-2,2))
  if(rand()<.47)for(let j=0;j<5;j++)blossom(X+rr(-8,8),Y+rr(-8,8),rr(1,4))
 }
 end()
}
function branch(x,y,len,ang,depth){
 const X=x+cos(ang)*len,Y=y+sin(ang)*len
 line(x,y,X,Y,'#0f1021',len*.069);line(x,y+len*.025,X,Y+len*.025,'#604042',len*.012)
 if(depth>0)for(let j=0;j<3;j++)branch(X,Y,len*rr(.51,.85),ang+rr(-.48,.49)+.48*(j-1),depth-1)
 else for(let j=0;j<24;j++){
  let u=X+rr(-39,39),v=Y+rr(-26,26)
  oval(u,v,rr(2,8),rr(1.1,4),pick(['#10142b','#0a1529','#162240','#273355','#425479']),rr(-2,2))
  if(rand()<.09)blossom(u,v,rr(1,4))
  if(sin(u+v*3)>.65)line(u,v,u+4,v-1,'#ffd79c55',.9)
 }
}
// Apply the relief lighting in material space before compositing the scene.
const relief=[0,1,2].map(tile=>{
 const a=surface(256,256),im=c.createImageData(256,256)
 for(let i=0,j=tile===2?524288:tile*196608;i<im.data.length;i+=4){
  for(let k=0;k<3;k++)im.data[i+k]=bakedRGB.charCodeAt(j++)
  im.data[i+3]=255
 }
 c.putImageData(im,0,0)
 return a
})
function masonry(x,y,w,h,wood=false){
 begin()
 c.globalCompositeOperation='multiply'
 const step=wood?280:115
 for(let a=x;a<x+w;a+=step){
  const b=min(step,x+w-a)
  c.drawImage(relief[+wood],0,0,256*b/step,256,a,y,b,h)
 }
 end()
}
