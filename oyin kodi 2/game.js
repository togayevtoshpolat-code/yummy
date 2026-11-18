const $=id=>document.getElementById(id),cv=$("c"),g=cv.getContext("2d");
const W=1600,H=1100,CX=800,CY=550,WIN=5,TAU=Math.PI*2;
const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
// type: 0 yashik, 1 konteyner, 2 beton, 4 bunker, 9 daraxt tanasi
const walls=[[300,250,40,260,1],[1260,590,40,260,1],[700,150,200,40,1],[700,910,200,40,1],[480,520,120,40,0],[1000,540,120,40,0],[760,500,80,100,4],[200,800,220,40,2],[1180,260,220,40,2]];
const trees=[[120,150,70],[90,520,64],[150,960,76],[1480,130,72],[1500,520,66],[1450,980,74],[560,120,68],[1050,985,70],[560,710,64],[1040,400,66]];
trees.forEach(t=>walls.push([t[0]-12,t[1]-12,24,24,9]));
const meds=[[400,900,0],[1200,200,0],[800,820,0],[800,280,0]];
const arms=[[600,400,0],[1000,720,0]];
const wps=[[300,700,1,0],[1300,320,2,0],[800,100,3,0],[800,1000,4,0]];
const WP=[
 {n:"PISTOLET",d:12,r:.3,sp:650,spr:.03,mag:15,rl:1.2,pel:1,life:.8,mz:29,hx:20,rc:3,col:"#cfd3da"},
 {n:"SMG",d:8,r:.075,sp:700,spr:.14,mag:30,rl:1.5,pel:1,life:.7,mz:35,hx:22,rc:2.5,col:"#7ad"},
 {n:"AVTOMAT",d:14,r:.13,sp:760,spr:.06,mag:30,rl:1.8,pel:1,life:.9,mz:46,hx:31,rc:3.5,col:"#fb4"},
 {n:"DROBOVIK",d:9,r:.8,sp:650,spr:.3,mag:5,rl:2,pel:6,life:.45,mz:47,hx:29,rc:7,col:"#f84"},
 {n:"SNAYPER",d:55,r:1.1,sp:1400,spr:0,mag:5,rl:2.2,pel:1,life:1.2,mz:59,hx:28,rc:9,col:"#7f7"}];
const OUT=[
 {n:"Soya",skin:"#e8c39a",hair:"#161616",top:"#2a2f3a",top2:"#ff9a1f",pants:"#1d1f26",boots:"#0e0e0e",hat:"band",hatc:"#ff9a1f",pack:"#2e2e33",vest:0},
 {n:"Askar",skin:"#d9a877",hair:"#3b2a1a",top:"#55663a",top2:"#3a4720",pants:"#3a4720",boots:"#2a2218",hat:"helmet",hatc:"#5b6c34",pack:"#6b5a34",vest:"#3d4a24"},
 {n:"Cho‘l",skin:"#c68a5a",hair:"#222",top:"#c9a66b",top2:"#a8854d",pants:"#8c7348",boots:"#4a3820",hat:"cap",hatc:"#b9905a",pack:"#7a5c34",vest:"#8c7348"},
 {n:"Qizil",skin:"#f0cfa5",hair:"#7a1f1f",top:"#c8372d",top2:"#ffffff",pants:"#23232a",boots:"#111111",hat:"beanie",hatc:"#222222",pack:"#8a1d1d",vest:0},
 {n:"Arktika",skin:"#f5d6b8",hair:"#e8d9a0",top:"#dfe8f2",top2:"#7aa8d8",pants:"#5b6b82",boots:"#3b4558",hat:"beanie",hatc:"#7aa8d8",pack:"#9fb3c8",vest:0},
 {n:"Neon",skin:"#b97a52",hair:"#0b0b10",top:"#1a1030",top2:"#35e0ff",pants:"#1a1030",boots:"#35c0ff",hat:"cap",hatc:"#d62bff",pack:"#35e0ff",vest:"#2a1a50"}];
const EM=[["💃","Raqs"],["😂","Kulgi"],["🫡","Salom"],["😭","Yig‘i"],["😎","Zo‘r"],["🔥","Olov"]];
let name="Siz",oname="Raqib",code="",R=null,mode="bot",run=false,over=false;
let me,opp,bullets=[],fx=[],decals=[],dmgs=[],bot=null,s1=0,s2=0,streak=0,t0=0,zone=760,shake=0,pause=0,dash=0,dashT=0;
let pri=-1,ammo=[15,0],ro=0,slot=0,redF=0,bw=2,hm=0,camX=0,camY=0,Z=1,myOut=0,oppOut=1;
try{myOut=(+localStorage.getItem("duel_out")||0)%OUT.length}catch(e){}
let xp=0;try{xp=+localStorage.getItem("duel_xp")||0}catch(e){}
const keys={},mouse={x:0,y:0,down:false},joy={on:false,x:0,y:0,ox:0,oy:0};
const lvl=()=>Math.floor(xp/100)+1;
function cur(){return slot&&pri>=0?pri:0}
/* ---------- TOVUSH ---------- */
let AC=null,NB=null,mute=false;
function au(){if(AC)return;try{AC=new(window.AudioContext||window.webkitAudioContext)();const n=AC.sampleRate*.6,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;NB=b}catch(e){AC=null}}
function noise(dur,f,gain,type,q){if(!AC||mute)return;try{const s=AC.createBufferSource();s.buffer=NB;const fl=AC.createBiquadFilter();fl.type=type||"lowpass";fl.frequency.value=f;if(q)fl.Q.value=q;const gn=AC.createGain(),t=AC.currentTime;gn.gain.setValueAtTime(gain,t);gn.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(fl);fl.connect(gn);gn.connect(AC.destination);s.start(t,Math.random()*.3);s.stop(t+dur)}catch(e){}}
function tone(f,dur,gain,type,f2){if(!AC||mute)return;try{const o=AC.createOscillator(),gn=AC.createGain(),t=AC.currentTime;o.type=type||"sine";o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);gn.gain.setValueAtTime(gain,t);gn.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(gn);gn.connect(AC.destination);o.start(t);o.stop(t+dur)}catch(e){}}
const SD=[[.12,3200,.28,170],[.09,3800,.2,200],[.16,2600,.34,120],[.3,1800,.5,90],[.42,1400,.55,70]];
function sShot(w,v){const s=SD[w]||SD[0];noise(s[0],s[1],s[2]*v);tone(s[3],.09,s[2]*.8*v,"sine",40)}
function sRel(){noise(.05,5000,.15,"highpass");setTimeout(()=>noise(.06,4000,.18,"highpass"),350)}
function sHit(c){tone(c?1200:800,.07,.12,"square");}
function sHurt(){tone(160,.15,.25,"sawtooth",70)}
function sPick(){tone(600,.08,.15,"sine",900)}
function sKill(){tone(500,.1,.2,"triangle",800);setTimeout(()=>tone(800,.18,.2,"triangle",1200),110)}
function sDeath(){tone(300,.5,.25,"sawtooth",60)}
function sEmote(){tone(700,.09,.12,"sine",1000);setTimeout(()=>tone(900,.1,.12,"sine",1300),90)}
/* ---------- XARITA (oldindan chizish) ---------- */
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
let map;
function mkTree(seed,sz){const c=document.createElement("canvas");c.width=c.height=sz;const x=c.getContext("2d"),r=mulberry(seed),m=sz/2,cols=["#2a5424","#35692d","#43833a","#55a045"];
 for(let i=0;i<4;i++){x.fillStyle=cols[i];for(let j=0;j<7-i;j++){const a=r()*TAU,d=sz*.16*(1-i*.2)*r();x.beginPath();x.arc(m+Math.cos(a)*d,m+Math.sin(a)*d,sz*(.27-i*.04),0,TAU);x.fill()}}
 x.fillStyle="rgba(255,255,255,.13)";for(let i=0;i<14;i++){const a=r()*TAU,d=r()*sz*.2;x.beginPath();x.arc(m+Math.cos(a)*d-4,m+Math.sin(a)*d-4,3+r()*4,0,TAU);x.fill()}
 return c}
