const renderer=new T.WebGLRenderer({alpha:false,antialias:false,powerPreference:'high-performance'})
document.body.appendChild(renderer.domElement)
const stage=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,0,2)
cam.position.z=1
function texture(a){
 const t=new T.CanvasTexture(a)
 t.colorSpace=T.NoColorSpace;t.flipY=false
 t.minFilter=T.LinearFilter;t.generateMipmaps=false
 return t
}
function makeView(p){
 near=p;seed=p?17:61;shore=p?430:638;castleX=W*(p?.338:.656)
 // Share the sky, ridges, forest and village between both lighting states.
 const bg=surface(W,shore,1.45);landscape()
 const startSeed=seed
 shining=true
 const glass=surface(W,shore,1.45)
 c.drawImage(bg,0,0,W,shore)
 waterfront()
 seed=startSeed;shining=false
 c=bg.getContext('2d')
 waterfront()
 rect(0,0,W,shore,rad(castleX,shore-178,near?282:342,'#2018468c','#181f5576','#19183e00'))
 glow(castleX,shore-60,265,'#f4783630',.25)
 for(let j=0;j<13;j++)light(castleX+(j-6)*(near?29:37),shore-(near?92:101),1.4)
 
 const fg=surface(W,1000,1.45);pierArt()
 return {env:environment(bg),back:skyMap(bg),glass:skyMap(glass),front:texture(fg),h:shore}
}
function skyMap(canvas){
 const src=texture(canvas)
 const target=new T.WebGLRenderTarget(canvas.width,canvas.height,{depthBuffer:false})
 const convert=pass(common+`
 varying vec2 v;uniform sampler2D sky;
 void main(){
  vec3 col=texture2D(sky,vec2(v.x,1.-v.y)).rgb;
  float peak=max(col.r,max(col.g,col.b));
  float emitter=smoothstep(.91,1.,peak)*(.24+.76*col.r);
  // Keep red-lit stone distinct from a bright opening.
  float core=smoothstep(.76,1.,col.g);
  col.gb*=mix(vec2(1.),vec2(.91,.80),smoothstep(.06,.18,col.r-col.b));
  float jewel=smoothstep(.29,.64,col.b-col.g)+smoothstep(.2,.57,col.g-col.r);
  gl_FragColor=vec4(sqrt(radiance(col)*(.91+jewel*.89+emitter*emitter*(.29+core*core*1.18))/3.),1.);
 }`,{sky:{value:src}})
 renderer.setRenderTarget(target);renderer.render(convert,cam);renderer.setRenderTarget(null)
 convert.material.dispose();src.dispose()
 return target
}
function atlas(){
 const a=surface(1024,1792)
 for(let i=0;i<28;i++){
  begin((i%4)*256+128,floor(i/4)*256+128)
  if(i<8){
   const col=['#ff913b','#ff5169','#bd6dff','#7effd8','#ffb047','#ff6eb8','#91cdff','#f0f574'][i]
   glow(0,16,119,col+'48');glow(0,30,78,'#ff873156')
   const paper=path('M-32 40Q-48 -25 -38 -47Q-32 -56 0 -56Q35 -55 38 -47Q48 -25 32 40Q0 53 -32 40',lin(0,-55,0,45,col+'b8',col,'#ffe194'),'#ffe5bb',1.3)
   begin();c.clip(paper)
   rect(-50,-60,100,110,lin(-44,0,44,0,'#3a0633a8','#32092a33','#ffeab900','#350a222b','#360d369f'))
   for(let j=0;j<4;j++)path(`M-45 ${-45+23*j}q43 12 90 0`,null,'#711a282a',1)
   for(let j=-3;j<=3;j++)path(`M${j*12} -55q${j*1.3} 39 ${-j*2} 103`,null,'#73283066',1.5)
   for(let j=0;j<480;j++)rect(rr(-41,41),rr(-52,42),rand()*4,.8,'#fffedb36')
   for(let j=0;j<87;j++){
    let x=rr(-45,45),y=rr(-55,45)
    path(`M${x} ${y}l${rr(-8,8)} ${rr(-11,13)}l${rr(-13,13)} ${rr(-8,9)}`,null,j%2?'#670d232f':'#ffefd63b',rr(.36,1.12))
   }
   rect(-48,-55,96,100,rad(0,31,59,'#fffea7ed','#ffaf4938','#58173800'))
   path('M-7 36 Q-13 28 -4 19L-2 5Q14 24 6 36','#fff4b1ad')
   glow(0,31,51,'#ff9a3f68')
   end()
   oval(0,41,32,7,'#86382c',0,'#ffdfa7',2)
   glow(0,32,48,'#ff882acd');light(0,38,5)
  }else if(i===8||i===9){
   glow(0,0,116,i===8?'#ff874981':'#af84ff84')
   oval(0,25,74,11,'#232d36')
   for(let j=0;j<12;j++){
    begin(0,29,1.05-j*.037,1-j*.031,(j%2?1:-1)*(1.38-j*.12))
    path('M0 0Q-42 -26 0 -84Q42 -26 0 0',lin(0,-76,0,0,i===8?'#ff8071':'#cf64ff','#ffbe74','#b34223'),'#ffda83',1.15)
    for(let k=-2;k<=2;k++)path(`M0 0Q${k*16} -38 0 -80`,null,'#fff7d348',.87)
    end()
   }
   glow(0,-7,51,'#ff95206b');light(0,-11,4)
  }else if(i===10){
   glow(0,0,126,'#ff832434');glow(0,0,73,'#ff981987')
   path('M0 39Q-38 32 -14 -6Q-3 -25 -6 -60Q42 4 19 31Z',lin(0,-44,0,38,'#ff993d','#ffde3e','#ff5712'))
   oval(0,15,13,23,'#fffde2');glow(0,6,45,'#ffd5458c')
  }else if(i===11||i===12){glow(0,0,125,i===11?'#ff892354':'#ff81ff50');glow(0,0,72,i===11?'#ffb341ac':'#9ccaffad');sparkle(0,0,78);oval(0,0,15,15,'#fffae1')}
  else if(i===13)glow(0,0,126,'#ffac4280')
  else if(i===20){begin(4,66,1.13);pet(false,true);end()}
  else if(i===21){
   // A soft beam joining two stars of a constellation; no random draws here.
   // Masked on its own canvas: compositing on the atlas would erase every tile.
   const b=document.createElement('canvas');b.width=b.height=256
   const g=b.getContext('2d'),fill=(x,y,X,Y,stops)=>{const f=g.createLinearGradient(x,y,X,Y);stops.forEach((s,k)=>f.addColorStop(k/(stops.length-1),s));g.fillStyle=f;g.fillRect(0,0,256,256)}
   fill(0,0,0,256,['#fff4dc00','#fff4dc30','#fffaf0ff','#fff4dc30','#fff4dc00'])
   g.globalCompositeOperation='destination-in'
   fill(0,0,256,0,['#00000000','#000000ff','#000000ff','#000000ff','#00000000'])
   c.drawImage(b,-128,-128,256,256)
  }
  else if(i===22)sparkle(0,0,79)
  else if(i===23)oval(0,0,116,21,lin(-116,0,116,0,'#10052500','#14092599','#140520c2','#13041e99','#10032200'))
  else if(i===24){begin(0,0,1.46);fawnHead();end()}
  else if(i===25){
   for(let j=0;j<3;j++)oval(0,0,101-12*j,98-12*j,null,0,lin(-101,0,101,0,'#ffb03a23','#ffdf99c7','#fff9df48','#ffe262cd','#fe7e2c30'),4.1-j*.97)
   for(let j=0;j<34;j++){let a=rand()*tau;sparkle(98*cos(a),98*sin(a),rr(1,7))}
  }
  else if(i===26){begin(22,120,1.4);pet(true,true);foxHead();end()}
  else if(i===27){begin(4,66,1.13);pet(false,false,true);end()}
  else if(i>=16){if(i<20)eyes(i)}
  else {begin(4,66,1.13);pet(i===15);end()}
  end()
 }
 const t=texture(a);t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;return t
}
function normals(){
 const data=new Uint8Array(256*256*4)
 for(let i=0;i<data.length;i++)data[i]=rand()*256
 const t=new T.DataTexture(data,256,256)
 t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;return t
}
const U={lamps:{value:Array.from({length:8},()=>new T.Vector3())},lake:{value:0},hullPos:{value:new T.Vector2()},touch:{value:new T.Vector3()},probe:{value:null},time:{value:0},lit:{value:0},width:{value:1400},shore:{value:430},back:{value:null},glass:{value:null},front:{value:null},sheet:{value:atlas()},waves:{value:normals()}}
const common=`
uniform float time,lit,width,shore,lake;uniform vec2 hullPos;
uniform vec3 touch;
uniform vec3 lamps[8];
uniform sampler2D probe;
vec3 radiance(vec3 base){
 return base*(.035+base*.52);
}
vec3 surfaceLight(vec3 base,vec2 p,vec3 normal){
 vec3 env=texture2D(probe,normal.xy*.5+.5).rgb;
 vec2 d=p-vec2(.34*width+225.,690.+sin(time*6.)*6.);
 float f=shore<500.?(.93+.11*sin(time*8.))/(1.+dot(d,d)*.000036):0.;
 vec2 u=p-touch.xy;
 float heat=touch.z/(1.+dot(u,u)*.000081);
 vec3 direct=vec3(1.,.40,.126)*(f*1.26+heat*1.12);
 vec2 lamp=p-vec2(.34*width-294.,515.),post=p-vec2(.34*width+416.,799.);
 if(shore<500.)direct+=vec3(1.1,.52,.19)*(1./(1.+dot(lamp,lamp)*.000061)+1./(1.+dot(post,post)*.000061));
 if(lake==4.){
  // Village: the porch lights the child has given, the tree and the princess.
  direct=vec3(1.,.47,.19)*(.16+heat*1.05);
  for(int i=0;i<8;i++){
   vec2 q=p-lamps[i].xy;
   direct+=vec3(1.,.55,.24)*lamps[i].z/(1.+dot(q,q)*.000062);
  }
 }else if(lake==3.){
  vec2 flame=p-hullPos,post=p-vec2(.552*width,447.);
  vec2 palm=p-vec2(.237*width+177.,555.);
  direct=vec3(1.,.51,.22)*(.17+heat+1.58/(1.+dot(flame,flame)*.000026)
      +.68/(1.+dot(post,post)*.000051)+.74/(1.+dot(palm,palm)*.000067));
  vec2 gleam=p-vec2(.237*width+192.,617.);
  direct+=touch.z*vec3(.58,.14,.38)/(1.+dot(gleam,gleam)*.000013);
 }else if(lake>0.){
  vec2 d=p-hullPos;
  vec2 hand=d-vec2(103.,-66.);
  vec2 lantern=d-vec2(-193.,140.);
  direct=vec3(1.,.45,.18)*(heat+(lake==2.?
   1.38/(1.+dot(hand,hand)*.000071)+1.51/(1.+dot(lantern,lantern)*.000037):.56));
 }
 return radiance(base)*(.76+direct)+base*env*.54+direct*base*.044;
}
uniform sampler2D waves;
vec3 ripple(vec2 p){
 float z=max(.0,(p.y-shore)/(1000.-shore));
 vec2 q=vec2(p.x/(16.+z*42.),(p.y-shore)/(1.1+z*.83));
 vec2 a=texture2D(waves,(q+vec2(time*1.7,-time*4.3))/256.).rg-.5;
 vec2 b=texture2D(waves,(q*vec2(.42,.58)+vec2(-time*.78,time*1.7))/256.).ba-.5;
 vec2 d=(a*.72+b);
 return vec3(d.x*(2.+z*10.),d.y*(8.+z*109.),d.y);
}
`
function add(geometry,vertexShader,fragmentShader,order,uniforms=U,blend=T.NormalBlending){
 const mat=new T.ShaderMaterial({vertexShader,fragmentShader,uniforms,depthTest:false,depthWrite:false,transparent:order>0,blending:blend})
 const mesh=new T.Mesh(geometry,mat)
 mesh.frustumCulled=false;mesh.renderOrder=order;stage.add(mesh);return mesh
}
const quad=new T.PlaneGeometry(2,2)
const full=`varying vec2 v;
void main(){v=vec2(uv.x,1.-uv.y);gl_Position=vec4(position.xy,0.,1.);}`
renderer.toneMapping=T.ACESFilmicToneMapping
// Fold the actual skyline over the lake and filter it once per composition.
function environment(bg){
 surface(256,128)
 c.drawImage(bg,0,0,256,64)
 begin(0,128,1,-1);rect(0,0,256,64,"#000");c.globalAlpha=.62;c.drawImage(bg,0,0,256,64);end()
 const data=c.getImageData(0,0,256,128).data,linear=new Uint16Array(data.length)
 for(let j=0;j<data.length;j++){
  const e=data[j]/255
  linear[j]=T.DataUtils.toHalfFloat(j%4===3?1:e*e*(.66+3*e**9))
 }
 const source=new T.DataTexture(linear,256,128,T.RGBAFormat,T.HalfFloatType)
 source.flipY=true;source.needsUpdate=true
 const gen=new T.PMREMGenerator(renderer),map=gen.fromEquirectangular(source)
 source.dispose();gen.dispose()
 const irradiance=new T.WebGLRenderTarget(32,32,{depthBuffer:false})
 const sample=pass(common+`#define ENVMAP_TYPE_CUBE_UV
#define CUBEUV_MAX_MIP 6.0
#define CUBEUV_TEXEL_WIDTH (1.0/336.0)
#define CUBEUV_TEXEL_HEIGHT (1.0/256.0)
#include <cube_uv_reflection_fragment>
varying vec2 v;void main(){
  gl_FragColor=vec4(textureCubeUV(probe,normalize(vec3((v*2.-1.)*vec2(1.,-1.),.72)),.68).rgb,1.);
 }`,{probe:{value:map.texture}})
 renderer.setRenderTarget(irradiance);renderer.render(sample,cam);renderer.setRenderTarget(null)
 sample.material.dispose()
 return {map,irradiance,dispose(){map.dispose();irradiance.dispose()}}
}
// RGB stores sqrt(radiance / 3). Decode before bloom and ACES.
const hdrTarget=()=>new T.WebGLRenderTarget(1,1,{depthBuffer:false})
const hdr=hdrTarget(),bright=hdrTarget(),blur=hdrTarget()
function pass(fragmentShader,uniforms){
 const obj=new T.Mesh(quad,new T.ShaderMaterial({vertexShader:full,fragmentShader,uniforms,depthTest:false,depthWrite:false}))
 obj.frustumCulled=false
 return obj
}
const extract=pass(`uniform sampler2D src; uniform vec2 dx; varying vec2 v;
vec3 threshold(vec2 uv){
 vec3 c=texture2D(src,uv).rgb; c*=c*3.;
 return c*smoothstep(.47,1.4,max(c.r,max(c.g,c.b)));
}
void main(){
 vec2 p=vec2(v.x,1.-v.y);
 gl_FragColor=vec4((threshold(p+dx)+threshold(p-dx)+threshold(p+dx*vec2(-1.,1.))+threshold(p-dx*vec2(-1.,1.)))*.08333,1.);
}`,{src:{value:hdr.texture},dx:{value:new T.Vector2()}})
const diffuse=pass(`uniform sampler2D src; uniform vec2 dx; varying vec2 v;
void main(){
 vec2 p=vec2(v.x,1.-v.y);
 vec3 a=texture2D(src,p).rgb*2.;
 a+=texture2D(src,p+dx).rgb+texture2D(src,p-dx).rgb;
 a+=texture2D(src,p+dx*vec2(-1.,1.)).rgb+texture2D(src,p-dx*vec2(-1.,1.)).rgb;
 gl_FragColor=vec4(a/6.,1.);
}`,{src:{value:bright.texture},dx:{value:new T.Vector2()}})
const display=pass(`uniform sampler2D src,bloom; varying vec2 v;
void main(){
 vec2 p=vec2(v.x,1.-v.y);
 vec3 color=texture2D(src,p).rgb;gl_FragColor=vec4(color*color*3.+.74*texture2D(bloom,p).rgb,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`,{src:{value:hdr.texture},bloom:{value:blur.texture}})
