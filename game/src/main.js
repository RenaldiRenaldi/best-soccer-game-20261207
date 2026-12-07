import { STEP } from './config.js';
import { createWorld } from './world.js';
import { createInput } from './input.js';
import { stepMatch } from './match.js';
import { render } from './render.js';
import { stageShot } from './shots.js';
import { createAudio } from './audio.js';
const canvas=document.querySelector('#game'),ctx=canvas.getContext('2d');
const shot=new URLSearchParams(location.search).get('shot');
const world=shot?stageShot(shot):createWorld();
const input=createInput(canvas),audio=createAudio();
let previous=performance.now(),accumulator=0,eventCursor=0;
let pending={};
window.addEventListener('keydown',e=>{audio.unlock();if(e.code==='KeyM')audio.toggle();},{passive:true});
window.addEventListener('pointerdown',()=>audio.unlock(),{passive:true});
function frame(now){
  accumulator+=Math.min(.1,(now-previous)/1000);previous=now;
  if(!shot){
    const fresh=input.read();
    for(const key of ['pass','press','release','enter','pause','restart'])fresh[key]=fresh[key]||pending[key];
    pending=fresh;
    let action=fresh;
    while(accumulator>=STEP){stepMatch(world,action,STEP);accumulator-=STEP;action={...action,pass:false,press:false,release:false,enter:false,pause:false,restart:false};}
    pending=action;
    if(eventCursor>world.events.length)eventCursor=0;
    while(eventCursor<world.events.length)audio.event(world.events[eventCursor++]);
  }
  canvas.dataset.menu=String(world.mode!=='play');render(ctx,world);requestAnimationFrame(frame);
}
// Read-only state helps external verification without giving the player a cheat button.
window.sunset={world,ready:true};
canvas.focus();render(ctx,world);requestAnimationFrame(frame);
