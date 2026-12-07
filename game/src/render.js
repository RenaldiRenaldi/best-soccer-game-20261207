import { COLORS as C, RIVALS, clamp } from './config.js';
export function project(x,y,z=0){const depth=.82+.18*y/480;return {x:640+(x-500)*1.08*depth,y:310+y*.76-z};}
function path(c,points,fill,stroke=null,width=2){c.beginPath();points.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}}
function line(c,x,y,xx,yy,color,width=2){c.beginPath();c.moveTo(x,y);c.lineTo(xx,yy);c.strokeStyle=color;c.lineWidth=width;c.stroke();}
function rect(c,x,y,w,h,color,r=0){c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();}
function circle(c,x,y,r,color){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill();}
function text(c,t,x,y,size=20,color=C.chalk,align='left',weight=700){c.font=`${weight} ${size}px Arial, sans-serif`;c.fillStyle=color;c.textAlign=align;c.fillText(t,x,y);}
function fieldLine(c,a,b,color=C.chalk,width=3){const p=project(...a),q=project(...b);line(c,p.x,p.y,q.x,q.y,color,width);}
function fieldBox(c,x,y,w,h){const pts=[[x,y],[x+w,y],[x+w,y+h],[x,y+h]].map(p=>{const q=project(...p);return[q.x,q.y];});path(c,pts,null,'#fff4dad9',3);}
export function paintSunset(c,w){
  const sky=c.createLinearGradient(0,0,0,310);sky.addColorStop(0,C.purple);sky.addColorStop(.48,'#ce438d');sky.addColorStop(1,C.orange);
  rect(c,0,0,1280,800,sky);
  const glow=c.createRadialGradient(640,235,25,640,235,250);glow.addColorStop(0,'#ffce7955');glow.addColorStop(1,'#ffce7900');rect(c,320,0,640,320,glow);
  circle(c,640,236,71,'#FFD28A');
  for(let i=0;i<5;i++)rect(c,565,259+i*7,150,2+i,'#fa8660');
  path(c,[[0,268],[290,263],[500,269],[830,263],[1280,268],[1280,337],[0,337]],'#3d2558');
  for(let i=0;i<12;i++){const x=90+(i*127)%1100;line(c,x,282+(i%4)*9,x+28+i*4,282+(i%4)*9,'#dc79a34d',2);}
  path(c,[[0,326],[330,311],[900,316],[1280,325],[1280,800],[0,800]],'#b88c5d');
  path(c,[[0,343],[330,327],[900,329],[1280,344],[1280,800],[0,800]],'#dcb56e');
  // Irregular distant dunes and sea foam break the horizon without hiding the court.
  c.strokeStyle='#f9d59c88';c.lineWidth=3;c.beginPath();c.moveTo(0,322);c.bezierCurveTo(330,306,930,313,1280,324);c.stroke();
  drawPalm(c,50,363,1.05,-1);drawPalm(c,1227,363,1.12,1);
  drawPalm(c,132,301,.62,-1);drawPalm(c,1156,301,.65,1);
  drawLights(c);drawCrowd(c,w);
}
function drawPalm(c,x,y,s,flip){
  c.save();c.translate(x,y);c.scale(s*flip,s);
  path(c,[[-7,0],[7,0],[23,-141],[14,-148]],'#32233d');
  for(let i=0;i<5;i++)line(c,0,-i*25,17,-i*25-4,'#644050',3);
  for(let i=0;i<7;i++){
    const a=-Math.PI+i*.47,xx=17+Math.cos(a)*91,yy=-148+Math.sin(a)*40;
    c.beginPath();c.moveTo(17,-148);c.quadraticCurveTo(xx,-204,xx,yy+32);c.quadraticCurveTo((xx+17)/2,-153,17,-148);c.fillStyle='#32233d';c.fill();
  }c.restore();
}
function drawLights(c){
  for(const x of [190,1090]){line(c,x,305,x,173,'#64405b',8);line(c,x-5,305,x-5,175,'#e4ad6c',2);}
  c.beginPath();c.moveTo(190,176);c.quadraticCurveTo(640,273,1090,176);c.strokeStyle='#38223f';c.lineWidth=3;c.stroke();
  for(let i=0;i<19;i++){
    const t=i/18,x=190+900*t,y=176+194*t*(1-t);
    line(c,x,y,x,y+9,'#37223d',2);circle(c,x,y+12,5,'#ffe4a1');
    const g=c.createRadialGradient(x,y+12,1,x,y+12,15);g.addColorStop(0,'#ffdc8b66');g.addColorStop(1,'#ffdc8b00');circle(c,x,y+12,15,g);
  }
}
function drawCrowd(c,w){
  for(let i=0;i<36;i++){
    const x=175+i*26.5,y=305+(i%3)*3-(w.celebration>0?Math.abs(Math.sin(w.elapsed*12+i))*17:Math.sin(w.elapsed*2+i)*1.5);
    const h=13+(i*7)%8;circle(c,x,y-h,5,'#422a49');
    path(c,[[x-6,y-h+4],[x+5,y-h+4],[x+8,y+9],[x-8,y+9]],'#422a49');
    if(w.celebration>0||i%5===0){line(c,x-4,y-h+8,x-13,y-h-5,'#422a49',4);line(c,x+4,y-h+8,x+12,y-h-7,'#422a49',4);}
  }
}
function drawCourt(c){
  const pts=[[0,0],[1000,0],[1000,480],[0,480]].map(p=>{const q=project(...p);return[q.x,q.y];});
  path(c,pts.map(p=>[p[0]+5,p[1]+10]),'#79564555');
  const sand=c.createLinearGradient(0,310,0,690);sand.addColorStop(0,'#edcd8f');sand.addColorStop(1,C.sand);
  path(c,pts,sand);
  for(let i=0;i<550;i++){
    const x=((i*197+31)%997),y=((i*83+17)%479),p=project(x,y);
    rect(c,p.x,p.y,1+(i%3),1,i%3?'#9e734327':'#fff5cf55');
  }
  // Swept sand ribbons give the playing surface a lived-in grain.
  for(let i=0;i<8;i++){const p=project(65+i*117,60+(i*73)%370);c.beginPath();c.ellipse(p.x,p.y,28+i*3,4,.1,0,Math.PI);c.strokeStyle='#b4864a35';c.lineWidth=2;c.stroke();}
  fieldBox(c,0,0,1000,480);fieldLine(c,[500,0],[500,480]);
  const center=project(500,240);c.beginPath();c.ellipse(center.x,center.y,89,65,0,0,Math.PI*2);c.strokeStyle=C.chalk;c.lineWidth=3;c.stroke();circle(c,center.x,center.y,4,C.chalk);
  fieldBox(c,0,100,235,280);fieldBox(c,765,100,235,280);
  fieldBox(c,0,167,82,146);fieldBox(c,918,167,82,146);
  for(const x of [163,837]){const p=project(x,240);circle(c,p.x,p.y,3,C.chalk);}
  for(const [x,y] of [[0,0],[1000,0],[0,480],[1000,480]]){
    const p=project(x,y);line(c,p.x,p.y,p.x,p.y-25,'#684842',3);path(c,[[p.x,p.y-25],[p.x+14,p.y-20],[p.x,p.y-15]],C.orange);
  }
  // Low bamboo boundary, away from the touchline.
  line(c,104,711,1176,711,'#ab784e',7);line(c,104,707,1176,707,'#f6d494',2);
}
function drawGoal(c,side){
  const height=118;
  const x=side===0?0:1000,sgn=side===0?-1:1;
  const a=project(x,155),b=project(x,325),backA={x:a.x+sgn*49,y:a.y-14},backB={x:b.x+sgn*49,y:b.y-14};
  path(c,[[a.x,a.y-height],[b.x,b.y-height],[backB.x,backB.y-height],[backA.x,backA.y-height]],'#fff1c020');
  path(c,[[backA.x,backA.y-height],[backB.x,backB.y-height],[backB.x,backB.y],[backA.x,backA.y]],'#54385638');
  for(let i=0;i<=8;i++){
    const t=i/8,xx=backA.x+(backB.x-backA.x)*t,yy=backA.y+(backB.y-backA.y)*t;
    line(c,xx,yy,xx,yy-height,'#fff1c07a',1);
  }
  for(let i=0;i<=6;i++)line(c,backA.x,backA.y-i*height/6,backB.x,backB.y-i*height/6,'#fff1c07a',1);
  for(const p of [a,b]){const back=p===a?backA:backB;line(c,p.x,p.y-height,back.x,back.y-height,'#b8874f',5);line(c,p.x,p.y,back.x,back.y,'#a97946',4);}
  for(const p of [a,b]){
    line(c,p.x+2,p.y+3,p.x+2,p.y-height,'#523c40',10);line(c,p.x,p.y,p.x,p.y-height,'#e9c180',7);line(c,p.x-2,p.y-3,p.x-2,p.y-height,'#fff0b9',2);
    for(let i=0;i<6;i++)line(c,p.x-4,p.y-i*21,p.x+4,p.y-i*21,'#977044',2);
  }
  line(c,a.x,a.y-height,b.x,b.y-height,'#523c40',11);line(c,a.x,a.y-height-1,b.x,b.y-height-1,'#edca88',7);
  const label=project(x,370);text(c,side===0?'CREW':'KINGS',label.x+sgn*25,label.y+8,13,side===0?C.orange:C.teal,'center');
}
export function drawPlayer(c,p,w,index,options={}){
  const pos=options.pos||project(p.x,p.y),x=pos.x,y=pos.y;
  const kit=p.team===0?C.orange:C.teal,outline='#392139';
  // Follow-through lasts only while this player's real shot is in flight.
  const shooting=w.mode==='play'&&w.ball.flight?.kind==='shot'&&w.ball.flight.from===index;
  const stride=shooting?13:p.run?Math.sin(p.run)*5:0;
  c.save();c.translate(x,y);
  c.fillStyle='#503b4940';c.beginPath();c.ellipse(1,6,25,7,0,0,Math.PI*2);c.fill();
  if(index===w.controlled&&w.mode==='play'){
    c.beginPath();c.ellipse(0,5,31,10,0,0,Math.PI*2);c.strokeStyle='#fff5bf';c.lineWidth=3;c.stroke();
    path(c,[[-7,-91],[7,-91],[0,-82]],'#fff5bf');
  }
  for(const side of [-1,1]){
    const leg=side*9,dy=side*stride;
    line(c,leg,-20,leg+dy,-3,outline,12);line(c,leg,-20,leg+dy,-3,p.skin,8);
    line(c,leg+dy,-7,leg+dy,0,'#fff2d0',8);rect(c,leg+dy-6,-1,15,7,outline,3);
    const armY=options.lift?-76:shooting?-44+side*8:-31+side*stride;
    line(c,side*16,-48,side*25,armY,outline,12);line(c,side*16,-48,side*25,armY,p.skin,8);
    circle(c,side*25,armY,5,p.skin);
  }
  path(c,[[-15,-33],[15,-33],[17,-18],[-16,-18]],'#35213e',outline,3);
  path(c,[[-15,-56],[15,-56],[19,-32],[-19,-32]],kit,outline,3);
  path(c,[[-15,-56],[-23,-47],[-18,-39],[-11,-44]],kit,outline,2);
  path(c,[[15,-56],[23,-47],[18,-39],[11,-44]],kit,outline,2);
  line(c,-14,-33,14,-33,'#fff4da',2);
  rect(c,-6,-62,12,10,p.skin,2);
  rect(c,-15,-82,30,26,p.skin,9);
  // Distinct hair, shared anatomy: every player has exactly the same body scale.
  path(c,[[-16,-69],[-16,-82],[-9,-88],[7,-87],[16,-80],[15,-70],[9,-74],[6,-80],[-10,-77],[-11,-69]],'#302039');
  if(index%2)circle(c,12,-87,7,'#302039');
  text(c,String(p.number),0,-37,22,'#fff8e8','center',900);
  line(c,-7,-63,6,-63,'#6b3832',1.5);
  if(!options.noLabel){
    rect(c,-35,14,70,21,'#2c1d3beb',5);text(c,p.name,0,29,13,C.chalk,'center');
    rect(c,-26,38,52,3,'#382a44',2);rect(c,-26,38,52*p.stamina/100,3,kit,2);
  }
  if(p.beaten>0)text(c,'!',27,-65,22,'#ffd98c','center');
  const carrier=w.players[w.ball.owner];
  if(w.mode==='play'&&carrier?.team===0&&p.team===0&&index!==w.ball.owner){
    rect(c,-38,-118,76,23,'#fff0c9',6);text(c,'X / HERE!',0,-102,12,C.ink,'center',900);
    path(c,[[-5,-96],[5,-96],[0,-90]],'#fff0c9');
  }
  c.restore();
}
function drawBall(c,w){
  const b=w.ball,fire=b.fire||(b.owner>=0&&w.flow[w.players[b.owner].team]===3&&(w.players[b.owner].team===0?b.x>765:b.x<235));
  const p=project(b.x,b.y,b.z),floor=project(b.x,b.y);
  c.beginPath();c.ellipse(floor.x,floor.y+6,16,5,0,0,Math.PI*2);c.fillStyle='#54374160';c.fill();
  if(b.flight||fire){
    const trail=b.trail;
    for(let i=0;i<trail.length;i++){
      const q=project(trail[i].x,trail[i].y,trail[i].z);
      // Keep the full recorded fire trail visible, including its oldest samples.
      const alpha=b.fire ? .3+i/trail.length*.6 : i/trail.length*.55;
      circle(c,q.x,q.y,(i+2)*(b.fire?1.4:.7),fire?`rgba(255,121,26,${alpha})`:`rgba(255,249,210,${i/trail.length*.4})`);
    }
  }
  if(fire){
    const radius=b.fire?68:48;
    const glow=c.createRadialGradient(p.x,p.y,5,p.x,p.y,radius);glow.addColorStop(0,'#ffef75dd');glow.addColorStop(.4,b.fire?'#ff9b25dd':'#ff801e99');glow.addColorStop(1,'#ff801e00');circle(c,p.x,p.y,radius,glow);
    for(let i=0;i<7;i++){
      const a=i*.9+w.elapsed*4,r=(b.fire?35:20)+Math.sin(i*5+w.elapsed*9)*7;
      path(c,[[p.x+Math.cos(a)*9,p.y+Math.sin(a)*9],[p.x+Math.cos(a)*r,p.y+Math.sin(a)*r-12],[p.x+Math.cos(a+.6)*15,p.y+Math.sin(a+.6)*15]],i%2?'#ff7a1a':'#ffe272');
    }
  }
  c.save();
  if(b.fire){c.translate(p.x,p.y);c.scale(1.45,1.45);c.translate(-p.x,-p.y);c.shadowColor='#ffe36b';c.shadowBlur=18;}
  if(b.flight?.kind==='pass'){c.translate(p.x,p.y);c.scale(1.15,1.15);c.translate(-p.x,-p.y);}
  circle(c,p.x,p.y,14,'#302039');circle(c,p.x-1,p.y-2,12,'#fff9e9');
  const poly=[];for(let i=0;i<5;i++){const a=i*Math.PI*2/5-.3;poly.push([p.x+Math.cos(a)*5.8,p.y-2+Math.sin(a)*5.8]);}path(c,poly,'#302039');
  for(let i=0;i<5;i++){const a=i*Math.PI*2/5-.3;line(c,p.x+Math.cos(a)*6,p.y-2+Math.sin(a)*6,p.x+Math.cos(a)*12,p.y-2+Math.sin(a)*12,'#302039',1.5);}
  circle(c,p.x-5,p.y-7,2,'#ffffff');
  c.restore();
}
function drawPassArc(c,w){
  const f=w.ball.flight;if(f?.kind!=='pass')return;
  c.save();c.setLineDash([10,5]);c.lineCap='round';c.strokeStyle='#fffbe3';c.lineWidth=5;c.shadowColor='#ffdf73';c.shadowBlur=12;c.beginPath();
  for(let i=0;i<=40;i++){const t=i/40,p=project(f.sx+(f.tx-f.sx)*t,f.sy+(f.ty-f.sy)*t,Math.sin(t*Math.PI)*f.rise);if(i)c.lineTo(p.x,p.y);else c.moveTo(p.x,p.y);}c.stroke();c.restore();
  const p=project(f.tx,f.ty);c.beginPath();c.ellipse(p.x,p.y,26,10,0,0,Math.PI*2);c.strokeStyle='#ffefb5';c.lineWidth=2;c.stroke();
}
function drawScoreboard(c,w){
  text(c,'SUNSET',36,45,29,'#ffe4ac','left',900);text(c,'STREET',36,75,29,'#ffe4ac','left',900);
  text(c,'BEACH FOOTBALL CLUB',38,96,10,'#f4bca8','left');
  rect(c,322,21,636,91,'#281544f2',18);rect(c,338,38,5,55,C.orange,2);rect(c,937,38,5,55,C.teal,2);
  text(c,'SUNSET CREW',468,51,19,C.orange,'center',900);text(c,RIVALS[w.cup].name,809,51,18,C.teal,'center',900);
  text(c,String(w.score[0]),569,92,43,C.chalk,'center',900);text(c,'–',640,86,29,'#8e6b93','center');text(c,String(w.score[1]),711,92,43,C.chalk,'center',900);
  text(c,`${String(w.points[0]).padStart(4,'0')} PTS`,447,88,15,'#e5c2af','center');text(c,`${String(w.points[1]).padStart(4,'0')} PTS`,833,88,15,'#e5c2af','center');
  rect(c,580,112,120,39,w.golden?'#ff7a1a':'#ffe4ac',0);
  const seconds=Math.ceil(w.time-1e-7);text(c,w.golden?'GOLDEN':`${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`,640,140,w.golden?17:26,C.ink,'center',900);
  text(c,'SUNSET SHORE CUP',1242,44,14,'#ffe4ac','right');text(c,`0${w.cup+1} / 03`,1242,72,26,C.chalk,'right',900);
  text(c,w.golden?'NEXT GOAL WINS':'90 SECONDS / FIRST TO FIVE',1242,95,10,'#f4bca8','right');
}
function drawHUD(c,w){
  rect(c,0,720,1280,80,'#241934');line(c,0,720,1280,720,'#f2cb81',2);
  text(c,'PASS TO POWER',36,745,12,'#bda5c3');text(c,'FLOW',36,773,23,C.chalk,'left',900);
  for(let i=0;i<3;i++){
    const lit=i<w.flow[0];path(c,[[126+i*36,751],[150+i*36,751],[145+i*36,774],[121+i*36,774]],lit?C.orange:'#52405f');
    if(lit)text(c,'✓',136+i*36,768,16,'#fff4da','center');
  }
  text(c,w.flow[0]===3?'FIRE READY':`${w.flow[0]} / 3`,246,769,17,w.flow[0]===3?'#ffb34f':'#dbc8d8');
  const p=w.players[w.controlled];text(c,`${p.name} / STAMINA`,391,745,12,'#bda5c3');rect(c,391,757,183,12,'#52405f',3);rect(c,391,757,183*p.stamina/100,12,C.orange,3);
  text(c,`STREAK ×${Math.max(1,w.streak[0])}`,611,745,12,'#bda5c3');text(c,`${w.points[0]} PTS`,611,774,22,'#ffe4ac');
  text(c,'HOLD SPACE / POWER',793,745,12,'#bda5c3');rect(c,793,757,165,12,'#52405f',3);rect(c,793,757,165*w.charge,12,w.flow[0]===3?'#ffbb43':'#fff0cd',3);
  text(c,'X  PASS     Z  PRESS',1003,746,13,C.chalk);text(c,'SHIFT  SPRINT',1003,770,13,'#c4a8ce');
  rect(c,0,780,1280,20,'#f3d38c');text(c,'CHAIN THREE PASSES TO UNLOCK FIRE.',640,796,17,C.ink,'center',900);
}
function drawBanner(c,w){
  if(w.lastGoal&&(w.celebration>0||w.mode==='play')){
    const g=w.lastGoal;
    rect(c,367,164,546,37,'#2e1c40e8',8);
    text(c,`GOAL 100 × FLOW ${g.flow} × STREAK ${g.streak} = ${g.points}${g.volley===2?'  / VOLLEY ×2':''}`,640,188,21,'#ffe6ac','center',900);
  }
  if(w.messageTime>0&&w.mode==='play'){
    const label=w.message;const width=Math.max(260,label.length*14);
    rect(c,640-width/2,222,width,40,'#2e1c40ed',8);text(c,label,640,249,21,'#fff0c2','center',900);
  }
  if(w.golden){rect(c,470,272,340,30,C.orange,5);text(c,'GOLDEN GOAL • NEXT GOAL WINS',640,293,15,C.ink,'center',900);}
}
function drawCup(c,w){
  rect(c,235,157,810,518,'#281544f5',24);text(c,'ONE SHORE. ONE CUP.',640,211,38,'#ffe4ac','center',900);
  text(c,'SUNSET CREW  /  OBI 7 + KIKI 11',640,246,18,C.orange,'center');
  text(c,'CHAIN PASSES. MAKE RUNS. LIGHT UP THE BEACH.',640,276,13,'#ccb0ce','center');
  for(let i=0;i<3;i++){
    const y=299+i*87,done=w.wins.includes(i),active=i===w.cup;
    rect(c,282,y,716,73,active?'#50304e':'#35213f',11);rect(c,282,y,6,73,done?'#ffe4ac':active?C.orange:'#6c4970',3);
    text(c,done?'✓':`0${i+1}`,316,y+45,26,done?'#ffe4ac':'#c5a3bd','center',900);
    text(c,RIVALS[i].name,354,y+31,23,active?C.chalk:'#d1b8d2','left',900);text(c,RIVALS[i].style,354,y+55,13,C.teal);
    text(c,done?'WON':active?'UP NEXT':'→',962,y+43,14,active?C.orange:'#b199bc','right');
    if(i<2)line(c,316,y+74,316,y+86,'#d4b386',2);
  }
  rect(c,437,582,406,48,C.orange,12);text(c,'ENTER / CLICK TO KICK OFF',640,613,19,'#281544','center',900);
  text(c,'MOVE  WASD / ARROWS     X  PASS     SPACE  CHARGE + RELEASE',640,651,13,'#dcc0d4','center');
}
function trophy(c,x,y){
  c.save();c.translate(x,y);c.scale(1.6,1.6);x=0;y=0;
  c.shadowColor='#ffc52f';c.shadowBlur=20;
  path(c,[[x-25,y-28],[x+25,y-28],[x+20,y+5],[x+8,y+17],[x-8,y+17],[x-20,y+5]],'#ffcb23','#75400f',4);
  for(const s of [-1,1]){c.beginPath();c.moveTo(x+s*24,y-21);c.bezierCurveTo(x+s*55,y-32,x+s*48,y+15,x+s*16,y+5);c.strokeStyle='#ffd12c';c.lineWidth=7;c.stroke();}
  c.shadowBlur=0;
  rect(c,x-6,y+13,12,20,'#ffe77a',2);rect(c,x-26,y+31,52,12,'#d99413',3);line(c,x-14,y-19,x+12,y-19,'#fff8c2',4);
  c.restore();
}
function drawResult(c,w){
  if(w.mode==='champion'){
    rect(c,218,166,844,142,'#281544ee',20);text(c,'CHAMPIONS OF THE',640,209,28,'#ffe4ac','center',900);text(c,'SUNSET SHORE',640,261,52,C.chalk,'center',900);
    const a={...w.players[0],run:0},b={...w.players[1],run:0};
    rect(c,475,551,330,76,'#452c48',8);rect(c,492,544,296,12,'#f4d18c',3);
    drawPlayer(c,a,w,-1,{pos:{x:578,y:542},lift:true});drawPlayer(c,b,w,-1,{pos:{x:702,y:542},lift:true});trophy(c,640,390);
    drawPlayer(c,w.players[2],w,2,{pos:{x:310,y:590}});drawPlayer(c,w.players[3],w,3,{pos:{x:970,y:590}});
    for(let i=0;i<55;i++){const x=270+(i*137)%740,y=310+(i*67)%240;rect(c,x,y,3+i%3,4,i%2?C.orange:'#ffe4ac',1);}
    text(c,`FINAL  ${w.score[0]} – ${w.score[1]}  /  ${w.points[0]} POINTS`,640,602,22,'#ffe4ac','center',900);
    text(c,'KINGS ✓     →     HAWKS ✓     →     WOLVES ✓',640,652,20,C.chalk,'center');
    text(c,'ENTER / R  PLAY THE CUP AGAIN',640,691,15,C.ink,'center');
  }else{
    rect(c,320,200,640,330,'#281544f5',22);
    text(c,w.winner===0?'SHORELINE VICTORY':'THE TIDE TURNS',640,266,37,w.winner===0?'#ffd990':C.teal,'center',900);
    text(c,`${w.score[0]} – ${w.score[1]}`,640,347,72,C.chalk,'center',900);
    text(c,w.golden?'GOLDEN GOAL DECIDED IT':`${w.points[0]} POINTS  /  BEST STREAK ×${Math.max(1,w.streak[0])}`,640,392,19,'#ddbdd6','center');
    rect(c,407,437,466,49,C.orange,10);text(c,w.winner===0?'ENTER  NEXT CUP RIVAL':'ENTER  RETRY THIS RIVAL',640,469,21,C.ink,'center',900);
    text(c,'R  RESTART CUP',640,511,13,'#c3a3c8','center');
  }
}
export function render(c,w){
  c.clearRect(0,0,1280,800);c.save();
  if(w.celebration>1.65){const force=(w.celebration-1.65)*11;c.translate(Math.sin(w.elapsed*76)*force,Math.cos(w.elapsed*89)*force);}
  paintSunset(c,w);drawCourt(c);drawGoal(c,0);drawGoal(c,1);drawPassArc(c,w);
  const sorted=w.players.map((p,i)=>({p,i})).sort((a,b)=>a.p.y-b.p.y);
  for(const {p,i} of sorted)if(w.mode!=='champion')drawPlayer(c,p,w,i);
  drawBall(c,w);
  for(let i=0;i<w.particles.length;i++){
    const p=w.particles[i],q=project(p.x,p.y,20);c.save();c.translate(q.x,q.y);c.rotate(i+w.elapsed*4);rect(c,-3,-2,6,4,p.color,1);c.restore();
  }
  c.restore();drawScoreboard(c,w);drawBanner(c,w);drawHUD(c,w);
  if(w.mode==='cup')drawCup(c,w);
  if(w.mode==='result'||w.mode==='champion')drawResult(c,w);
  if(w.paused){rect(c,420,290,440,176,'#281544f5',18);text(c,'HALF A BREATH',640,355,32,C.chalk,'center',900);text(c,'ESC / P TO RESUME',640,409,18,'#ffce95','center');}
  if(w.mode==='play'){text(c,'MOVE  WASD / ARROWS',37,701,12,C.ink);text(c,'P / ESC  PAUSE',1244,701,12,C.ink,'right');}
}
