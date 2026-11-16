const $=id=>document.getElementById(id),cv=$("c"),g=cv.getContext("2d");
const W=1600,H=1100,CX=800,CY=550,WIN=5;
const walls=[[300,250,40,260],[1260,590,40,260],[700,150,200,40],[700,910,200,40],[480,520,120,40],[1000,540,120,40],[760,500,80,100],[200,800,220,40],[1180,260,220,40]];
const meds=[[400,900,0],[1200,200,0],[800,820,0],[800,280,0]];
let name="Siz",code="",R=null,mode="bot",run=false,over=false;
let me,opp,bullets=[],fx=[],bot=null,s1=0,s2=0,streak=0,t0=0,zone=760,shake=0,pause=0,dash=0,dashT=0;
const WP=[{n:"PISTOLET",d:12,r:.3,sp:650,spr:.03,mag:15,rl:1.2,pel:1,life:.8,len:16,t:4,col:"#aab"},{n:"SMG",d:8,r:.075,sp:700,spr:.14,mag:30,rl:1.5,pel:1,life:.7,len:22,t:5,col:"#7ad"},{n:"AVTOMAT",d:14,r:.13,sp:760,spr:.06,mag:30,rl:1.8,pel:1,life:.9,len:30,t:6,col:"#fb4"},{n:"DROBOVIK",d:9,r:.8,sp:650,spr:.3,mag:5,rl:2,pel:6,life:.45,len:26,t:7,col:"#f84"},{n:"SNAYPER",d:55,r:1.1,sp:1400,spr:0,mag:5,rl:2.2,pel:1,life:1.2,len:42,t:5,col:"#7f7"}];
const wps=[[300,700,1,0],[1300,320,2,0],[800,100,3,0],[800,1000,4,0]];
let pri=-1,ammo=[15,0],ro=0,slot=0,dmgs=[],redF=0,bw=2;
function cur(){return slot&&pri>=0?pri:0}
function fire(o,w,mine,k){for(let i=0;i<w.pel;i++){const sv=o.a;o.a+=(Math.random()-.5)*w.spr*(k||1);const b=shoot(o,mine,w.sp,w.d*(mine?1:.6));b.l=w.life;if(mine&&mode==="online")R.emit("shot",{x:o.x,y:o.y,a:o.a,l:w.life,sp:w.sp});o.a=sv}o.fl=.06;if(mine)shake=Math.max(shake,w.pel>1||w.d>40?7:2)}
let xp=0;try{xp=+localStorage.getItem("duel_xp")||0}catch(e){}
const keys={},mouse={x:0,y:0,down:false},joy={on:false,x:0,y:0,ox:0,oy:0};
const lvl=()=>Math.floor(xp/100)+1;
function say(t,n){const d=document.createElement("div");d.textContent=(n?n+": ":"")+t;$("log").appendChild(d);while($("log").children.length>5)$("log").firstChild.remove()}
function big(t){$("big").textContent=t;setTimeout(()=>{if($("big").textContent===t)$("big").textContent=""},1200)}
function hitWall(x,y,r){for(const w of walls)if(x+r>w[0]&&x-r<w[0]+w[2]&&y+r>w[1]&&y-r<w[1]+w[3])return true;return x<r||y<r||x>W-r||y>H-r}
function mk(x,y){return{x,y,a:0,hp:100,fire:0}}
function newRound(){me=mk(200,300+Math.random()*500);opp=mk(1400,300+Math.random()*500);opp.tx=opp.x;opp.ty=opp.y;bullets=[];t0=performance.now();zone=760;over=false;pause=0;meds.forEach(m=>m[2]=0);wps.forEach(w=>w[3]=0);pri=-1;slot=0;ammo=[15,0];ro=0;bw=1+(Math.random()*3|0);opp.w=bw;streak=0;
 bot=mode==="bot"?{t:0,sx:1,st:0}:null;$("big").textContent=""}
