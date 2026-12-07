import { RIVALS, clamp, distance } from './config.js';
import { movePlayer, passBall, shootBall, tackle } from './physics.js';
export function nearestPlayer(w,team) {
  if(w.ball.owner>=0&&w.players[w.ball.owner].team===team)return w.ball.owner;
  if(w.ball.flight?.kind==='pass'&&w.ball.flight.team===team)return w.ball.flight.target;
  return w.players.map((p,i)=>({i,d:p.team===team?distance(p,w.ball):Infinity})).sort((a,b)=>a.d-b.d)[0].i;
}
export function teammateRun(w,index,dt) {
  const p=w.players[index],carrier=w.players[w.ball.owner];
  let tx,ty;
  if(carrier?.team===p.team){
    const dir=p.team===0?1:-1;
    tx=clamp(carrier.x+dir*(p.giveGo>0?175:110),85,915);
    ty=carrier.y<240?370:110;
  }else{tx=p.team===0?330:680;ty=index%2===0?160:345;}
  if(w.ball.flight?.target===index){tx=w.ball.flight.tx;ty=w.ball.flight.ty;}
  if(Math.hypot(tx-p.x,ty-p.y)>10)movePlayer(p,tx-p.x,ty-p.y,false,dt,p.name==='KIKI'?164:142);
}
export function rivalAI(w,dt) {
  const r=RIVALS[w.cup],b=w.ball,nearest=nearestPlayer(w,1);
  for(let i=2;i<4;i++){
    const p=w.players[i],carrier=w.players[b.owner];
    if(p.beaten>0)continue;
    if(b.owner===i){
      p.think=(p.think||0)+dt;
      const pressure=w.players.some(q=>q.team===0&&distance(p,q)<100);
      if((pressure||w.flow[1]<3)&&p.think>1.5 && p.x>180){passBall(w,i);p.think=0;continue;}
      const ty=240+Math.sin(w.elapsed*.7)*75;
      movePlayer(p,-1,(ty-p.y)*.009,p.x>300&&p.stamina>35,dt,r.speed*r.counter);
      if(p.x<215 && p.think>.8){shootBall(w,i,.75);p.think=0;}
    }else if(i===nearest&&(!carrier||carrier.team===0)){
      const d=distance(p,b);
      if(d>29)movePlayer(p,b.x-p.x,b.y-p.y,d>160&&p.stamina>40,dt,r.speed);
      if(carrier&&d<58&&p.cooldown===0){p.pressClock=(p.pressClock||0)+dt;if(p.pressClock>r.pressure){tackle(w,i);p.pressClock=0;}}
    }else{
      if(w.cup===2&&carrier?.team===0){
        const tx=855,ty=clamp(carrier.y,170,310);if(distance(p,{x:tx,y:ty})>12)movePlayer(p,tx-p.x,ty-p.y,false,dt,r.speed);
      }else teammateRun(w,i,dt);
    }
  }
}
