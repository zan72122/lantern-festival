// What the child made stays for the next visit: the colours of every kept
// star, the lanterns lit, the bloomed sections of the lake, the friends of the
// village, the lantern tree and the constellations. Stored in this browser
// only (localStorage); nothing leaves the device.
const memoryKey='lantern-festival-memory-v1'
let dirty=false,lastSave=-99,saves=0,restored=false,forgotten=false
function remember(){dirty=true}
function snapshot(){
 let hues=''
 for(let i=0;i<skyKept;i++)hues+=stars[i].hue%10
 // Lanterns still in the air will become stars; keep them too.
 for(const s of wishes)if(s.t>=0&&hues.length<stars.length)hues+=s.i%10
 let garden=0
 for(let n=0;n<12;n++)if(seeds[n]>=0)garden|=1<<n
 return {v:1,lit,hues,garden,friends:friendMask,tree:treeLights,released:villageReleased,celebrations,sky:typeof skyMemory==='function'?skyMemory():null}
}
function save(){
 if(forgotten)return
 dirty=false;lastSave=now
 try{localStorage.setItem(memoryKey,JSON.stringify(snapshot()));saves++}catch(e){}
}
function recall(){
 let data
 try{data=JSON.parse(localStorage.getItem(memoryKey)||'null')}catch(e){data=null}
 if(!data||data.v!==1)return
 const hues=String(data.hues||'').slice(0,stars.length)
 for(let i=0;i<hues.length;i++)stars[i].hue=+hues[i]||0
 skyKept=hues.length
 lit=max(skyKept,+data.lit||0)
 for(let n=0;n<12;n++)if(data.garden>>n&1){seeds[n]=0;gardenCount++}
 friendMask=(+data.friends||0)&63;countFriends()
 for(let h=0;h<6;h++)if(friendMask>>h&1){homes[h].lit=true;homes[h].at=-99}
 treeLights=min(96,max(8,+data.tree||8))
 villageReleased=+data.released||0
 celebrations=+data.celebrations||0
 if(data.sky&&typeof skyRecall==='function')skyRecall(data.sky)
 restored=true
}
function keepMemory(){if(dirty&&now-lastSave>2)save()}
addEventListener('pagehide',save)
addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')save()})
