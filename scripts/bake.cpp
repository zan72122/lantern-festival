// Tiling height fields. Integrate visible solid angle and one diffuse bounce
// over the upper hemisphere of each texel. Output two RGB lightmaps, one grayscale relief map and bark and tracery RGB on stdout.
#include <algorithm>
#include <cmath>
#include <cstdio>
#include <chrono>
using namespace std;
constexpr int N=256, texels=N*N;
float heightMap[texels],warm[texels];
int at(int x,int y){return (x&255)+N*(y&255);}
float noise(int x,int y){
 unsigned v=x*34287839u+y*85172183u;
 v=(v^(v>>16))*2246822519u;
 return float(v^(v>>13))/4294967296.f;
}
float sq(float x){return x*x;}
void bake(bool wood,bool bark=false,bool carved=false){
 auto start=chrono::steady_clock::now();
 for(int y=0;y<N;y++)for(int x=0;x<N;x++){
  int p=at(x,y),v=wood?y:y%16,u=(x+y/16*16)%32;
  float bevel=wood?min(y,255-y)*.17f:min(min(u,31-u),min(v,15-v));
  float grain=wood?sin(.84*y+3*sin(x*.02454*2+y*.09))*.54:noise((x+y/16*16)/32,y/16)*1.3;
  heightMap[p]=min(bevel,2.f)*1.85f+grain+noise(x,y)*.88;
  if(bark){
   float u=x*.39f+sin(y*.047f+x*.07f)*.85f+sin(y*.098f+x*.11f)*.3f;
   heightMap[p]=5.f*sqrt(abs(sin(u)))+1.4f*sin(u*3)+noise(x,y)*1.7f;
  }
  if(carved){
   // Four intersecting lobes, deep opening, twin raised mouldings at the lip.
   float a=abs(x-127.5f),b=abs(y-127.5f);
   float d=hypot(max(a,b)-51,min(a,b))-52;
   heightMap[p]=clamp(d,-26.f,6.f)*1.08f+5*exp(-sq((d-10)/4))
                +3*exp(-sq((d-22)/3))+noise(x,y)*1.55f;
   warm[p]=.4f+2.4f/(1+sq((x-209)/64.f)+sq((y-22)/90.f));
   continue;
  }
  float dx=(x%128)-64,dy=y-205;
  warm[p]=bark?2.9f/(1+sq((x-55)/85.f)+sq(dy/72)):(wood?1.5f:3.f)/(1+sq(dx/32)+sq(dy/49));
 }
 double sumAO=0,sumGI=0;
 for(int y=0;y<N;y++)for(int x=0;x<N;x++){
  int p=at(x,y);
  float ao=0,bounce=0;
  for(int a=0;a<16;a++){
   float dx=cos(a*.39269908),dy=sin(a*.39269908),horizon=0;
   for(int r:{1,2,3,4,5,7,10,14,19,26,35,46}){
    int q=at(x+round(dx*r),y+round(dy*r));
    float dz=max(0.f,heightMap[q]-heightMap[p]);
    // sin^2(elevation) is the integrated cosine-weighted solid angle.
    float obscured=sq(dz)/(r*r+sq(dz));
    if(obscured>horizon){
     bounce+=(obscured-horizon)*warm[q]*.52;
     horizon=obscured;
    }
   }
   ao+=horizon;
  }
  ao/=16;bounce/=16;sumAO+=ao;sumGI+=bounce;
  float light= .87-.75*ao+.043*(heightMap[at(x,y+1)]-heightMap[at(x,y-1)]);
  for(float albedo:{1.f,.48f,.22f})putchar(clamp(int(255*(light+albedo*bounce)),0,255));
 }
 fprintf(stderr,"%s mean occlusion %.5f mean bounce %.5f, %.2f ms\n",carved?"tracery":bark?"bark":wood?"deck":"wall",sumAO/texels,sumGI/texels,chrono::duration<double,milli>(chrono::steady_clock::now()-start).count());
}
// Moonlight on a ridged height field. Store one channel of directional light
// with self-shadow, leaving the atmospheric tint to the individual ranges.
constexpr int X=512,Y=256;
float rock[X*Y];
float value(float x,float y){
 int i=floor(x),j=floor(y);
 float u=x-i,v=y-j;
 u=u*u*(3-2*u); v=v*v*(3-2*v);
 return (noise(i,j)*(1-u)+noise(i+1,j)*u)*(1-v)
       +(noise(i,j+1)*(1-u)+noise(i+1,j+1)*u)*v;
}
float ridge(int x,int y){return rock[clamp(x,0,X-1)+X*clamp(y,0,Y-1)];}
void cliffs(){
 auto start=chrono::steady_clock::now();
 for(int y=0;y<Y;y++)for(int x=0;x<X;x++){
  float a=(x+.39*y+17*value(x*.021,y*.023))/52,b=y/81.f,h=0,s=33;
  for(int i=0;i<7;i++){
   h+=s*(1-abs(2*value(a,b)-1));
   float u=2.03*a-.56*b;
   b=.56*a+2.03*b+11;a=u+7;s*=.53f;
  }
  rock[y*X+x]=h;
 }
 double mean=0;
 for(int y=0;y<Y;y++)for(int x=0;x<X;x++){
  float dx=.5f*(ridge(x+1,y)-ridge(x-1,y)),dy=.5f*(ridge(x,y+1)-ridge(x,y-1));
  float light=clamp((.65f+.46f*dx+.61f*dy)/sqrt(1+dx*dx+dy*dy),0.f,1.f);
  float shadow=0;
  for(int i=1;i<=44;i++)
   shadow=max(shadow,(ridge(x-i,y-i)-ridge(x,y)-.86f*i)/(i+4));
  int out=clamp(int(36+188*light/(1+shadow*4)+.66*ridge(x,y)),0,255);
  mean+=out;putchar(out);
 }
 fprintf(stderr,"ridge mean %.3f, %.2f ms\n",mean/(X*Y),chrono::duration<double,milli>(chrono::steady_clock::now()-start).count());
}
int main(){
 auto start=chrono::steady_clock::now();
 bake(false);bake(true);cliffs();bake(false,true);bake(false,false,true);
 fprintf(stderr,"bake %.2f ms\n",chrono::duration<double,milli>(chrono::steady_clock::now()-start).count());
}
