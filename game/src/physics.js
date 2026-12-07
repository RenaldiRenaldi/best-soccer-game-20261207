import { FIELD, WIN_GOALS, clamp, distance } from './config.js';
import { kickoff, scoreGoal, finishMatch } from './world.js';
export function movePlayer(p,dx,dy,sprint,dt,speed=150) {
  const m=Math.hypot(dx,dy);p.run=m>0?p.run+dt*12:0;
  if(m>0 && p.beaten<=0){
    const boost=sprint&&p.stamina>8?1.55:1;
    const low=p.stamina<15?0.7:1;
    p.x=clamp(p.x+dx/m*speed*boost*low*dt,18,982);
    p.y=clamp(p.y+dy/m*speed*boost*low*dt,25,455);
    if(dx)p.face=Math.sign(dx);
    if(boost>1)p.stamina=Math.max(0,p.stamina-23*dt);
  }
}
export function passBall(w,index) {
  const p=w.players[index],b=w.ball;
  if(b.owner!==index||p.beaten>0)return false;
  const target=w.players.findIndex((q,i)=>i!==index&&q.team===p.team);
  const q=w.players[target];
  b.owner=-1;b.fire=false;
  b.flight={kind:'pass',team:p.team,from:index,target,sx:p.x,sy:p.y,tx:q.x,ty:q.y,t:0,duration:Math.max(.42,distance(p,q)/420),rise:62};
  p.giveGo=1.6;w.message=`${p.name} → ${q.name} / PASS IN FLIGHT`;w.messageTime=.8;
  w.events.push({type:'pass',from:index,target});return true;
}
export function shootBall(w,index,charge=.6,volley=false) {
  const p=w.players[index],b=w.ball;
  if(b.owner!==index)return false;
  const team=p.team,box=team===0?p.x>765:p.x<235;
  const fire=w.flow[team]===3&&box;
  const strength=clamp(charge,0,1)*(p.stamina<15?.65:1);
  const tx=team===0?1035:-35,ty=240+(p.y-240)*.07;
  b.owner=-1;b.fire=fire;
  b.flight={kind:'shot',team,from:index,sx:p.x,sy:p.y,tx,ty,t:0,duration:Math.hypot(tx-p.x,ty-p.y)/(fire?980:430+strength*360),rise:fire?90:18+strength*65,fire,flow:w.chain[team],volley};
  p.stamina=Math.max(0,p.stamina-6);p.charge=0;w.charge=0;
  w.events.push({type:'shot',team,fire,charge:strength});
  if(fire){w.message='FIRE SHOT';w.messageTime=.9;}
  return true;
}
export function tackle(w,index) {
  const p=w.players[index];if(p.cooldown>0||p.stamina<12)return false;
  p.cooldown=.85;p.stamina-=14;
  const owner=w.ball.owner,q=w.players[owner];
  if(q&&q.team!==p.team&&distance(p,q)<61&&q.beaten<=0){
    q.beaten=.4;w.ball.owner=index;w.flow[q.team]=0;w.chain[q.team]=0;
    w.message='CLEAN STEAL';w.messageTime=.6;w.events.push({type:'steal',team:p.team});return true;
  }
  p.beaten=.48;w.events.push({type:'miss',team:p.team});return false;
}
export function updatePhysics(w,dt) {
  w.elapsed+=dt;w.messageTime=Math.max(0,w.messageTime-dt);
  for(const p of w.players){p.cooldown=Math.max(0,p.cooldown-dt);p.beaten=Math.max(0,p.beaten-dt);p.giveGo=Math.max(0,(p.giveGo||0)-dt);p.stamina=clamp(p.stamina+dt*5,0,100);}
  const effectStep=w.celebration>0?dt*.35:dt;
  for(const p of w.particles){p.x+=p.vx*effectStep;p.y+=p.vy*effectStep;p.vy+=210*effectStep;p.life-=dt;}
  w.particles=w.particles.filter(p=>p.life>0);
  if(w.celebration>0){
    w.celebration=Math.max(0,w.celebration-dt);
    if(w.celebration===0){
      const t=w.lastGoal.team;
      if(w.golden||w.score[t]>=WIN_GOALS||(w.time<=0&&w.score[0]!==w.score[1]))finishMatch(w,w.score[0]>w.score[1]?0:1);
      else kickoff(w,1-t);
    }return;
  }
  if(!w.golden){w.time=Math.max(0,w.time-dt);if(w.time===0){if(w.score[0]!==w.score[1]){finishMatch(w,w.score[0]>w.score[1]?0:1);return;}w.golden=true;w.message='GOLDEN GOAL • NEXT GOAL WINS';w.messageTime=3;w.events.push({type:'golden'});}}
  const b=w.ball;b.trail.push({x:b.x,y:b.y,z:b.z});if(b.trail.length>14)b.trail.shift();
  if(b.owner>=0){const p=w.players[b.owner];b.x=p.x+p.face*18;b.y=p.y+6;b.z=3+Math.abs(Math.sin(w.elapsed*8))*2;return;}
  const f=b.flight;
  if(!f){
    const nearest=w.players.map((p,i)=>({i,d:distance(p,b)})).sort((a,c)=>a.d-c.d)[0];
    if(nearest.d<28)b.owner=nearest.i;return;
  }
  f.t+=dt;const t=clamp(f.t/f.duration,0,1);
  b.x=f.sx+(f.tx-f.sx)*t;b.y=f.sy+(f.ty-f.sy)*t;b.z=Math.sin(t*Math.PI)*f.rise;
  if(t>.18&&t<.91){
    for(let i=0;i<w.players.length;i++){
      const p=w.players[i];
      if(p.team!==f.team&&distance(p,b)<(f.kind==='pass'?23:30)&&b.z<48&&!f.fire&&p.beaten<=0){
        b.owner=i;b.flight=null;b.fire=false;w.flow[f.team]=0;w.chain[f.team]=0;p.beaten=.12;
        w.message=f.kind==='pass'?'INTERCEPTED':'SAVED';w.messageTime=.8;w.events.push({type:'intercept',team:p.team});return;
      }
    }
  }
  if(t>=1){
    if(f.kind==='pass'){
      b.owner=f.target;b.flight=null;
      w.chain[f.team]++;w.flow[f.team]=Math.min(3,w.chain[f.team]);
      for(const p of w.players)if(p.team===f.team)p.stamina=clamp(p.stamina+10,0,100);
      w.players[f.target].volleyUntil=w.elapsed+.7;
      w.message=w.flow[f.team]===3?'FLOW 3 • GET IN THE BOX!':`FLOW +1 • ${w.flow[f.team]}/3`;
      w.messageTime=1;w.events.push({type:'complete',team:f.team,flow:w.flow[f.team]});
    }else if(b.y>FIELD.goalTop&&b.y<FIELD.goalBottom){scoreGoal(w,f.team,f);}
    else{b.flight=null;b.x=clamp(b.x,20,980);b.z=0;}
  }
}
