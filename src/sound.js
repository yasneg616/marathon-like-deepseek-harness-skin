// Interface sounds in the spirit of a Marathon terminal: short square-wave chirps, ticks, sub thuds, a low hum and
// crushed noise, all synthesised on the spot with Web Audio. Nothing is recorded and nothing is taken from the game.
const SOUND_LEVEL=Object.freeze({full:.5,quiet:.2,off:0});
function normalizeSound(value){return typeof value==='string'&&Object.hasOwn(SOUND_LEVEL,value)?value:'full';}
const SFX_NOISE=new WeakMap(),SFX_CURVE=new WeakMap();
// One second of white noise per context, from a fixed seed so a rendered sound is the same every time.
function sfxNoise(ac){
  let buffer=SFX_NOISE.get(ac);if(buffer)return buffer;
  buffer=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const data=buffer.getChannelData(0);let s=0x2545F491;
  for(let i=0;i<data.length;i++){s^=s<<13;s^=s>>>17;s^=s<<5;data[i]=((s>>>0)/4294967296)*2-1;}
  SFX_NOISE.set(ac,buffer);return buffer;
}
// A stepped transfer curve: a few output levels only, the grit of a cheap DAC.
function sfxCurve(ac){
  let curve=SFX_CURVE.get(ac);if(curve)return curve;
  curve=new Float32Array(1024);for(let i=0;i<curve.length;i++){const x=i/(curve.length-1)*2-1;curve[i]=Math.round(x*5)/5;}
  SFX_CURVE.set(ac,curve);return curve;
}
function sfxEnvelope(ac,t,peak,attack,decay){
  const g=ac.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+attack);g.gain.exponentialRampToValueAtTime(.0001,t+attack+decay);return g;
}
function sfxTone(ac,out,t,{type='square',f0,f1=f0,glide,dur,gain=.2,attack=.002,crush=false}){
  const o=ac.createOscillator();o.type=type;o.frequency.setValueAtTime(f0,t);
  if(f1!==f0)o.frequency.exponentialRampToValueAtTime(f1,t+(glide??dur));
  const g=sfxEnvelope(ac,t,gain,attack,dur);let head=o;
  if(crush){const w=ac.createWaveShaper();w.curve=sfxCurve(ac);o.connect(w);head=w;}
  head.connect(g);g.connect(out);o.start(t);o.stop(t+attack+dur+.05);
}
function sfxHiss(ac,out,t,{dur,gain=.2,type='bandpass',f0=2000,f1=f0,q=.8,attack=.002,offset=0}){
  const s=ac.createBufferSource();s.buffer=sfxNoise(ac);s.loop=true;
  const f=ac.createBiquadFilter();f.type=type;f.Q.value=q;f.frequency.setValueAtTime(f0,t);if(f1!==f0)f.frequency.exponentialRampToValueAtTime(f1,t+attack+dur);
  const g=sfxEnvelope(ac,t,gain,attack,dur);s.connect(f);f.connect(g);g.connect(out);s.start(t,offset%.9);s.stop(t+attack+dur+.05);
}
// A held tone that swells, sits and fades: the hum under the solid zone colour.
function sfxDrone(ac,out,t,{f,dur,gain,cutoff}){
  const g=ac.createGain(),lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=cutoff;lp.Q.value=2;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(gain,t+.3);g.gain.setValueAtTime(gain,t+Math.max(.3,dur-.7));g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  for(const [type,ratio] of [['sawtooth',1],['sawtooth',1.011],['square',.5]]){const o=ac.createOscillator();o.type=type;o.frequency.value=f*ratio;o.connect(lp);o.start(t);o.stop(t+dur+.05);}
  lp.connect(g);g.connect(out);
}
const SFX={
  // A key press on a terminal.
  tick(ac,o,t,v){sfxHiss(ac,o,t,{dur:.014,gain:.5,type:'highpass',f0:3400,offset:v});sfxTone(ac,o,t,{f0:2100+v*900,dur:.016,gain:.14});},
  // One block of the snake lighting up: a stepped pitch per block, so the wipe reads as a run of data.
  blip(ac,o,t,v){const f=880+Math.round(v*7)*110;sfxTone(ac,o,t,{f0:f,f1:f*1.5,glide:.02,dur:.06,gain:.24,crush:true});sfxTone(ac,o,t,{type:'sine',f0:f*2,dur:.04,gain:.1});sfxHiss(ac,o,t,{dur:.012,gain:.3,type:'highpass',f0:5000,offset:v});},
  // A hard cut closer in: sub drop and a crushed knock.
  thud(ac,o,t,v){sfxTone(ac,o,t,{type:'sine',f0:110,f1:34,glide:.22,dur:.34,gain:.85,attack:.003});sfxTone(ac,o,t,{f0:220,f1:70,glide:.05,dur:.06,gain:.1,crush:true});sfxHiss(ac,o,t,{dur:.05,gain:.26,type:'lowpass',f0:1800,f1:300,offset:v});},
  // The card arriving out of black.
  boom(ac,o,t){sfxTone(ac,o,t,{type:'sine',f0:62,f1:31,glide:1.4,dur:1.6,gain:.7,attack:.01});sfxTone(ac,o,t,{type:'triangle',f0:124,f1:62,glide:1,dur:.9,gain:.14,attack:.01});sfxHiss(ac,o,t,{dur:1.3,gain:.1,type:'lowpass',f0:900,f1:120,attack:.05});sfxTone(ac,o,t+.02,{type:'sine',f0:1760,dur:.5,gain:.025,attack:.01});},
  // The map reading in: a burble of random terminal tones.
  scan(ac,o,t,v){let s=v||.37;for(let i=0;i<14;i++){s=(s*9301+.49297)%1;sfxTone(ac,o,t+i*.034+(i%3)*.004,{f0:520+Math.round(s*12)*130,dur:.022,gain:.1,crush:true});}},
  // A mark found on the map.
  ping(ac,o,t){sfxTone(ac,o,t,{type:'sine',f0:1480,dur:.24,gain:.26});sfxTone(ac,o,t+.09,{type:'sine',f0:1975,dur:.2,gain:.14});},
  hum(ac,o,t,v,{dur=2.6}={}){sfxDrone(ac,o,t,{f:55,dur,gain:.06,cutoff:280});},
  // The image breaking from the bottom up.
  crumble(ac,o,t,v){sfxHiss(ac,o,t,{dur:.34,gain:.5,type:'bandpass',f0:3200,f1:260,q:.9,offset:v});for(let i=0;i<9;i++)sfxTone(ac,o,t+i*.024,{f0:1400-i*120,dur:.018,gain:.1,crush:true});sfxTone(ac,o,t,{type:'sine',f0:70,f1:40,dur:.3,gain:.32});},
  // The orange wipe rising across the screen.
  sweep(ac,o,t,v){
    const s=ac.createOscillator(),lp=ac.createBiquadFilter(),g=sfxEnvelope(ac,t,.22,.03,.55);
    s.type='sawtooth';s.frequency.setValueAtTime(110,t);s.frequency.exponentialRampToValueAtTime(880,t+.5);
    lp.type='lowpass';lp.Q.value=6;lp.frequency.setValueAtTime(300,t);lp.frequency.exponentialRampToValueAtTime(6000,t+.5);
    s.connect(lp);lp.connect(g);g.connect(o);s.start(t);s.stop(t+.65);
    sfxHiss(ac,o,t,{dur:.5,gain:.08,type:'highpass',f0:800,f1:8000,attack:.3,offset:v});
  },
  // Into the zone: the last block lands.
  lock(ac,o,t){sfxTone(ac,o,t,{f0:880,dur:.035,gain:.2,crush:true});sfxTone(ac,o,t+.045,{f0:1320,dur:.06,gain:.18,crush:true});sfxTone(ac,o,t,{type:'sine',f0:90,f1:45,dur:.18,gain:.36});},
  // A message goes out.
  send(ac,o,t,v){sfxTone(ac,o,t,{f0:520,dur:.04,gain:.2,crush:true});sfxTone(ac,o,t+.045,{f0:780,dur:.06,gain:.2,crush:true});sfxTone(ac,o,t,{type:'sine',f0:140,f1:60,dur:.12,gain:.3});sfxHiss(ac,o,t,{dur:.016,gain:.3,type:'highpass',f0:4000,offset:v});},
  // The agent finished its run.
  done(ac,o,t){[660,990,1320].forEach((f,i)=>sfxTone(ac,o,t+i*.065,{type:'triangle',f0:f,dur:.18,gain:.24}));sfxTone(ac,o,t+.13,{type:'sine',f0:2640,dur:.3,gain:.05});},
  // The agent is waiting on you.
  alert(ac,o,t){for(const k of [0,.16]){sfxTone(ac,o,t+k,{f0:440,dur:.1,gain:.18,crush:true});sfxTone(ac,o,t+k,{f0:446,dur:.1,gain:.1});}},
  // Another workspace: the LED digits rolling over.
  switch(ac,o,t,v){for(let i=0;i<6;i++)SFX.tick(ac,o,t+.17*(1-Math.pow(1-i/6,1.7)),(v+i*.13)%1);sfxTone(ac,o,t+.17,{type:'sine',f0:96,f1:48,dur:.15,gain:.28});},
  // A contract signed.
  link(ac,o,t,v){SFX.boom(ac,o,t,v);SFX.sweep(ac,o,t+.12,v);SFX.lock(ac,o,t+.64,v);}
};
const SFX_NAMES=Object.freeze(Object.keys(SFX));