function resetMatch(){s1=s2=0;newRound()}
function setMode(m){if(m===mode&&run)return;mode=m;resetMatch();$("on").textContent=m==="bot"?"BOT":"Raqib";$("st").textContent=m==="bot"?"Bot bilan mashq · raqib kutilmoqda (kod: "+code+")":"JONLI DUEL · xona: "+code}
function shoot(o,mine,spd,dmg){const a=o.a;const b={x:o.x+Math.cos(a)*20,y:o.y+Math.sin(a)*20,vx:Math.cos(a)*spd,vy:Math.sin(a)*spd,l:.9,mine,d:dmg};bullets.push(b);return b}
function endRound(won){
 if(won){s1++;streak++;xp+=30;try{localStorage.setItem("duel_xp",xp)}catch(e){}big(streak>1?"🔥 "+streak+" KETMA-KET!":"KILL!")}else{s2++;streak=0;big("YO‘Q BO‘LDINGIZ")}
 pause=1.4;over=true;shake=14;
 if(s1>=WIN||s2>=WIN){setTimeout(()=>{const w=s1>=WIN;if(w){xp+=50;try{localStorage.setItem("duel_xp",xp)}catch(e){}}$("et").textContent=w?"G‘ALABA!":"MAG‘LUBIYAT";$("ep").textContent=s1+" : "+s2+(w?" · +50 XP":" · keyingi safar albatta!")+" · Daraja "+lvl();$("end").style.display="flex"},1400)}
}
function die(){if(over)return;if(mode==="online")R.emit("died",{});endRound(false);if(mode==="bot")say(["Oson ekan 😎","Yana urinib ko‘r","GG"][Math.random()*3|0],"BOT")}
function update(dt){
 const now=(performance.now()-t0)/1000;
 if(pause>0){pause-=dt;if(pause<=0&&s1<WIN&&s2<WIN)newRound();return}
 // zone
 zone=Math.max(200,760-now*6);
 if(Math.hypot(me.x-CX,me.y-CY)>zone)me.hp-=7*dt;
 // move
 let dx=(keys.d?1:0)-(keys.a?1:0),dy=(keys.s?1:0)-(keys.w?1:0);
 if(joy.on){dx=joy.x;dy=joy.y}
 const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}
 dashT-=dt;if(dash>0)dash-=dt;
 if(keys[" "]&&dashT<=0&&l>0){dash=.14;dashT=2.5;for(let i=0;i<8;i++)fx.push({x:me.x,y:me.y,vx:(Math.random()-.5)*200,vy:(Math.random()-.5)*200,l:.4,c:"#35e0ff"})}
 const sp=dash>0?800:230+Math.min(lvl(),10)*3;
 let nx=me.x+dx*sp*dt,ny=me.y+dy*sp*dt;
 if(!hitWall(nx,me.y,16))me.x=nx;if(!hitWall(me.x,ny,16))me.y=ny;
 me.a=Math.atan2(mouse.y+camY-me.y,mouse.x+camX-me.x);
 me.fire-=dt;if(ro>0){ro-=dt;if(ro<=0)ammo[slot]=WP[cur()].mag}
 {const w=WP[cur()];if(mouse.down&&me.fire<=0&&ro<=0){if(ammo[slot]<=0)ro=w.rl;else{me.fire=w.r*(streak>=3?.6:1);ammo[slot]--;fire(me,w,true,1);if(ammo[slot]<=0)ro=w.rl}}}
 // meds
 meds.forEach(m=>{if(m[2]>0){m[2]-=dt}else if(Math.hypot(me.x-m[0],me.y-m[1])<28&&me.hp<100){me.hp=Math.min(100,me.hp+35);m[2]=12;say("+35 HP")}});
 wps.forEach(w=>{if(w[3]>0){w[3]-=dt}else if(Math.hypot(me.x-w[0],me.y-w[1])<30){pri=w[2];ammo[1]=WP[pri].mag;slot=1;ro=0;w[3]=15;say(WP[pri].n+" olindi")}});
 // opponent
 if(mode==="online"){opp.x+=(opp.tx-opp.x)*Math.min(1,dt*14);opp.y+=(opp.ty-opp.y)*Math.min(1,dt*14)}
 else if(bot){
  const d=Math.hypot(me.x-opp.x,me.y-opp.y),ta=Math.atan2(me.y-opp.y,me.x-opp.x);
  opp.a+=Math.atan2(Math.sin(ta-opp.a),Math.cos(ta-opp.a))*Math.min(1,dt*(3+lvl()*.2));
  bot.st-=dt;if(bot.st<=0){bot.st=.6+Math.random();bot.sx=Math.random()<.5?1:-1}
  const f=d>380?1:d<220?-1:0,sp2=150+Math.min(lvl(),10)*4;
  const mx=Math.cos(ta)*f+Math.cos(ta+1.57)*bot.sx*.8,my=Math.sin(ta)*f+Math.sin(ta+1.57)*bot.sx*.8,ml=Math.hypot(mx,my)||1;
  const bx=opp.x+mx/ml*sp2*dt,by=opp.y+my/ml*sp2*dt;if(!hitWall(bx,opp.y,16))opp.x=bx;if(!hitWall(opp.x,by,16))opp.y=by;
  if(Math.hypot(opp.x-CX,opp.y-CY)>zone)opp.hp-=7*dt;
  opp.fire-=dt;if(d<(bw===3?330:560)&&opp.fire<=0){const q=WP[bw];opp.fire=q.r*1.8+Math.random()*.2-Math.min(lvl(),10)*.01;fire(opp,q,false,2.2)}
  if(opp.hp<=0&&!over){endRound(true)}
 }
 // bullets
 for(let i=bullets.length-1;i>=0;i--){const b=bullets[i];b.x+=b.vx*dt;b.y+=b.vy*dt;b.l-=dt;let rm=b.l<=0||hitWall(b.x,b.y,2);
  if(!rm&&b.mine&&Math.hypot(b.x-opp.x,b.y-opp.y)<18){rm=true;fx.push({x:b.x,y:b.y,vx:0,vy:0,l:.2,c:"#fff"});dmgs.push({x:opp.x,y:opp.y-24,v:Math.round(b.d),l:.8});if(mode==="online")R.emit("hit",{d:b.d});else if(bot)opp.hp-=b.d}
  if(!rm&&!b.mine&&mode==="bot"&&Math.hypot(b.x-me.x,b.y-me.y)<18){rm=true;me.hp-=b.d;shake=6;redF=.25}
  if(rm){bullets.splice(i,1)}}
 fx.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt});fx=fx.filter(p=>p.l>0);
 if(me.hp<=0)die();
 shake=Math.max(0,shake-dt*30);
 $("hp").style.width=Math.max(0,me.hp)+"%";$("hp2").style.width=Math.max(0,opp.hp)+"%";
 $("s1").textContent=s1;$("s2").textContent=s2;
 $("lv").textContent="Daraja "+lvl()+" · XP "+(xp%100)+"/100"+(streak>=3?" · 🔥 OVERDRIVE":"");
 $("dc").textContent=dashT>0?"Dash "+dashT.toFixed(1)+"s":"Dash tayyor";
 $("zt").textContent="Zona: "+Math.round(zone)+" · "+WIN+" kill g‘alaba";
}
let camX=0,camY=0;
function draw(){
 const vw=cv.width,vh=cv.height;g.fillStyle="#14110c";g.fillRect(0,0,vw,vh);
 camX=Math.max(0,Math.min(W-vw,me.x-vw/2));camY=Math.max(0,Math.min(H-vh,me.y-vh/2));
 if(W<vw)camX=(W-vw)/2;if(H<vh)camY=(H-vh)/2;
 g.save();g.translate(-camX+(Math.random()-.5)*shake,-camY+(Math.random()-.5)*shake);
 g.fillStyle="#5f7f3a";g.fillRect(0,0,W,H);
 for(let i=0;i<150;i++){const px=(Math.sin(i*12.9)*.5+.5)*W,py=(Math.cos(i*7.3)*.5+.5)*H,r=30+(i%5)*14;g.fillStyle=i%3?"#6c8c42":"#b9a269";g.globalAlpha=.55;g.beginPath();g.arc(px,py,r,0,7);g.fill()}g.globalAlpha=1;
 g.strokeStyle="#00000018";g.lineWidth=1;for(let x=0;x<=W;x+=100){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke()}for(let y=0;y<=H;y+=100){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
 g.strokeStyle="#3a2a14";g.lineWidth=6;g.strokeRect(0,0,W,H);
 // zone danger
 g.save();g.beginPath();g.rect(0,0,W,H);g.arc(CX,CY,zone,0,7,true);g.fillStyle="#3a6bff40";g.fill("evenodd");g.restore();
 g.strokeStyle="#4da3ff";g.lineWidth=3;g.beginPath();g.arc(CX,CY,zone,0,7);g.stroke();
 walls.forEach(w=>{g.fillStyle="#00000030";g.fillRect(w[0]+6,w[1]+6,w[2],w[3]);g.fillStyle="#a9743a";g.fillRect(w[0],w[1],w[2],w[3]);g.strokeStyle="#5b3a1a";g.lineWidth=3;g.strokeRect(w[0],w[1],w[2],w[3]);g.lineWidth=1.5;g.beginPath();g.moveTo(w[0],w[1]);g.lineTo(w[0]+w[2],w[1]+w[3]);g.moveTo(w[0]+w[2],w[1]);g.lineTo(w[0],w[1]+w[3]);g.stroke()});
 meds.forEach(m=>{if(m[2]<=0){g.fillStyle="#3dff8a";g.fillRect(m[0]-10,m[1]-3,20,6);g.fillRect(m[0]-3,m[1]-10,6,20)}});
 wps.forEach(w=>{if(w[3]<=0){const q=WP[w[2]];g.fillStyle="#ffd23d33";g.beginPath();g.arc(w[0],w[1],26+Math.sin(performance.now()/200)*3,0,7);g.fill();g.fillStyle=q.col;g.fillRect(w[0]-q.len/2,w[1]-3,q.len,q.t);g.fillStyle="#fff";g.font="bold 11px sans-serif";g.textAlign="center";g.fillText(q.n,w[0],w[1]-18)}});
 bullets.forEach(b=>{g.strokeStyle=b.mine?"#ffe14d":"#ff8a5b";g.lineWidth=3;g.beginPath();g.moveTo(b.x,b.y);g.lineTo(b.x-b.vx*.03,b.y-b.vy*.03);g.stroke()});
 fx.forEach(p=>{g.globalAlpha=Math.max(0,p.l*3);g.fillStyle=p.c;g.fillRect(p.x-2,p.y-2,4,4)});g.globalAlpha=1;
 [[opp,"#d9402f"],[me,"#2f8fff"]].forEach(([p,c])=>{g.save();g.translate(p.x,p.y);g.rotate(p.a);g.fillStyle="#0005";g.beginPath();g.ellipse(2,5,18,15,0,0,7);g.fill();g.fillStyle="#2b2b2b";g.fillRect(-20,-9,10,18);g.fillStyle=c;g.beginPath();g.ellipse(0,0,12,17,0,0,7);g.fill();const wl=WP[p===me?cur():(p.w||2)];g.fillStyle=wl.col;g.fillRect(6,3,wl.len,wl.t);if(p.fl>0){p.fl-=.016;g.fillStyle="#ffd23d";g.beginPath();g.arc(8+wl.len,5,9,0,7);g.fill()}g.fillStyle="#e8c39a";g.beginPath();g.arc(8,6,4,0,7);g.fill();g.fillStyle="#4b5b2a";g.beginPath();g.arc(0,0,10,0,7);g.fill();g.fillStyle="#ffffff55";g.beginPath();g.arc(-2,-3,4,0,7);g.fill();g.restore();
  g.fillStyle="#0008";g.fillRect(p.x-18,p.y-28,36,5);g.fillStyle="#3dff8a";g.fillRect(p.x-18,p.y-28,36*Math.max(0,p.hp)/100,5)});
 g.restore();
 dmgs.forEach(d=>{d.y-=.6;d.l-=.016;g.fillStyle="#ffe14d";g.font="bold 17px sans-serif";g.textAlign="center";g.fillText(d.v,d.x-camX,d.y-camY)});dmgs=dmgs.filter(d=>d.l>0);
 if(redF>0){g.fillStyle="rgba(255,0,0,"+redF+")";g.fillRect(0,0,vw,vh);redF-=.01}
 {const q=WP[cur()];g.textAlign="center";g.fillStyle="#000a";g.fillRect(vw/2-100,vh-56,200,44);g.fillStyle=q.col;g.font="bold 15px sans-serif";g.fillText(q.n,vw/2,vh-37);g.fillStyle="#fff";g.font="12px sans-serif";g.fillText(ro>0?"ZARYADLANMOQDA…":ammo[slot]+" / "+q.mag+(pri>=0?"  ·  [Q] almashtirish":""),vw/2,vh-20)}
 if(!("ontouchstart" in window)){g.strokeStyle="#fff";g.lineWidth=2;g.beginPath();g.arc(mouse.x,mouse.y,10,0,7);g.moveTo(mouse.x-17,mouse.y);g.lineTo(mouse.x-6,mouse.y);g.moveTo(mouse.x+6,mouse.y);g.lineTo(mouse.x+17,mouse.y);g.stroke()}
 const mx=vw-112,my=64;g.fillStyle="#0009";g.fillRect(mx,my,104,76);g.strokeStyle="#ffd23d";g.lineWidth=2;g.strokeRect(mx,my,104,76);g.strokeStyle="#4da3ff";g.beginPath();g.arc(mx+CX/W*104,my+CY/H*76,zone/W*104,0,7);g.stroke();g.fillStyle="#2f8fff";g.fillRect(mx+me.x/W*104-3,my+me.y/H*76-3,6,6);g.fillStyle="#ff3b3b";g.fillRect(mx+opp.x/W*104-3,my+opp.y/H*76-3,6,6);
 if("ontouchstart" in window){g.fillStyle=mouse.down?"#ff9a1fee":"#ff9a1f88";g.beginPath();g.arc(vw-70,vh-90,42,0,7);g.fill();g.strokeStyle="#fff";g.lineWidth=3;g.stroke();g.fillStyle="#fff";g.font="bold 14px sans-serif";g.textAlign="center";g.fillText("OT",vw-70,vh-85)}
 if(joy.on){g.strokeStyle="#fff5";g.beginPath();g.arc(joy.ox,joy.oy,40,0,7);g.stroke();g.fillStyle="#fff4";g.beginPath();g.arc(joy.ox+joy.x*40,joy.oy+joy.y*40,18,0,7);g.fill()}
}
let last=0;function loop(ts){const dt=Math.min(.05,(ts-last)/1000||0);last=ts;if(run){update(dt);draw()}requestAnimationFrame(loop)}
function rs(){cv.width=innerWidth;cv.height=innerHeight}addEventListener("resize",rs);rs();
addEventListener("keydown",e=>{if(e.target.tagName==="INPUT"){if(e.key==="Enter"&&e.target.id==="ci"){sendChat(e.target.value);e.target.value="";e.target.blur()}return}
 const k=e.key.toLowerCase();if("wasd".includes(k)&&k.length===1)keys[k]=1;if(e.key===" "){keys[" "]=1;e.preventDefault()}if(e.key==="1"){slot=0;ro=0}if(e.key==="2"&&pri>=0){slot=1;ro=0}if(k==="q"&&pri>=0){slot^=1;ro=0}if(k==="r"&&ro<=0&&ammo[slot]<WP[cur()].mag)ro=WP[cur()].rl;if(e.key==="Enter")$("ci").focus()});
addEventListener("keyup",e=>{const k=e.key.toLowerCase();keys[k]=0;if(e.key===" ")keys[" "]=0});
cv.addEventListener("mousemove",e=>{mouse.x=e.clientX;mouse.y=e.clientY});
cv.addEventListener("mousedown",e=>{mouse.x=e.clientX;mouse.y=e.clientY;mouse.down=true});addEventListener("mouseup",()=>mouse.down=false);
cv.addEventListener("touchstart",e=>{for(const t of e.changedTouches){if(t.clientX<innerWidth/2){joy.on=true;joy.id=t.identifier;joy.ox=t.clientX;joy.oy=t.clientY;joy.x=joy.y=0}else{mouse.id=t.identifier;mouse.x=t.clientX;mouse.y=t.clientY;mouse.down=true}}},{passive:true});
cv.addEventListener("touchmove",e=>{for(const t of e.changedTouches){if(t.identifier===joy.id){const dx=t.clientX-joy.ox,dy=t.clientY-joy.oy,l=Math.max(40,Math.hypot(dx,dy));joy.x=dx/l;joy.y=dy/l}else if(t.identifier===mouse.id){mouse.x=t.clientX;mouse.y=t.clientY}}},{passive:true});
cv.addEventListener("touchend",e=>{for(const t of e.changedTouches){if(t.identifier===joy.id){joy.on=false;joy.x=joy.y=0}if(t.identifier===mouse.id)mouse.down=false}},{passive:true});
function sendChat(t){t=t.trim();if(!t)return;say(t,name);if(mode==="online")R.emit("chat",{t,n:name});else setTimeout(()=>say(["Ha, ko‘ramiz 😏","Tayyormisan?","🔥"][Math.random()*3|0],"BOT"),700)}
document.querySelectorAll("#em button").forEach(b=>b.onclick=()=>sendChat(b.textContent));
function connect(){/* onlayn rejim yo'q: faqat bot */}
function start(){name=($("nick").value.trim()||"Jangchi").slice(0,12);
 $("nm").textContent=name;$("menu").style.display="none";run=true;mode="";setMode("bot");connect()}
$("go").onclick=start;$("re").onclick=()=>{$("end").style.display="none";resetMatch()};
me=mk(200,550);opp=mk(1400,550);requestAnimationFrame(loop);
