import { RIVALS, MATCH_SECONDS } from './config.js';
export function createWorld() {
  const w = { mode:'cup', cup:0, wins:[], score:[0,0], points:[0,0], flow:[0,0], chain:[0,0], streak:[0,0],
    time:90, elapsed:0, golden:false, celebration:0, charge:0, controlled:0, paused:false,
    players:[], ball:{}, particles:[], message:'', messageTime:0, lastGoal:null, events:[], seed:17 };
  resetMatch(w);
  w.mode='cup';
  return w;
}
export function kickoff(w, team=0) {
  const r=RIVALS[w.cup];
  w.players=[
    {name:'OBI',number:7,team:0,x:410,y:225,skin:'#ae633c'},
    {name:'KIKI',number:11,team:0,x:380,y:365,skin:'#d58b52'},
    {name:r.names[0],number:r.numbers[0],team:1,x:620,y:220,skin:'#a55a3c'},
    {name:r.names[1],number:r.numbers[1],team:1,x:700,y:360,skin:'#df9c64'}
  ].map(p=>({...p,stamina:100,cooldown:0,beaten:0,run:0,face:p.team===0?1:-1,charge:0}));
  const owner=team===0?0:2;
  w.ball={x:w.players[owner].x,y:w.players[owner].y,z:0,owner,flight:null,trail:[],fire:false};
  w.controlled=0;w.flow=[0,0];w.chain=[0,0];w.charge=0;
}
export function resetMatch(w) {
  w.score=[0,0];w.points=[0,0];w.streak=[0,0];w.time=MATCH_SECONDS;w.golden=false;
  w.elapsed=0;w.celebration=0;w.lastGoal=null;w.winner=null;w.events=[];
  w.message='PASS. MOVE. IGNITE.';w.messageTime=2;w.mode='play';w.paused=false;
  kickoff(w);
}
export function finishMatch(w, winner) {
  w.winner=winner;w.mode='result';w.events.push({type:'finish',winner,golden:w.golden});
  if(winner===0 && !w.wins.includes(w.cup))w.wins.push(w.cup);
  if(winner===0 && w.cup===2)w.mode='champion';
}
export function advanceCup(w) {
  if(w.winner===0 && w.cup<2)w.cup++;
  resetMatch(w);
}
export function scoreGoal(w,team,flight) {
  w.score[team]++;w.streak[team]++;w.streak[1-team]=0;
  const flow=Math.max(1,flight.flow), streak=w.streak[team], volley=flight.volley?2:1;
  const points=100*flow*streak*volley;
  w.points[team]+=points;
  w.lastGoal={team,flow,streak,points,volley,fire:flight.fire};
  w.events.push({type:'goal',...w.lastGoal});
  w.celebration=2;w.ball.owner=-1;w.ball.flight=null;
  w.message=flight.fire?'FIRE GOAL!':flight.volley?'VOLLEY!':'GOOOAL!';w.messageTime=2;
  w.particles=Array.from({length:66},(_,i)=>({x:w.ball.x,y:w.ball.y,vx:Math.sin(i*8.3)*190,vy:-70-Math.cos(i*5.2)*130,life:2,color:i%2?'#FF7A1A':'#ffe4a1'}));
}
