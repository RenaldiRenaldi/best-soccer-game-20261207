// Small original Web Audio cues; no downloaded assets and no audio before a gesture.
export function createAudio(){
  let ctx=null,muted=false;
  function unlock(){if(!globalThis.AudioContext)return;if(!ctx)ctx=new AudioContext();if(ctx.state==='suspended')ctx.resume();}
  function tone(hz,length,type='sine',gain=.08,delay=0){
    if(!ctx||muted)return;
    const at=ctx.currentTime+delay,o=ctx.createOscillator(),v=ctx.createGain();o.type=type;
    o.frequency.setValueAtTime(hz,at);o.frequency.exponentialRampToValueAtTime(hz*.65,at+length);
    v.gain.setValueAtTime(gain,at);v.gain.exponentialRampToValueAtTime(.001,at+length);
    o.connect(v);v.connect(ctx.destination);o.start(at);o.stop(at+length);
  }
  function cheer(){
    if(!ctx||muted)return;
    const length=1.4,buffer=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*length),ctx.sampleRate),data=buffer.getChannelData(0);
    let seed=927;
    for(let i=0;i<data.length;i++){seed=(seed*1664525+1013904223)>>>0;const t=i/ctx.sampleRate;data[i]=(seed/2147483648-1)*(.4+.6*Math.sin(t*47)**2);}
    const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();
    source.buffer=buffer;filter.type='bandpass';filter.frequency.value=1200;filter.Q.value=.5;
    gain.gain.setValueAtTime(.001,ctx.currentTime);gain.gain.linearRampToValueAtTime(.045,ctx.currentTime+.12);gain.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+length);
    source.connect(filter);filter.connect(gain);gain.connect(ctx.destination);source.start();
  }
  return {unlock,toggle(){muted=!muted;},event(e){
    if(e.type==='pass')tone(470,.12);
    if(e.type==='complete')tone(620+e.flow*100,.17,'sine',.06);
    if(e.type==='shot')tone(e.fire?115:180,.3,'triangle',.12);
    if(e.type==='steal'||e.type==='intercept')tone(130,.15,'triangle');
    if(e.type==='goal'){cheer();for(let i=0;i<5;i++)tone([392,494,587,784,988][i],.35,'triangle',.08,i*.1);}
  }};
}