function wallArt(x,w,i){const X=w[0],Y=w[1],Wd=w[2],Ht=w[3],t=w[4];if(t===9)return;
 x.fillStyle="rgba(0,0,0,.33)";x.fillRect(X+7,Y+9,Wd,Ht);
 if(t===0){for(let kx=0;kx<Wd;kx+=40){x.fillStyle="#b98446";x.fillRect(X+kx,Y,40,Ht);x.strokeStyle="rgba(70,40,15,.5)";x.lineWidth=1.5;for(let k=10;k<Ht;k+=10){x.beginPath();x.moveTo(X+kx,Y+k);x.lineTo(X+kx+40,Y+k);x.stroke()}
   x.lineWidth=2.5;x.beginPath();x.moveTo(X+kx+4,Y+4);x.lineTo(X+kx+36,Y+Ht-4);x.moveTo(X+kx+36,Y+4);x.lineTo(X+kx+4,Y+Ht-4);x.stroke();
   x.lineWidth=4;x.strokeStyle="#6b4420";x.strokeRect(X+kx+2,Y+2,36,Ht-4);x.fillStyle="#3a2410";[[5,5],[35,5],[5,Ht-5],[35,Ht-5]].forEach(q=>{x.beginPath();x.arc(X+kx+q[0],Y+q[1],1.6,0,TAU);x.fill()})}}
 else if(t===1){const c=["#2f6fb0","#b8432f","#3d8f5a","#c9a227"][i%4];x.fillStyle=c;x.fillRect(X,Y,Wd,Ht);x.strokeStyle="rgba(0,0,0,.28)";x.lineWidth=2;
   if(Wd>=Ht){for(let k=8;k<Wd;k+=9){x.beginPath();x.moveTo(X+k,Y+2);x.lineTo(X+k,Y+Ht-2);x.stroke()}}else{for(let k=8;k<Ht;k+=9){x.beginPath();x.moveTo(X+2,Y+k);x.lineTo(X+Wd-2,Y+k);x.stroke()}}
   x.fillStyle="rgba(255,255,255,.16)";x.fillRect(X,Y,Wd,4);x.strokeStyle="#111a";x.lineWidth=3;x.strokeRect(X+1.5,Y+1.5,Wd-3,Ht-3);
   x.fillStyle="rgba(0,0,0,.25)";if(Wd>=Ht)x.fillRect(X+Wd-14,Y+2,12,Ht-4);else x.fillRect(X+2,Y+Ht-14,Wd-4,12);
   x.fillStyle="rgba(255,255,255,.75)";if(Wd>=Ht)x.fillRect(X+20,Y+Ht/2-2,26,4);else x.fillRect(X+Wd/2-2,Y+20,4,26)}
 else if(t===2){x.fillStyle="#8b8f96";x.fillRect(X,Y,Wd,Ht);x.strokeStyle="#5c6068";x.lineWidth=1.5;let row=0;for(let k=0;k<Math.max(Wd,Ht);k+=20){row++}
   if(Wd>=Ht){for(let yy=0;yy<Ht;yy+=20){x.beginPath();x.moveTo(X,Y+yy);x.lineTo(X+Wd,Y+yy);x.stroke();for(let xx=((yy/20)%2)*15;xx<Wd;xx+=30){x.beginPath();x.moveTo(X+xx,Y+yy);x.lineTo(X+xx,Y+Math.min(Ht,yy+20));x.stroke()}}}
   else{for(let yy=0;yy<Ht;yy+=20){x.beginPath();x.moveTo(X,Y+yy);x.lineTo(X+Wd,Y+yy);x.stroke();x.beginPath();x.moveTo(X+((yy/20)%2?10:20),Y+yy);x.lineTo(X+((yy/20)%2?10:20),Y+Math.min(Ht,yy+20));x.stroke()}}
   x.fillStyle="rgba(255,255,255,.12)";x.fillRect(X,Y,Wd,3);x.strokeStyle="#45484e";x.lineWidth=3;x.strokeRect(X+1.5,Y+1.5,Wd-3,Ht-3)}
 else if(t===4){x.fillStyle="#6b7078";x.fillRect(X,Y,Wd,Ht);x.fillStyle="#7e848c";x.fillRect(X+6,Y+6,Wd-12,Ht-12);x.strokeStyle="#ffb000";x.lineWidth=3;x.setLineDash([10,8]);x.strokeRect(X+9,Y+9,Wd-18,Ht-18);x.setLineDash([]);
   x.fillStyle="#3b3f45";[[Wd*.3,Ht*.3],[Wd*.7,Ht*.3],[Wd*.5,Ht*.7]].forEach(q=>{x.beginPath();x.arc(X+q[0],Y+q[1],7,0,TAU);x.fill();x.strokeStyle="#22252a";x.lineWidth=2;x.stroke()});
   x.strokeStyle="#34383e";x.lineWidth=4;x.strokeRect(X+1.5,Y+1.5,Wd-3,Ht-3)}}
function buildMap(){map=document.createElement("canvas");map.width=W;map.height=H;const x=map.getContext("2d"),r=mulberry(7);
 x.fillStyle="#5b7d39";x.fillRect(0,0,W,H);
 for(let i=0;i<260;i++){const px=r()*W,py=r()*H,rad=40+r()*110,k=r();x.fillStyle=k<.4?"rgba(120,160,70,.16)":k<.75?"rgba(50,90,40,.16)":"rgba(150,130,80,.14)";x.beginPath();x.arc(px,py,rad,0,TAU);x.fill()}
 x.lineCap="round";x.lineJoin="round";
 [[[0,430],[500,380],[1000,760],[1600,690],74],[[800,0],[700,400],[900,700],[800,1100],54]].forEach(p=>{
  const pts=p.slice(0,4);const path=()=>{x.beginPath();x.moveTo(pts[0][0],pts[0][1]);x.bezierCurveTo(pts[1][0],pts[1][1],pts[2][0],pts[2][1],pts[3][0],pts[3][1])};
  x.strokeStyle="rgba(80,62,34,.5)";x.lineWidth=p[4]+14;path();x.stroke();x.strokeStyle="#a38a5e";x.lineWidth=p[4];path();x.stroke();x.strokeStyle="rgba(205,184,140,.4)";x.lineWidth=p[4]*.55;path();x.stroke();
  for(let i=0;i<260;i++){const t=r(),u=1-t,bx=u*u*u*pts[0][0]+3*u*u*t*pts[1][0]+3*u*t*t*pts[2][0]+t*t*t*pts[3][0],by=u*u*u*pts[0][1]+3*u*u*t*pts[1][1]+3*u*t*t*pts[2][1]+t*t*t*pts[3][1];x.fillStyle=r()<.5?"rgba(70,55,30,.35)":"rgba(220,200,150,.35)";x.fillRect(bx+(r()-.5)*p[4],by+(r()-.5)*p[4],2,2)}});
 for(let i=0;i<3000;i++){const px=r()*W,py=r()*H,k=r();x.strokeStyle=k<.33?"rgba(35,75,30,.5)":k<.66?"rgba(150,190,90,.45)":"rgba(95,130,55,.5)";x.lineWidth=1;x.beginPath();x.moveTo(px,py);x.lineTo(px+(r()-.5)*4,py-3-r()*4);x.stroke()}
 for(let i=0;i<90;i++){const px=r()*W,py=r()*H,s=2+r()*5;x.fillStyle="rgba(0,0,0,.25)";x.beginPath();x.ellipse(px+2,py+2,s,s*.8,0,0,TAU);x.fill();x.fillStyle=r()<.5?"#8d9096":"#a1a39c";x.beginPath();x.ellipse(px,py,s,s*.8,0,0,TAU);x.fill()}
 for(let i=0;i<140;i++){x.fillStyle=["#ffffff","#ffe14d","#ff7bd0","#9ad0ff"][i%4];x.beginPath();x.arc(r()*W,r()*H,1.6,0,TAU);x.fill()}
 walls.forEach((w,i)=>wallArt(x,w,i));
 trees.forEach(t=>{x.fillStyle="rgba(0,0,0,.28)";x.beginPath();x.ellipse(t[0]+14,t[1]+16,t[2]*.85,t[2]*.75,0,0,TAU);x.fill();x.fillStyle="#4a2f17";x.beginPath();x.arc(t[0],t[1],11,0,TAU);x.fill();x.strokeStyle="#2c1a0a";x.lineWidth=2;x.stroke()});
 x.strokeStyle="#2b1d0d";x.lineWidth=14;x.strokeRect(0,0,W,H);x.fillStyle="#6a4520";
 for(let p=0;p<=W;p+=80){x.fillRect(p-5,0,10,12);x.fillRect(p-5,H-12,10,12)}for(let p=0;p<=H;p+=80){x.fillRect(0,p-5,12,10);x.fillRect(W-12,p-5,12,10)}}
