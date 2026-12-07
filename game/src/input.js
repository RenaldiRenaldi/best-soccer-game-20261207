export function createInput(canvas) {
  const held=new Set(),pressed=new Set(),released=new Set();
  const keys=['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyA','KeyS','KeyD','KeyX','KeyZ','Space','ShiftLeft','ShiftRight','Enter','Escape','KeyP','KeyR'];
  function down(code){if(!held.has(code))pressed.add(code);held.add(code);}
  function up(code){held.delete(code);released.add(code);}
  window.addEventListener('keydown',e=>{if(keys.includes(e.code)){e.preventDefault();down(e.code);}});
  window.addEventListener('keyup',e=>{if(keys.includes(e.code)){e.preventDefault();up(e.code);}});
  window.addEventListener('blur',()=>{for(const k of held)up(k);});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)for(const k of held)up(k);});
  for(const button of document.querySelectorAll('[data-key]')){
    button.addEventListener('pointerdown',e=>{e.preventDefault();button.setPointerCapture(e.pointerId);down(button.dataset.key);});
    for(const event of ['pointerup','pointercancel','lostpointercapture'])button.addEventListener(event,()=>up(button.dataset.key));
  }
  canvas.addEventListener('pointerdown',()=>{canvas.focus();if(canvas.dataset.menu==='true'){down('Enter');up('Enter');}});
  return {read(){
    const yes=k=>held.has(k),hit=k=>pressed.has(k);
    const value={dx:Number(yes('ArrowRight')||yes('KeyD'))-Number(yes('ArrowLeft')||yes('KeyA')),
      dy:Number(yes('ArrowDown')||yes('KeyS'))-Number(yes('ArrowUp')||yes('KeyW')),
      pass:hit('KeyX'),press:hit('KeyZ'),shoot:yes('Space'),release:released.has('Space'),
      sprint:yes('ShiftLeft')||yes('ShiftRight'),enter:hit('Enter'),pause:hit('Escape')||hit('KeyP'),restart:hit('KeyR')};
    pressed.clear();released.clear();return value;
  }};
}
