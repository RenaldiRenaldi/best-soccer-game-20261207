import { movePlayer, passBall, shootBall, tackle, updatePhysics } from './physics.js';
import { nearestPlayer, teammateRun, rivalAI } from './ai.js';
import { resetMatch, advanceCup } from './world.js';
export const neutral = () => ({dx:0,dy:0});
export function controlTeam(w,team,action,dt) {
  const i=nearestPlayer(w,team),p=w.players[i];if(team===0)w.controlled=i;
  movePlayer(p,action.dx||0,action.dy||0,action.sprint,dt);
  if(action.pass)passBall(w,i);
  if(action.press)tackle(w,i);
  if(action.shoot&&w.ball.owner===i){p.charge=Math.min(1,p.charge+dt/1.05);if(team===0)w.charge=p.charge;}
  if(action.release){shootBall(w,i,Math.max(.15,p.charge),w.elapsed<(p.volleyUntil||0));p.charge=0;}
  for(let j=team*2;j<team*2+2;j++)if(j!==i)teammateRun(w,j,dt);
}
export function stepMatch(w,action,dt,other=null) {
  if(!Number.isFinite(dt)||dt<=0)return;
  if(action.pause && w.mode==='play')w.paused=!w.paused;
  if(w.paused)return;
  if(action.restart && (w.mode==='result'||w.mode==='champion')){w.cup=0;w.wins=[];resetMatch(w);w.mode='cup';return;}
  if(action.enter){
    if(w.mode==='cup'){resetMatch(w);return;}
    if(w.mode==='result'){advanceCup(w);return;}
    if(w.mode==='champion'){w.cup=0;w.wins=[];resetMatch(w);w.mode='cup';return;}
  }
  if(w.mode!=='play')return;
  if(w.celebration<=0){controlTeam(w,0,action,dt);if(other)controlTeam(w,1,other,dt);else rivalAI(w,dt);}
  updatePhysics(w,dt);
}