function renderFrame(){
 renderer.setRenderTarget(hdr);renderer.render(stage,cam)
 renderer.setRenderTarget(bright);renderer.render(extract,cam)
 renderer.setRenderTarget(blur);renderer.render(diffuse,cam)
 renderer.setRenderTarget(null);renderer.render(display,cam)
}
add(quad,full,common+`
varying vec2 v;
uniform sampler2D back,glass;
vec3 city(vec2 p){
 vec2 st=p/vec2(width,shore);
 vec3 col=mix(texture2D(back,st).rgb,texture2D(glass,st).rgb,lit);
 return col;
}
void main(){
 vec2 p=v*vec2(width,1000.);
 vec3 color;
 if(p.y<shore) color=city(p);
 else{
  float z=(p.y-shore)/(1000.-shore);
  vec3 r=ripple(p);
  vec2 q=vec2(p.x,shore-(p.y-shore)*(shore>500.?.93:.62))+r.xy;
  vec3 a=city(q);
  color=a*a*vec3(1.48,1.21,1.39)+vec3(.003,.009,.026);
  color*=.64+.47*smoothstep(-.21,.18,r.z);
  color+=vec3(.017,.03,.059)*(r.z+.38);
  color+=vec3(.078,.069,.103)*exp(-z*27.)*(.66+.28*sin(.027*p.x+time*.3));
  color=sqrt(color/3.);
 }
 vec2 vign=(v-.5)*vec2(1.19,1.05);
 gl_FragColor=vec4(color*sqrt(1.09-.75*dot(vign,vign)),1.);
}`,0)
// A coarse mesh interpolates the broad pools of incident light.
const deck=add(new T.PlaneGeometry(2,2,48,38),common+`
varying vec2 v;
varying vec3 gain;
void main(){
 v=vec2(uv.x,1.-uv.y);
 vec2 d=v-.5;
 gain=sqrt(surfaceLight(vec3(1.),v*vec2(width,1000.),vec3(v.x-.5,.85,.4))*(1.04-1.1*dot(d,d))/3.);
 gl_Position=vec4(position.xy,0.,1.);
}`,`varying vec2 v;varying vec3 gain;uniform sampler2D front;
void main(){
 vec4 f=texture2D(front,v);
 float bulb=smoothstep(.86,1.,f.r)*smoothstep(.72,.94,f.g);
 gl_FragColor=vec4(f.rgb*(gain+.136*bulb),f.a);
}`,3)
// Crop the fixed foreground mesh around sky and open water.
function coverage(p,lake=false){
 const index=[],cols=48,rows=38
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
  const x=i/cols,y=j/rows
  if(lake?(p?x>.69:(x<.38||x>.68)&&(y<.43||y>.51)):(x<.37&&y<.47)||(p?(y>.38&&(x<.75||y>.69)):y>.51)){
   const a=j*(cols+1)+i,b=a+cols+1
   index.push(a,b,a+1,b,b+1,a+1)
  }
 }
 return new T.Uint16BufferAttribute(index,1)
}
const terraceIndex=deck.geometry.index
const nearIndex=coverage(true),farIndex=coverage(false)
function portrait(){
 const a=surface(560,560,1.8)
 begin(285,75);princess();end()
 return texture(a)
}
class Batch{
 constructor(count,layer,blend,solo=false,sheet=null){
  const g=new T.InstancedBufferGeometry()
  g.setIndex([0,1,2,2,1,3]);g.setAttribute('position',quad.attributes.position)
  this.center=new T.InstancedBufferAttribute(new Float32Array(count*4),4).setUsage(T.DynamicDrawUsage)
  this.style=new T.InstancedBufferAttribute(new Float32Array(count*4),4).setUsage(T.DynamicDrawUsage)
  g.setAttribute('box',this.center);g.setAttribute('style',this.style)
  this.g=g;this.n=0
  const batchMesh=add(g,`attribute vec4 box,style;
  ${layer===1?'uniform sampler2D sheet;varying vec3 reflection;':''}
  uniform float width;
  varying vec2 local,p;varying vec4 info;
  void main(){
   float span=${layer===2||layer===5?"style.x<8.?.26:style.x<10.?.35:.45":layer===4?"style.x>=20.?.485:.375":".5"};
   ${layer===1?`
   vec2 base=vec2(mod(style.x,4.),floor(style.x*.25));
   vec3 tint=texture2D(sheet,(base+vec2(.51,.41))*vec2(.25,1./7.)).rgb;
   reflection=sqrt(mix(tint*tint*tint*tint,vec3(1.,.23,.026),.08));`:''}
   vec2 corner=position.xy*span;
   ${layer===4?"if(style.x==23.)corner.y*=.23;else if(style.x>=24.)corner*=.94;else if(style.x>=20.)corner=corner*vec2(.65,.45)-vec2(0.,.19);else if(style.x<16.)corner.x*=1.015;":""}
   ${solo&&!sheet?"corner.y=corner.y*.69-.048;":""}
   vec2 a=corner*box.zw;
   float cs=cos(style.z),sn=sin(style.z);
   p=box.xy+mat2(cs,sn,-sn,cs)*a;
   local=corner+.5;info=vec4(style.xy,style.w,box.z);
   gl_Position=vec4(p.x*2./width-1.,1.-p.y*.002,0.,1.);
  }`,common+`
  uniform sampler2D sheet;
  varying vec2 p,local;varying vec4 info;
  ${layer===1?'varying vec3 reflection;':''}
  void main(){
   vec2 a=local;float power=info.y;
   float tile=floor(info.x+.5);
   vec2 base=vec2(mod(tile,4.),floor(tile*.25));
   ${layer===1?`
   if(p.y<shore)discard;
   float z=(p.y-shore)/(1000.-shore);
   vec2 n=texture2D(waves,vec2(p.x*.036+time,p.y/(.86+.37*z)+time*2.)/256.).rg-.5;
   vec3 r=vec3(n.x*(2.+z*9.),0.,n.y*1.52);
   vec2 uv=local*2.-1.;
   float u=abs(uv.x+r.x/max(info.w*.56,5.));
   float line=max(0.,1.-1.24*u);
   line*=.45+.55*line;
   float glint=smoothstep(-.08,.57,r.z);
   float fade=max(0.,1.-uv.y*uv.y);
   gl_FragColor=vec4(reflection*(.057+glint*.61),line*fade*power);
   `:`
   vec4 col=texture2D(sheet,${solo?"a":"(base+clamp(a,.01,.99))*vec2(.25,1./7.)"});

   vec3 light=${sheet&&!solo?(layer===4.5?'surfaceLight(col.rgb,p,vec3(local.x-.38,.4-local.y,1.))':layer===6.5||layer===3.15?'radiance(col.rgb)*2.3':layer===5.5?'radiance(col.rgb)*1.15':layer===1.4?'vec3(1.58)*col.rgb*(tile==24.?vec3(1.,.51,.11):tile==25.?vec3(.052,.81,1.):tile==26.?vec3(.37,.09,1.):vec3(1.,.15,.34))':'radiance(col.rgb)*(.79+.48*smoothstep(.69,1.,col.r))'):layer===4||solo?'surfaceLight(col.rgb,p,vec3(local.x-.38,.4-local.y,1.))':'radiance(col.rgb)*(tile<10.?(tile<8.?1.41:1.12):tile==10.?1.65:2.19)'};
   gl_FragColor=vec4(sqrt(light/3.),col.a*power);
   `}
  }`,layer,solo||sheet?{...U,sheet:{value:sheet||portrait()}}:U,blend)
  if(layer===4||layer===4.5){batchMesh.material.side=T.DoubleSide;batchMesh.material.forceSinglePass=true}
 }
 put(x,y,w,i,a=1,angle=0,h=w,refl=0){
  if(a<=0||x< -abs(w)||x>W+abs(w)||y< -h||y>1000+h||this.n>=this.center.count)return
  this.center.setXYZW(this.n,x,y,w,h);this.style.setXYZW(this.n++,i,a,angle,refl)
 }
 flush(){this.g.instanceCount=this.n;this.n=0;this.center.needsUpdate=true;this.style.needsUpdate=true}
}
const water=new Batch(820,1,T.AdditiveBlending),air=new Batch(2300,2),body=new Batch(1,3.5,undefined,true),actors=new Batch(28,4),magic=new Batch(1600,5),sparks=new Batch(1600,6,T.AdditiveBlending)
const lakeIndex=coverage(false,true),boatIndex=coverage(true,true)
let aloft=false,boating=false,views,mode,cutAt=-10
const fade={old:{value:null},amount:{value:0}}
const veil=add(quad,full,`uniform sampler2D old;uniform float amount;varying vec2 v;
void main(){gl_FragColor=vec4(texture2D(old,vec2(v.x,1.-v.y)).rgb,amount);}`,7,fade)
veil.visible=false
const still=hdrTarget()
function change(name,blend=false){
 if(blend&&name!==mode){
  veil.visible=false;renderer.setRenderTarget(still);renderer.render(stage,cam);renderer.setRenderTarget(null)
  fade.old.value=still.texture;cutAt=now
 }else cutAt=-10
 mode=name;aloft=name==='balcony'||name==='sky';village=name==='village'
 if(village&&!views.village){
  const save=seed
  views.village=makeVillage()
  seed=save
 }
 if(!friendSheet&&friends&&(name==='pier'||village))prepareVillage()
 if(friendBatch){friendBatch.flush();glowBatch.flush();paneBatch.flush();villageBody.flush()}
 if(aloft&&!views[name]){
  const save=seed
  views[name]=makeBalcony(name==='balcony')
  seed=save
 }
 if(skyBody){skyBody.flush();petalBatch.flush();stardust.flush()}
 boating=name==='lake'||name==='boat'
 if(boating&&!views[name]){
  const save=seed
  if(!backArt)prepareBoat()
  views[name]=makeLake(name==='boat')
  seed=save
 }
 shell.visible=rim.visible=mirror.visible=false
 if(flowers){flowers.flush();foam.flush()}
 near=mode==='pier'
 U.lake.value=aloft?3:village?4:boating?(mode==='boat'?2:1):0
 const v=views[name]
 deck.geometry.setIndex(aloft?terraceIndex:village?v.index:boating?(name==='boat'?boatIndex:lakeIndex):near?nearIndex:farIndex)
 stage.environment=v.env.map.texture;U.probe.value=v.env.irradiance.texture
 renderer.toneMappingExposure=village?1.04:aloft?(name==='balcony'?1.09:1.18):boating?(name==='boat'?.99:1.12):near?.93:1.04
 castleX=village?v.L.castle:W*(near?.338:.656);shore=v.h;U.shore.value=v.h;U.back.value=v.back.texture;U.glass.value=v.glass.texture;U.front.value=v.front
}
function resize(){
 const w=innerWidth,h=innerHeight
 renderer.setPixelRatio(min(2,devicePixelRatio));renderer.setSize(w,h,false)
 const x=renderer.domElement.width,y=renderer.domElement.height
 hdr.setSize(x,y);still.setSize(x,y)
 bright.setSize(Math.ceil(x/4),Math.ceil(y/4));blur.setSize(Math.ceil(x/8),Math.ceil(y/8))
 extract.material.uniforms.dx.value.set(1/x,1/y)
 diffuse.material.uniforms.dx.value.set(6/x,6/y)
 W=U.width.value=min(2070,max(1333,Math.round(w/h*1000)))
 if(views)for(const view of Object.values(views)){view.env.dispose();view.back.dispose();view.front.dispose();if(view.glass!==view.back)view.glass.dispose()}
 views={pier:makeView(true),wide:makeView(false)}
 change(mode||'pier')
}