trees.forEach((t,i)=>{t.spr=mkTree(i+3,Math.round(t[2]*2.4))});
buildMap();
/* ---------- QURO'L CHIZISH ---------- */
function drawGun(c,wi,rc){rc=rc||0;c.save();c.translate(-rc,0);
 switch(wi){
 case 0:c.fillStyle="#15171b";c.fillRect(8,-2.6,17,5.2);c.fillStyle="#454b55";c.fillRect(9,-3.4,13,2.2);c.fillStyle="#0c0d10";c.fillRect(25,-1.3,4,2.6);c.fillStyle="#e55";c.fillRect(10,-.4,2,.8);break;
 case 1:c.fillStyle="#262a31";c.fillRect(8,-3.2,22,6.4);c.fillStyle="#454b55";c.fillRect(9,-3.2,19,2);c.fillStyle="#111";c.fillRect(30,-1.3,5,2.6);c.fillStyle="#1b1e23";c.fillRect(2,-2,6,4);c.fillStyle="#e33";c.fillRect(17,-1.6,4,3.2);break;
 case 2:c.fillStyle="#8d5a2a";rr(c,-2,-3.2,11,6.4,2);c.fill();c.fillStyle="#24262b";c.fillRect(8,-3.4,19,6.8);c.fillStyle="#3a3d44";c.fillRect(9,-3.4,17,2);c.fillStyle="#a2712f";c.fillRect(27,-3.6,11,7.2);c.fillStyle="#7e5222";c.fillRect(27,1,11,2.6);c.fillStyle="#16171a";c.fillRect(38,-1.3,7,2.6);c.fillRect(42.5,-3,1.8,6);break;
 case 3:c.fillStyle="#8d5a2a";rr(c,-2,-3.2,11,6.4,2);c.fill();c.fillStyle="#26282d";c.fillRect(8,-3.2,13,6.4);c.fillStyle="#2f3238";c.fillRect(21,-2.2,26,4.4);c.fillStyle="#a2712f";c.fillRect(25,-3.6,11,7.2);c.fillStyle="#0e0e10";c.fillRect(44,-2.6,3,5.2);c.fillStyle="#555b64";c.fillRect(22,-2.2,24,1);break;
 case 4:c.fillStyle="#3f4f2c";rr(c,-5,-3.6,13,7.2,2);c.fill();c.fillStyle="#22252a";c.fillRect(8,-3.2,17,6.4);c.fillStyle="#17181b";c.fillRect(25,-1.5,30,3);c.fillStyle="#2d3036";c.fillRect(12,-2.8,15,5.6);c.fillStyle="#6cf";c.fillRect(26,-2,1.4,4);c.fillStyle="#0b0b0d";c.fillRect(54,-2.3,5,4.6);c.strokeStyle="#33363c";c.lineWidth=1.6;c.beginPath();c.moveTo(42,0);c.lineTo(46,-6);c.moveTo(42,0);c.lineTo(46,6);c.stroke();break}
 c.restore()}
