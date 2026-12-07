// Rehearsals use the same movement, possession, pass, tackle, goal and cup rules as play.
// The director controls both teams instead of using rivalAI; no screenshot-only renderer exists.
import { STEP, distance } from './config.js';
import { createWorld, resetMatch, advanceCup } from './world.js';
import { movePlayer, passBall, shootBall, tackle, updatePhysics } from './physics.js';
export function advance(w,seconds){for(let i=0;i<Math.round(seconds/STEP);i++)if(w.mode==='play')updatePhysics(w,STEP);}
export function walkTo(w,index,x,y){
  for(let n=0;n<1200&&w.mode==='play';n++){
    const p=w.players[index];if(distance(p,{x,y})<4)break;
    movePlayer(p,x-p.x,y-p.y,false,STEP);updatePhysics(w,STEP);
  }
}
export function gainPossession(w,team,slot=0){
  const b=w.ball;if(b.owner>=0&&w.players[b.owner].team===team)return b.owner;
  const index=team*2+slot,q=w.players[b.owner];
  if(!q)throw new Error('Replay expected a kick-off carrier');
  walkTo(w,index,q.x+(team===0?-36:36),q.y);
  if(!tackle(w,index))throw new Error('Replay tackle did not win possession');
  advance(w,.5);return index;
}
export function chainPasses(w,count){
  for(let n=0;n<count;n++){
    const index=w.ball.owner;
    if(!passBall(w,index))throw new Error('Replay pass refused');
    for(let i=0;i<240&&w.ball.flight;i++)updatePhysics(w,STEP);
    if(w.ball.owner<0||w.players[w.ball.owner].team!==w.players[index].team)throw new Error('Replay intercepted');
  }
}
export function replayGoal(w,team,flow=1){
  const before=w.score[team];gainPossession(w,team);chainPasses(w,flow);
  const i=w.ball.owner;walkTo(w,i,team===0?885:115,240);
  shootBall(w,i,1);
  for(let n=0;n<600&&w.mode==='play'&&w.score[team]===before;n++)updatePhysics(w,STEP);
  if(w.score[team]!==before+1)throw new Error('Replay shot failed to score');
  advance(w,2.1);
}
export function stageShot(name){
  const w=createWorld();
  if(name==='cup')return w;
  resetMatch(w);
  if(name==='win'){
    for(let rival=0;rival<3;rival++){
      for(let g=0;g<5;g++)replayGoal(w,0,g===4?3:1);
      if(rival<2)advanceCup(w);
    }
    return w;
  }
  if(name==='pass'){
    gainPossession(w,0);chainPasses(w,2);
    walkTo(w,0,490,200);walkTo(w,1,650,355);
    walkTo(w,2,560,315);walkTo(w,3,825,325);
    passBall(w,w.ball.owner);advance(w,.24);
    w.controlled=1;return w;
  }
  // Eight genuine goals, including a FLOW 3 / STREAK 2 / 600-point goal.
  for(const [n,team] of [0,0,1,1,1,1,0,0].entries())replayGoal(w,team,n===7?3:1);
  gainPossession(w,0,1);chainPasses(w,3);
  const i=w.ball.owner;
  walkTo(w,i,850,225);walkTo(w,1-i,715,360);
  walkTo(w,2,932,300);walkTo(w,3,785,115);
  // Let the real tied-match clock trigger golden goal before OBI releases.
  advance(w,w.time+STEP);
  if(!w.golden||w.time!==0)throw new Error('Cover did not reach golden goal');
  w.controlled=i;
  shootBall(w,i,1);
  // Earlier release frame leaves room between the flame and the goal mouth.
  advance(w,4*STEP);
  if(w.score[0]!==4||w.score[1]!==4||!w.ball.flight?.fire)throw new Error('Cover missed the in-flight fire shot');
  return w;
}