// What the opening sounds like, against its own clock: [time, sound, variation, options].
function zoneSoundCues(S,W,H){
  const {path}=zoneBreak(S,W,H),end=Math.max(...path.map(c=>c.reveal));
  const cues=[[ZONE.title,'boom',0],[ZONE.map,'scan',(S.seed%997)/997],[ZONE.marks,'ping',0],
    ...ZONE_JUMPS.map(([at],i)=>[ZONE.jump+at,'thud',i/3]),
    [ZONE.solid,'hum',0,{dur:ZONE.breakAt-ZONE.solid+.15}],
    ...path.map((c,k)=>[c.on,'blip',k/path.length]),
    [ZONE.dissolve,'crumble',.5],[ZONE.orange,'sweep',.2],[end+.04,'lock',0]];
  return cues.sort((a,b)=>a[0]-b[0]);
}
// Which sounds a change in the agents' state calls for: a run starting, a run ending, a question waiting.
function statusSoundEvents(previous,next){
  const out=new Set(),asks=s=>s?.pendingInteraction!==undefined&&s?.pendingInteraction!==null;
  for(const [id,status] of next?.entries?.()??[]){
    const before=previous?.get?.(id),run=status?.running===true,was=before?.running===true;
    if(asks(status)&&!asks(before))out.add('alert');
    else if(run&&!was)out.add('send');
    else if(!run&&was&&!asks(status))out.add('done');
  }
  return [...out];
}
// One audio context for the skin, opened on the first sound. Every sound goes through one level and a limiter.
function createSoundBank({getLevel=()=> 'full',Context=globalThis.AudioContext??globalThis.webkitAudioContext}={}){
  let ac=null,master=null,disposed=false;const last=new Map();
  const level=()=>SOUND_LEVEL[normalizeSound(getLevel())];
  const open=()=>{
    if(ac||disposed||typeof Context!=='function')return ac;
    try{ac=new Context({latencyHint:'interactive'});}catch{return null;}
    const limit=ac.createDynamicsCompressor();limit.threshold.value=-12;limit.knee.value=8;limit.ratio.value=6;limit.attack.value=.002;limit.release.value=.15;
    master=ac.createGain();master.gain.value=level();master.connect(limit);limit.connect(ac.destination);return ac;
  };
  const wake=()=>{if(ac?.state==='suspended')ac.resume?.()?.catch?.(()=>{});};
  // Electron lets a page start sound on its own; a browser waits for the first press, and so does this.
  globalThis.addEventListener?.('pointerdown',wake,true);globalThis.addEventListener?.('keydown',wake,true);
  return {
    get context(){return ac;},
    // A sub-mix for one sequence, so a skipped opening can fade what it already started.
    bus(){
      if(!level()||!open())return null;const node=ac.createGain();node.connect(master);
      return {node,fade(sec=.08){node.gain.setTargetAtTime(0,ac.currentTime,sec/3);setTimeout(()=>node.disconnect(),sec*1000+200);}};
    },
    play(name,{at=0,variation=Math.random(),bus=null,options,throttle=.06}={}){
      const gain=level();if(!gain||!Object.hasOwn(SFX,name)||!open())return false;wake();
      const now=ac.currentTime;if(throttle&&now-(last.get(name)??-1)<throttle)return false;last.set(name,now);
      master.gain.setTargetAtTime(gain,now,.02);
      SFX[name](ac,bus?.node??master,now+.005+Math.max(0,at),variation,options);return true;
    },
    dispose(){disposed=true;globalThis.removeEventListener?.('pointerdown',wake,true);globalThis.removeEventListener?.('keydown',wake,true);ac?.close?.()?.catch?.(()=>{});ac=null;}
  };
}
// The agents' runs heard: a chirp when one starts, a rising triad when it ends, two low pulses when it waits on you.
function installStatusSounds({bank,statusSource}){
  if(!bank||!statusSource?.subscribe)return ()=>{};
  const copy=snapshot=>new Map([...(snapshot?.entries?.()??[])].map(([id,s])=>[id,{running:s?.running,pendingInteraction:s?.pendingInteraction}]));
  let previous=copy(statusSource.getSnapshot());
  return statusSource.subscribe(()=>{const next=copy(statusSource.getSnapshot());for(const name of statusSoundEvents(previous,next))bank.play(name);previous=next;});
}