/* ---------- PERSONAJ CHIZISH ---------- */
function drawChar(c,x,y,a,o,s){
 const em=s.em>=0,k=s.em,t=s.emt||0;
 c.save();c.translate(x,y);
 c.fillStyle="rgba(0,0,0,.3)";c.beginPath();c.ellipse(4,7,19,15,0,0,TAU);c.fill();
 let sway=0,bob=0;
 if(em){if(k===0){sway=Math.sin(t*9)*.5;bob=-Math.abs(Math.sin(t*9))*2}else if(k===1){bob=Math.sin(t*30)*1.6}else if(k===3){sway=Math.sin(t*3)*.1}else{sway=Math.sin(t*5)*.14}}
 c.rotate(a+sway);c.translate(0,bob);
 const sw=Math.sin(s.ph||0)*7;
 c.fillStyle=o.pants;c.beginPath();c.ellipse(sw,-7,8.5,5,0,0,TAU);c.fill();c.beginPath();c.ellipse(-sw,7,8.5,5,0,0,TAU);c.fill();
 c.fillStyle=o.boots;c.beginPath();c.ellipse(sw+5,-7,5,4,0,0,TAU);c.fill();c.beginPath();c.ellipse(-sw+5,7,5,4,0,0,TAU);c.fill();
 rr(c,-18,-10,13,20,4);c.fillStyle=o.pack;c.fill();c.strokeStyle="rgba(0,0,0,.4)";c.lineWidth=1.5;c.stroke();c.fillStyle="rgba(255,255,255,.14)";c.fillRect(-16,-8,3,16);c.fillStyle="rgba(0,0,0,.25)";c.fillRect(-9,-4,3,8);
 c.fillStyle=o.top;c.beginPath();c.ellipse(0,0,10,17,0,0,TAU);c.fill();
 c.fillStyle=o.top2;c.beginPath();c.ellipse(-1,-14,5,3.2,0,0,TAU);c.fill();c.beginPath();c.ellipse(-1,14,5,3.2,0,0,TAU);c.fill();
 if(o.vest){rr(c,-6,-12,12,24,4);c.fillStyle=o.vest;c.fill();c.strokeStyle="rgba(0,0,0,.45)";c.lineWidth=1.2;c.stroke();c.fillStyle="rgba(0,0,0,.28)";c.fillRect(0,-9,4,5);c.fillRect(0,4,4,5)}
 if(s.ar>0){c.strokeStyle="rgba(80,170,255,.85)";c.lineWidth=2;c.beginPath();c.ellipse(0,0,11,18,0,0,TAU);c.stroke()}
 if(s.hit>0){c.fillStyle="rgba(255,50,50,"+Math.min(.7,s.hit)+")";c.beginPath();c.ellipse(0,0,12,18,0,0,TAU);c.fill()}
 const rc=s.rc||0;c.lineCap="round";c.strokeStyle=o.top;c.lineWidth=7;
 const hand=(hx,hy)=>{c.fillStyle=o.boots;c.beginPath();c.arc(hx,hy,3.7,0,TAU);c.fill()};
 if(em&&k!==3&&k!==1){const wv=Math.sin(t*10)*5;c.beginPath();c.moveTo(0,13);c.lineTo(9,22+wv);c.moveTo(0,-13);c.lineTo(9,-22-wv);c.stroke();hand(9,22+wv);hand(9,-22-wv)}
 else if(em){c.beginPath();c.moveTo(0,13);c.lineTo(9,6);c.moveTo(0,-13);c.lineTo(9,-6);c.stroke();hand(9,6);hand(9,-6)}
 else{const q=WP[s.w]||WP[0];c.beginPath();c.moveTo(0,13);c.lineTo(12-rc,4);c.moveTo(0,-13);c.lineTo(q.hx-rc,-1.5);c.stroke();drawGun(c,s.w||0,rc);hand(12-rc,4);hand(q.hx-rc,-1.5)}
 c.fillStyle=o.skin;c.beginPath();c.arc(2,0,8.6,0,TAU);c.fill();
 c.beginPath();c.ellipse(1,-8.6,2,2.6,0,0,TAU);c.fill();c.beginPath();c.ellipse(1,8.6,2,2.6,0,0,TAU);c.fill();
 c.fillStyle=o.hair;c.beginPath();c.ellipse(-.5,0,8,8.8,0,0,TAU);c.fill();
 if(o.hat==="cap"){c.fillStyle=o.hatc;c.beginPath();c.ellipse(-1,0,8.6,9.2,0,0,TAU);c.fill();c.fillStyle="rgba(0,0,0,.3)";c.beginPath();c.ellipse(8.5,0,4.6,7,0,0,TAU);c.fill();c.fillStyle=o.hatc;c.beginPath();c.ellipse(8,0,4,6.2,0,0,TAU);c.fill();c.fillStyle="rgba(0,0,0,.35)";c.beginPath();c.arc(-1,0,1.6,0,TAU);c.fill()}
 else if(o.hat==="helmet"){c.fillStyle=o.hatc;c.beginPath();c.arc(0,0,10.6,0,TAU);c.fill();c.strokeStyle="rgba(0,0,0,.4)";c.lineWidth=1.5;c.stroke();c.fillStyle="rgba(0,0,0,.2)";[[-4,3,3],[3,-4,2.6],[4,5,2.2],[-5,-4,2]].forEach(q=>{c.beginPath();c.arc(q[0],q[1],q[2],0,TAU);c.fill()});c.fillStyle="rgba(255,255,255,.22)";c.beginPath();c.ellipse(-2,-3,5,3,-.5,0,TAU);c.fill()}
 else if(o.hat==="band"){c.strokeStyle=o.hatc;c.lineWidth=3;c.beginPath();c.ellipse(0,0,8.4,9,0,0,TAU);c.stroke();c.fillStyle=o.hatc;c.fillRect(-14,1,8,2.4);c.fillRect(-13,-3.4,7,2.4)}
 else if(o.hat==="beanie"){c.fillStyle=o.hatc;c.beginPath();c.arc(-.5,0,9.6,0,TAU);c.fill();c.strokeStyle="rgba(0,0,0,.25)";c.lineWidth=1;c.beginPath();c.arc(-.5,0,6.5,0,TAU);c.stroke();c.beginPath();c.arc(-.5,0,3.5,0,TAU);c.stroke();c.fillStyle="#fff";c.beginPath();c.arc(-1,0,2.6,0,TAU);c.fill()}
 c.restore()}
/* ---------- O'YIN MANTIQI ---------- */
function say(t,n){const d=document.createElement("div");d.textContent=(n?n+": ":"")+t;$("log").appendChild(d);while($("log").children.length>5)$("log").firstChild.remove()}
function big(t){$("big").textContent=t;setTimeout(()=>{if($("big").textContent===t)$("big").textContent=""},1200)}
function kf(a,b,w){const d=document.createElement("div");d.textContent=a+" ▸ "+b+(w?" · "+w:"");$("kf").appendChild(d);while($("kf").children.length>4)$("kf").firstChild.remove();setTimeout(()=>d.remove(),4500)}
function hitWall(x,y,r){for(const w of walls)if(x+r>w[0]&&x-r<w[0]+w[2]&&y+r>w[1]&&y-r<w[1]+w[3])return true;return x<r||y<r||x>W-r||y>H-r}
function mk(x,y,o){return{x,y,a:0,hp:100,ar:0,fire:0,fl:0,ph:0,em:-1,emt:0,hit:0,rc:0,o:o||0,w:0,px:x,py:y,tx:x,ty:y}}
function newRound(){me=mk(200,300+Math.random()*500,myOut);opp=mk(1400,300+Math.random()*500,oppOut);bullets=[];decals=[];t0=performance.now();zone=760;over=false;pause=0;
 meds.forEach(m=>m[2]=0);arms.forEach(m=>m[2]=0);wps.forEach(w=>w[3]=0);pri=-1;slot=0;ammo=[15,0];ro=0;bw=1+(Math.random()*3|0);opp.w=bw;streak=0;
 bot=mode==="bot"?{t:0,sx:1,st:0}:null;$("big").textContent=""}
function resetMatch(){s1=s2=0;newRound()}
function setMode(m){if(m===mode&&run)return;mode=m;if(m==="bot"){do{oppOut=Math.random()*OUT.length|0}while(oppOut===myOut);oname="BOT"}resetMatch();$("on").textContent=oname;$("st").textContent=m==="bot"?"Bot bilan mashq · raqib kutilmoqda (kod: "+code+")":"JONLI DUEL · xona: "+code}
function takeDmg(d){if(me.ar>0){const ab=Math.min(me.ar,d*.6);me.ar-=ab;d-=ab}me.hp-=d}
function shoot(o,mine,spd,dmg,mz){const a=o.a,m=Math.min(mz||20,36);const b={x:o.x+Math.cos(a)*m,y:o.y+Math.sin(a)*m,vx:Math.cos(a)*spd,vy:Math.sin(a)*spd,l:.9,mine,d:dmg,hs:false};bullets.push(b);return b}
function casing(o,w){const n=w.pel>1?2:1;for(let i=0;i<n;i++){const aa=o.a+1.57;fx.push({t:"shell",x:o.x+Math.cos(o.a)*10,y:o.y+Math.sin(o.a)*10,vx:Math.cos(aa)*(90+Math.random()*60),vy:Math.sin(aa)*(90+Math.random()*60),l:1.2,r:Math.random()*6,vr:Math.random()*30-15,dr:4,fade:1.5})}}
function fire(o,w,mine,k,wi){
 const crit=mine&&w.pel===1&&Math.random()<.12;
 for(let i=0;i<w.pel;i++){const sv=o.a;o.a+=(Math.random()-.5)*w.spr*(k||1);const b=shoot(o,mine,w.sp,w.d*(mine?1:.6)*(crit?1.6:1),w.mz);b.l=w.life;b.hs=crit;if(mine&&mode==="online")R.emit("shot",{x:o.x,y:o.y,a:o.a,l:w.life,sp:w.sp,w:wi});o.a=sv}
 o.fl=.06;o.rc=w.rc;if(mine)o.em=-1;casing(o,w);sShot(wi,mine?1:.55);
 if(mine)shake=Math.max(shake,w.pel>1||w.d>40?7:2)}
function blood(x,y,a){for(let i=0;i<9;i++){const aa=a+(Math.random()-.5)*1.4,v=60+Math.random()*140;fx.push({t:"sq",x,y,vx:Math.cos(aa)*v,vy:Math.sin(aa)*v,l:.5,c:Math.random()<.5?"#b01616":"#7a0b0b",s:3+Math.random()*2,dr:3})}
 decals.push({x:x+Math.cos(a)*10,y:y+Math.sin(a)*10,r:5+Math.random()*6,a:Math.random()*3,l:7});if(decals.length>60)decals.shift()}
function sparks(x,y,b){for(let i=0;i<4;i++)fx.push({t:"sq",x,y,vx:-b.vx*.1*Math.random()+(Math.random()-.5)*150,vy:-b.vy*.1*Math.random()+(Math.random()-.5)*150,l:.25,c:"#ffd86b",s:2.4,dr:2})}
function emoteFx(p,i){for(let j=0;j<3;j++)fx.push({t:"txt",ch:EM[i][0],x:p.x+(Math.random()-.5)*34,y:p.y-34,vx:(Math.random()-.5)*40,vy:-50-Math.random()*30,l:1.6,fade:1.2,dr:0})}
function doEmote(i){if(!run||!me||over||pause>0||menuOpen())return;me.em=i;me.emt=0;sEmote();emoteFx(me,i);if(mode==="online")R.emit("emote",{i})}
function menuOpen(){return $("menu").style.display!=="none"}
function reload(){if(ro<=0&&ammo[slot]<WP[cur()].mag){ro=WP[cur()].rl;sRel()}}
function swap(){if(pri>=0){slot^=1;ro=0}}
function hitOpp(b){blood(opp.x,opp.y,Math.atan2(b.vy,b.vx));dmgs.push({x:opp.x,y:opp.y-26,v:Math.round(b.d),l:.9,hs:b.hs});opp.hit=.5;hm=.18;sHit(b.hs);if(mode==="online")R.emit("hit",{d:b.d,hs:b.hs?1:0});else if(bot)opp.hp-=b.d}
function hitMe(b){takeDmg(b.d);me.hit=.6;shake=6;redF=.25;blood(me.x,me.y,Math.atan2(b.vy,b.vx));sHurt()}
function endRound(won){
 if(won){s1++;streak++;xp+=30;try{localStorage.setItem("duel_xp",xp)}catch(e){}big(streak>1?"🔥 "+streak+" KETMA-KET!":"KILL!");kf(name,oname,WP[cur()].n);sKill()}
 else{s2++;streak=0;big("YO‘Q BO‘LDINGIZ");kf(oname,name,"");sDeath()}
 pause=1.4;over=true;shake=14;
 if(s1>=WIN||s2>=WIN){setTimeout(()=>{const w=s1>=WIN;if(w){xp+=50;try{localStorage.setItem("duel_xp",xp)}catch(e){}}$("et").textContent=w?"G‘ALABA!":"MAG‘LUBIYAT";$("ep").textContent=s1+" : "+s2+(w?" · +50 XP":" · keyingi safar albatta!")+" · Daraja "+lvl();$("end").style.display="flex"},1400)}}
function die(){if(over)return;if(mode==="online")R.emit("died",{});endRound(false);if(mode==="bot"){say(["Oson ekan 😎","Yana urinib ko‘r","GG"][Math.random()*3|0],"BOT");if(Math.random()<.7){opp.em=[0,1,4,5][Math.random()*4|0];opp.emt=0;emoteFx(opp,opp.em)}}}
function update(dt){
 const now=(performance.now()-t0)/1000;
 for(const p of [me,opp]){p.fl-=dt;p.rc=Math.max(0,p.rc-dt*45);p.hit=Math.max(0,p.hit-dt*4);if(p.em>=0){p.emt+=dt;if(p.emt>2.6)p.em=-1}}
 fx.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt;if(p.dr){const f=Math.max(0,1-p.dr*dt);p.vx*=f;p.vy*=f}if(p.vr)p.r+=p.vr*dt});fx=fx.filter(p=>p.l>0);
 decals.forEach(d=>d.l-=dt);decals=decals.filter(d=>d.l>0);
 dmgs.forEach(d=>{d.y-=40*dt;d.l-=dt});dmgs=dmgs.filter(d=>d.l>0);hm=Math.max(0,hm-dt);redF=Math.max(0,redF-dt*.6);
 shake=Math.max(0,shake-dt*30);
 if(pause>0){pause-=dt;if(pause<=0&&s1<WIN&&s2<WIN)newRound();return}
 zone=Math.max(200,760-now*6);
 if(Math.hypot(me.x-CX,me.y-CY)>zone)me.hp-=7*dt;
 let dx=(keys.d?1:0)-(keys.a?1:0),dy=(keys.s?1:0)-(keys.w?1:0);
 if(joy.on){dx=joy.x;dy=joy.y}
 const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}
 dashT-=dt;if(dash>0)dash-=dt;
 if(keys[" "]&&dashT<=0&&l>0){dash=.14;dashT=2.5;for(let i=0;i<10;i++)fx.push({t:"sq",x:me.x,y:me.y,vx:(Math.random()-.5)*200,vy:(Math.random()-.5)*200,l:.4,c:"#35e0ff",s:4,dr:2})}
 const sp=dash>0?800:230+Math.min(lvl(),10)*3;
 let nx=me.x+dx*sp*dt,ny=me.y+dy*sp*dt;
 if(!hitWall(nx,me.y,16))me.x=nx;if(!hitWall(me.x,ny,16))me.y=ny;
 me.a=Math.atan2(mouse.y/Z+camY-me.y,mouse.x/Z+camX-me.x);
 me.ph+=Math.hypot(me.x-me.px,me.y-me.py)*.09;me.px=me.x;me.py=me.y;
 me.fire-=dt;if(ro>0){ro-=dt;if(ro<=0)ammo[slot]=WP[cur()].mag}
 {const w=WP[cur()];if(mouse.down&&me.fire<=0&&ro<=0){if(ammo[slot]<=0){ro=w.rl;sRel()}else{me.fire=w.r*(streak>=3?.6:1);ammo[slot]--;fire(me,w,true,1,cur());if(ammo[slot]<=0){ro=w.rl;sRel()}}}}
 meds.forEach(m=>{if(m[2]>0){m[2]-=dt}else if(Math.hypot(me.x-m[0],me.y-m[1])<28&&me.hp<100){me.hp=Math.min(100,me.hp+35);m[2]=12;say("+35 HP");sPick()}});
 arms.forEach(m=>{if(m[2]>0){m[2]-=dt}else if(Math.hypot(me.x-m[0],me.y-m[1])<28&&me.ar<50){me.ar=50;m[2]=20;say("+50 ZIRH");sPick()}});
 wps.forEach(w=>{if(w[3]>0){w[3]-=dt}else if(Math.hypot(me.x-w[0],me.y-w[1])<30){pri=w[2];ammo[1]=WP[pri].mag;slot=1;ro=0;w[3]=15;say(WP[pri].n+" olindi");sPick()}});
 if(mode==="online"){opp.x+=(opp.tx-opp.x)*Math.min(1,dt*14);opp.y+=(opp.ty-opp.y)*Math.min(1,dt*14)}
 else if(bot){
  const d=Math.hypot(me.x-opp.x,me.y-opp.y),ta=Math.atan2(me.y-opp.y,me.x-opp.x);
  opp.a+=Math.atan2(Math.sin(ta-opp.a),Math.cos(ta-opp.a))*Math.min(1,dt*(3+lvl()*.2));
  bot.st-=dt;if(bot.st<=0){bot.st=.6+Math.random();bot.sx=Math.random()<.5?1:-1}
  const f=d>380?1:d<220?-1:0,sp2=150+Math.min(lvl(),10)*4;
  const mx=Math.cos(ta)*f+Math.cos(ta+1.57)*bot.sx*.8,my=Math.sin(ta)*f+Math.sin(ta+1.57)*bot.sx*.8,ml=Math.hypot(mx,my)||1;
  const bx=opp.x+mx/ml*sp2*dt,by=opp.y+my/ml*sp2*dt;if(!hitWall(bx,opp.y,16))opp.x=bx;if(!hitWall(opp.x,by,16))opp.y=by;
  if(Math.hypot(opp.x-CX,opp.y-CY)>zone)opp.hp-=7*dt;
  opp.fire-=dt;if(d<(bw===3?330:560)&&opp.fire<=0){const q=WP[bw];opp.fire=q.r*1.8+Math.random()*.2-Math.min(lvl(),10)*.01;fire(opp,q,false,2.2,bw)}
  if(opp.hp<=0&&!over){endRound(true)}
 }
 opp.ph+=Math.hypot(opp.x-opp.px,opp.y-opp.py)*.09;opp.px=opp.x;opp.py=opp.y;
 for(let i=bullets.length-1;i>=0;i--){const b=bullets[i],n=Math.max(1,Math.ceil(Math.hypot(b.vx,b.vy)*dt/9)),sdt=dt/n;let rm=false;
  for(let s=0;s<n&&!rm;s++){b.x+=b.vx*sdt;b.y+=b.vy*sdt;
   if(hitWall(b.x,b.y,2)){rm=true;sparks(b.x,b.y,b)}
   else if(b.mine&&Math.hypot(b.x-opp.x,b.y-opp.y)<18){rm=true;hitOpp(b)}
   else if(!b.mine&&mode==="bot"&&Math.hypot(b.x-me.x,b.y-me.y)<18){rm=true;hitMe(b)}}
  b.l-=dt;if(b.l<=0)rm=true;if(rm)bullets.splice(i,1)}
 if(me.hp<=0)die();
 $("hp").style.width=Math.max(0,me.hp)+"%";$("hp2").style.width=Math.max(0,opp.hp)+"%";$("ar").style.width=Math.max(0,me.ar*2)+"%";
 $("s1").textContent=s1;$("s2").textContent=s2;
 $("lv").textContent="Daraja "+lvl()+" · XP "+(xp%100)+"/100"+(streak>=3?" · 🔥 OVERDRIVE":"");
 $("dc").textContent=dashT>0?"Dash "+dashT.toFixed(1)+"s":"Dash tayyor";
 $("zt").textContent="Zona: "+Math.round(zone)+" · "+WIN+" kill g‘alaba";
}
function glow(c,col,r){const gr=c.createRadialGradient(0,0,2,0,0,r);gr.addColorStop(0,col+"aa");gr.addColorStop(1,col+"00");c.fillStyle=gr;c.beginPath();c.arc(0,0,r,0,TAU);c.fill()}
function tag(p,nm,col){g.font="bold 12px system-ui,sans-serif";g.textAlign="center";g.lineWidth=3;g.strokeStyle="#000b";g.strokeText(nm,p.x,p.y-40);g.fillStyle=col;g.fillText(nm,p.x,p.y-40);
 g.fillStyle="#000a";g.fillRect(p.x-23,p.y-35,46,7);const h=Math.max(0,p.hp)/100;g.fillStyle=h>.5?"#3dff8a":h>.25?"#ffd23d":"#ff4b4b";g.fillRect(p.x-22,p.y-34,44*h,5);
 if(p.ar>0){g.fillStyle="#000a";g.fillRect(p.x-23,p.y-27,46,4);g.fillStyle="#5fb8ff";g.fillRect(p.x-22,p.y-26,44*Math.min(1,p.ar/50),2)}}
function bubble(p){if(p.em<0)return;const t=p.emt,al=t>2.2?(2.6-t)/.4:1,sc=Math.min(1,t*6);g.save();g.globalAlpha=Math.max(0,al);g.translate(p.x,p.y-66-Math.sin(t*6)*3);g.scale(sc,sc);g.fillStyle="#fffffff2";rr(g,-22,-20,44,38,14);g.fill();g.beginPath();g.moveTo(-5,17);g.lineTo(0,26);g.lineTo(5,17);g.closePath();g.fill();g.font="26px 'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillStyle="#000";g.fillText(EM[p.em][0],0,1);g.restore()}
function draw(){
 const vw=cv.width,vh=cv.height,vww=vw/Z,vhw=vh/Z,T=performance.now();
 g.setTransform(1,0,0,1,0,0);g.fillStyle="#0d0b07";g.fillRect(0,0,vw,vh);
 camX=Math.max(0,Math.min(W-vww,me.x-vww/2));
 camY=Math.max(0,Math.min(H-vhw,me.y-vhw/2));
 if(W<vww)camX=(W-vww)/2;if(H<vhw)camY=(H-vhw)/2;
 g.save();g.scale(Z,Z);g.translate(-camX+(Math.random()-.5)*shake,-camY+(Math.random()-.5)*shake);
 g.drawImage(map,0,0);
 decals.forEach(d=>{g.globalAlpha=Math.min(.55,d.l/6);g.fillStyle="#6b0f0f";g.beginPath();g.ellipse(d.x,d.y,d.r,d.r*.7,d.a,0,TAU);g.fill()});g.globalAlpha=1;
 meds.forEach(m=>{if(m[2]>0)return;g.save();g.translate(m[0],m[1]+Math.sin(T/300+m[0])*2);glow(g,"#3dff8a",28);g.fillStyle="#ffffff";rr(g,-11,-9,22,18,3);g.fill();g.fillStyle="#e23b3b";g.fillRect(-2.5,-7,5,14);g.fillRect(-7,-2.5,14,5);g.restore()});
 arms.forEach(m=>{if(m[2]>0)return;g.save();g.translate(m[0],m[1]+Math.sin(T/300+m[0])*2);glow(g,"#4da3ff",28);g.fillStyle="#4da3ff";g.beginPath();g.moveTo(0,-11);g.lineTo(10,-7);g.lineTo(8,5);g.lineTo(0,12);g.lineTo(-8,5);g.lineTo(-10,-7);g.closePath();g.fill();g.strokeStyle="#fff";g.lineWidth=2;g.stroke();g.restore()});
 wps.forEach(w=>{if(w[3]>0)return;const q=WP[w[2]],by=Math.sin(T/260+w[0])*2;g.save();g.translate(w[0],w[1]+by);glow(g,"#ffd23d",36+Math.sin(T/200)*3);g.restore();g.save();g.translate(w[0]-26,w[1]+by);g.scale(1.1,1.1);drawGun(g,w[2],0);g.restore();g.font="bold 11px sans-serif";g.textAlign="center";g.lineWidth=3;g.strokeStyle="#000b";g.strokeText(q.n,w[0],w[1]-24);g.fillStyle="#fff";g.fillText(q.n,w[0],w[1]-24)});
 fx.forEach(p=>{if(p.t==="txt")return;g.globalAlpha=Math.max(0,Math.min(1,p.l*(p.fade||3)));if(p.t==="shell"){g.save();g.translate(p.x,p.y);g.rotate(p.r);g.fillStyle="#d9b34a";g.fillRect(-3,-1.2,6,2.4);g.restore()}else{g.fillStyle=p.c;const s=p.s||4;g.fillRect(p.x-s/2,p.y-s/2,s,s)}});g.globalAlpha=1;
 bullets.forEach(b=>{const m=Math.hypot(b.vx,b.vy),ux=b.vx/m,uy=b.vy/m,L=m*.035,gr=g.createLinearGradient(b.x-ux*L,b.y-uy*L,b.x,b.y);gr.addColorStop(0,"rgba(255,220,80,0)");gr.addColorStop(1,b.mine?"#fff3a0":"#ffb08a");g.strokeStyle=gr;g.lineWidth=b.hs?3.6:2.4;g.beginPath();g.moveTo(b.x-ux*L,b.y-uy*L);g.lineTo(b.x,b.y);g.stroke()});
 [opp,me].sort((a,b)=>a.y-b.y).forEach(p=>{const isMe=p===me;g.strokeStyle=isMe?"rgba(60,160,255,.7)":"rgba(255,70,60,.7)";g.lineWidth=2.5;g.beginPath();g.arc(p.x,p.y,23,0,TAU);g.stroke();
  drawChar(g,p.x,p.y,p.a,OUT[p.o%OUT.length],{ph:p.ph,rc:p.rc,w:isMe?cur():(p.w||0),em:p.em,emt:p.emt,hit:p.hit,ar:p.ar})});
 [me,opp].forEach(p=>{if(p.fl>0){const wi=p===me?cur():(p.w||0),mz=WP[wi].mz,x0=p.x+Math.cos(p.a)*mz,y0=p.y+Math.sin(p.a)*mz;g.save();g.globalCompositeOperation="lighter";g.translate(x0,y0);const gr=g.createRadialGradient(0,0,2,0,0,70);gr.addColorStop(0,"rgba(255,200,90,.55)");gr.addColorStop(1,"rgba(255,160,40,0)");g.fillStyle=gr;g.beginPath();g.arc(0,0,70,0,TAU);g.fill();g.rotate(p.a);const L=WP[wi].pel>1?28:19;g.fillStyle="#ffe9a0";g.beginPath();g.moveTo(-2,-4.5);g.lineTo(L,0);g.lineTo(-2,4.5);g.closePath();g.fill();g.fillStyle="#ff9a2a";g.beginPath();g.moveTo(-2,-3);g.lineTo(L*.55,-7);g.lineTo(L*.4,0);g.lineTo(L*.55,7);g.lineTo(-2,3);g.closePath();g.fill();g.restore()}});
 trees.forEach(t=>{g.globalAlpha=.74;g.drawImage(t.spr,t[0]-t.spr.width/2+Math.sin(T/900+t[0])*1.5,t[1]-t.spr.height/2)});g.globalAlpha=1;
 g.save();g.beginPath();g.rect(-200,-200,W+400,H+400);g.arc(CX,CY,zone,0,TAU,true);g.fillStyle="rgba(40,90,255,.3)";g.fill("evenodd");g.restore();
 g.strokeStyle="#4da3ff";g.lineWidth=3;g.setLineDash([18,12]);g.lineDashOffset=-T/40;g.beginPath();g.arc(CX,CY,zone,0,TAU);g.stroke();g.setLineDash([]);
 tag(opp,oname,"#ff7b6b");tag(me,name,"#8cc8ff");bubble(opp);bubble(me);
 fx.forEach(p=>{if(p.t!=="txt")return;g.globalAlpha=Math.max(0,Math.min(1,p.l*p.fade));g.font="22px 'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif";g.textAlign="center";g.fillStyle="#fff";g.fillText(p.ch,p.x,p.y)});g.globalAlpha=1;
 dmgs.forEach(d=>{g.globalAlpha=Math.min(1,d.l*2);g.font="bold "+(d.hs?21:16)+"px sans-serif";g.textAlign="center";g.lineWidth=3;g.strokeStyle="#000b";const tx=(d.hs?"💀 ":"")+d.v;g.strokeText(tx,d.x,d.y);g.fillStyle=d.hs?"#ff5b4b":"#ffe14d";g.fillText(tx,d.x,d.y)});g.globalAlpha=1;
 g.restore();
 g.setTransform(1,0,0,1,0,0);
 {const gr=g.createRadialGradient(vw/2,vh/2,Math.min(vw,vh)*.38,vw/2,vh/2,Math.max(vw,vh)*.75);gr.addColorStop(0,"rgba(0,0,0,0)");gr.addColorStop(1,"rgba(0,0,0,.5)");g.fillStyle=gr;g.fillRect(0,0,vw,vh)}
 if(redF>0){g.fillStyle="rgba(255,0,0,"+redF+")";g.fillRect(0,0,vw,vh)}
 if(me.hp<30&&!over){const a=.12+.08*Math.sin(T/160),gr=g.createRadialGradient(vw/2,vh/2,Math.min(vw,vh)*.3,vw/2,vh/2,Math.max(vw,vh)*.7);gr.addColorStop(0,"rgba(255,0,0,0)");gr.addColorStop(1,"rgba(255,0,0,"+(a*3)+")");g.fillStyle=gr;g.fillRect(0,0,vw,vh)}
 {const q=WP[cur()];g.fillStyle="#000b";rr(g,vw/2-112,vh-62,224,50,10);g.fill();g.strokeStyle="#fff2";g.lineWidth=1;g.stroke();
  g.save();g.translate(vw/2-100,vh-37);g.scale(.95,.95);drawGun(g,cur(),0);g.restore();
  g.textAlign="center";g.fillStyle=q.col;g.font="bold 15px sans-serif";g.fillText(q.n,vw/2+32,vh-40);g.fillStyle="#fff";g.font="12px sans-serif";g.fillText(ro>0?"ZARYADLANMOQDA…":ammo[slot]+" / "+q.mag+(pri>=0?"  ·  [Q]":""),vw/2+32,vh-22)}
 if(!("ontouchstart" in window)){g.strokeStyle=hm>0?"#ff4b4b":"#fff";g.lineWidth=2;g.beginPath();g.arc(mouse.x,mouse.y,10,0,TAU);g.moveTo(mouse.x-17,mouse.y);g.lineTo(mouse.x-6,mouse.y);g.moveTo(mouse.x+6,mouse.y);g.lineTo(mouse.x+17,mouse.y);g.stroke();
  if(hm>0){g.beginPath();g.moveTo(mouse.x-8,mouse.y-8);g.lineTo(mouse.x-14,mouse.y-14);g.moveTo(mouse.x+8,mouse.y-8);g.lineTo(mouse.x+14,mouse.y-14);g.moveTo(mouse.x-8,mouse.y+8);g.lineTo(mouse.x-14,mouse.y+14);g.moveTo(mouse.x+8,mouse.y+8);g.lineTo(mouse.x+14,mouse.y+14);g.stroke()}}
 const mx=vw-112,my=64;g.fillStyle="#0009";g.fillRect(mx,my,104,76);g.strokeStyle="#ffd23d";g.lineWidth=2;g.strokeRect(mx,my,104,76);g.strokeStyle="#4da3ff";g.lineWidth=1.5;g.beginPath();g.arc(mx+CX/W*104,my+CY/H*76,zone/W*104,0,TAU);g.stroke();g.fillStyle="#2f8fff";g.fillRect(mx+me.x/W*104-3,my+me.y/H*76-3,6,6);g.fillStyle="#ff3b3b";g.fillRect(mx+opp.x/W*104-3,my+opp.y/H*76-3,6,6);
 if("ontouchstart" in window){g.fillStyle=mouse.down?"#ff9a1fee":"#ff9a1f88";g.beginPath();g.arc(vw-70,vh-90,42,0,TAU);g.fill();g.strokeStyle="#fff";g.lineWidth=3;g.stroke();g.fillStyle="#fff";g.font="bold 14px sans-serif";g.textAlign="center";g.fillText("OT",vw-70,vh-85)}
 if(joy.on){g.strokeStyle="#fff5";g.lineWidth=2;g.beginPath();g.arc(joy.ox,joy.oy,40,0,TAU);g.stroke();g.fillStyle="#fff4";g.beginPath();g.arc(joy.ox+joy.x*40,joy.oy+joy.y*40,18,0,TAU);g.fill()}
}
let last=0;function loop(ts){const dt=Math.min(.05,(ts-last)/1000||0);last=ts;if(run){update(dt);draw()}requestAnimationFrame(loop)}
function rs(){cv.width=innerWidth;cv.height=innerHeight;Z=Math.min(1,Math.max(.6,Math.min(innerWidth/1000,innerHeight/640)))}addEventListener("resize",rs);rs();
addEventListener("keydown",e=>{if(e.target.tagName==="INPUT"){if(e.key==="Enter"&&e.target.id==="ci"){sendChat(e.target.value);e.target.value="";e.target.blur()}return}
 const k=e.key.toLowerCase();if(k.length===1&&"wasd".includes(k))keys[k]=1;if(e.key===" "){keys[" "]=1;e.preventDefault()}
 if(e.key==="1"){slot=0;ro=0}if(e.key==="2"&&pri>=0){slot=1;ro=0}if(k==="q")swap();if(k==="r")reload();if(k==="m")mute=!mute;
 const ei="zxcvbn".indexOf(k);if(k.length===1&&ei>=0)doEmote(ei);
 if(e.key==="Enter")$("ci").focus()});
addEventListener("keyup",e=>{const k=e.key.toLowerCase();keys[k]=0;if(e.key===" ")keys[" "]=0});
addEventListener("blur",()=>{for(const k in keys)keys[k]=0;mouse.down=false});
cv.addEventListener("contextmenu",e=>e.preventDefault());
cv.addEventListener("mousemove",e=>{mouse.x=e.clientX;mouse.y=e.clientY});
cv.addEventListener("mousedown",e=>{mouse.x=e.clientX;mouse.y=e.clientY;mouse.down=true});addEventListener("mouseup",()=>mouse.down=false);
cv.addEventListener("touchstart",e=>{for(const t of e.changedTouches){if(t.clientX<innerWidth/2){joy.on=true;joy.id=t.identifier;joy.ox=t.clientX;joy.oy=t.clientY;joy.x=joy.y=0}else{mouse.id=t.identifier;mouse.x=t.clientX;mouse.y=t.clientY;mouse.down=true}}},{passive:true});
cv.addEventListener("touchmove",e=>{for(const t of e.changedTouches){if(t.identifier===joy.id){const dx=t.clientX-joy.ox,dy=t.clientY-joy.oy,l=Math.max(40,Math.hypot(dx,dy));joy.x=dx/l;joy.y=dy/l}else if(t.identifier===mouse.id){mouse.x=t.clientX;mouse.y=t.clientY}}},{passive:true});
cv.addEventListener("touchend",e=>{for(const t of e.changedTouches){if(t.identifier===joy.id){joy.on=false;joy.x=joy.y=0}if(t.identifier===mouse.id)mouse.down=false}},{passive:true});
$("bd").onclick=()=>{keys[" "]=1;setTimeout(()=>keys[" "]=0,150)};$("br").onclick=reload;$("bq").onclick=swap;
function sendChat(t){t=t.trim();if(!t)return;say(t,name);if(mode==="online")R.emit("chat",{t,n:name});else setTimeout(()=>say(["Ha, ko‘ramiz 😏","Tayyormisan?","🔥"][Math.random()*3|0],"BOT"),700)}
EM.forEach((e,i)=>{const b=document.createElement("button");b.textContent=e[0];b.title=e[1];b.innerHTML=e[0]+"<small>"+"ZXCVBN"[i]+"</small>";b.onclick=()=>doEmote(i);$("em").appendChild(b)});
function drawPrev(i){const c=$("o"+i).getContext("2d");c.clearRect(0,0,72,72);c.save();c.translate(36,38);c.scale(1.2,1.2);drawChar(c,0,0,-1.15,OUT[i],{ph:0,rc:0,w:[0,2,3,1,4,2][i],em:-1,emt:0,hit:0,ar:0});c.restore()}
OUT.forEach((o,i)=>{const d=document.createElement("div");d.className="ov"+(i===myOut?" sel":"");d.innerHTML='<canvas id="o'+i+'" width="72" height="72"></canvas><span>'+o.n+'</span>';d.onclick=()=>{myOut=i;try{localStorage.setItem("duel_out",i)}catch(e){}document.querySelectorAll(".ov").forEach((x,j)=>x.classList.toggle("sel",j===i))};$("outs").appendChild(d);drawPrev(i)});
async function connect(){
 try{const room=await claude.use("room");if(!room)return;R=room.join?await room.join("duel-"+code):room;
  R.on("shot",m=>{if(m.isMe||mode!=="online")return;const d=m.data,wi=Math.max(0,Math.min(4,d.w|0)),o={x:d.x,y:d.y,a:d.a};const b=shoot(o,false,d.sp||720,0,WP[wi].mz);b.l=d.l||.9;opp.fl=.06;opp.rc=WP[wi].rc;casing(opp,WP[wi]);sShot(wi,.55)});
  R.on("hit",m=>{if(m.isMe||mode!=="online"||over)return;hitMe({d:m.data.d,vx:opp.x-me.x,vy:opp.y-me.y})});
  R.on("died",m=>{if(m.isMe||mode!=="online"||over)return;endRound(true)});
  R.on("emote",m=>{if(m.isMe||mode!=="online")return;const i=m.data.i|0;if(i>=0&&i<EM.length){opp.em=i;opp.emt=0;emoteFx(opp,i)}});
  R.on("chat",m=>{if(!m.isMe)say(String(m.data.t).slice(0,80),String(m.data.n).slice(0,12))});
  R.onPeers(()=>{const o=R.peers().filter(p=>!p.isMe&&p.kind==="viewer");if(o.length){const p=o[0].presence;if(p&&typeof p.x==="number"){opp.tx=p.x;opp.ty=p.y;opp.a=p.a;opp.hp=p.hp;opp.ar=p.ar||0;opp.w=p.w|0;opp.o=oppOut=((p.o|0)%OUT.length+OUT.length)%OUT.length;oname=String(p.n||"Raqib").slice(0,12);$("on").textContent=oname}if(mode!=="online")setMode("online")}else if(mode==="online")setMode("bot")});
  setInterval(()=>{if(run&&me)R.presence({x:Math.round(me.x),y:Math.round(me.y),a:+me.a.toFixed(2),hp:Math.round(me.hp),ar:Math.round(me.ar),n:name,w:cur(),o:myOut})},50);
 }catch(e){}
}
function start(){au();name=($("nick").value.trim()||"Jangchi").slice(0,12);code=($("code").value.trim()||String(1000+Math.random()*9000|0)).slice(0,10).replace(/[^a-z0-9_-]/gi,"");
 $("nm").textContent=name;$("menu").style.display="none";run=true;mode="";setMode("bot");connect()}
$("go").onclick=start;$("re").onclick=()=>{$("end").style.display="none";resetMatch()};
me=mk(200,550,myOut);opp=mk(1400,550,oppOut);requestAnimationFrame(loop);
