// Web Audio percussion and voice, with embedded stereo tracks for the interface and map.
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
// A sung /di/. Keep the vowel resonances in place when the note changes.
// Only the pitch and the air in the attack differ between the four voices.
const SFX_VOICES=new WeakMap(),SFX_ROOMS=new WeakMap();
function sfxVoiceBuffer(ac,hz){
  let voices=SFX_VOICES.get(ac);
  if(!voices)SFX_VOICES.set(ac,voices=new Map());
  if(voices.has(hz))return voices.get(hz);
  const rate=24000,n=rate*.3,buffer=ac.createBuffer(1,n,rate);
  const noise=sfxNoise(ac).getChannelData(0),voice=buffer.getChannelData(0),dry=new Float32Array(n);
  let phase=0;
  for(let i=0;i<n;i++){
    const t=i/rate,air=noise[(i+hz*13)%noise.length];
    const attack=Math.min(1,Math.max(0,(t-.009)/.019));
    const bend=-.04*Math.exp(-t*82)-.012*Math.sin(31*t-2)+.003*air;
    phase+=hz/rate*(1+bend);
    const p=phase%1;
    const pulse=p<.45?Math.sin(Math.PI*p/.45):p<.61?-2.8*Math.sin(Math.PI*(p-.45)/.16):0;
    dry[i]=attack*pulse+air*(.54+2.6*Math.exp(-Math.abs(t-.01)*130));
    voice[i]=(.08+.92*attack)*(Math.sin(2*Math.PI*p)+.044*Math.sin(4*Math.PI*p));
  }
  // The tongue releases into a narrow vowel. Update the resonators once per millisecond.
  for(const [start,end,width,level] of [[2150,2670,210,.38],[3300,3070,185,.16],[4350,4170,290,.33],[7400,6400,1750,.36]]){
    const r=Math.exp(-Math.PI*width/rate),gain=level*(1-r);
    let a=0,b=0,c=0;
    for(let i=0;i<n;i++){
      if(i%24===0){
        const x=Math.min(1,i/(rate*.06));
        const f=start+(end-start)*x*x*(3-2*x);
        c=2*r*Math.cos(2*Math.PI*f/rate);
      }
      const y=c*a-r*r*b+gain*dry[i];voice[i]+=y-b;b=a;a=y;
    }
  }
  for(let i=0;i<n;i++)voice[i]*=.55*Math.min(1,i/100,(n-i)/960);
  voices.set(hz,buffer);return buffer;
}
// A short stereo tail per bus, so skipping the opening fades the reflections too.
function sfxRoom(ac,out){
  if(SFX_ROOMS.has(out))return SFX_ROOMS.get(out);
  const noise=sfxNoise(ac).getChannelData(0),n=Math.floor(ac.sampleRate*.5);
  const impulse=ac.createBuffer(2,n,ac.sampleRate),room=ac.createConvolver();
  for(let ch=0;ch<2;ch++){
    const data=impulse.getChannelData(ch);
    const scale=1.52/Math.sqrt(n);
    for(let i=0;i<n;i++)data[i]=noise[ch*n+i]*Math.min(1,i/(n*.06))*Math.exp(-5*i/n)*scale;
  }
  room.normalize=false;room.buffer=impulse;room.connect(out);SFX_ROOMS.set(out,room);return room;
}
function sfxDi(ac,out,t,hz,dur,gain){
  const source=ac.createBufferSource(),g=ac.createGain();
  source.buffer=sfxVoiceBuffer(ac,hz);
  g.gain.setValueAtTime(gain,t);g.gain.linearRampToValueAtTime(gain*.76,t+dur*.72);g.gain.linearRampToValueAtTime(0,t+dur);
  source.connect(g);g.connect(out);g.connect(sfxRoom(ac,out));source.start(t);source.stop(t+dur);
}
// F sits under both dyads. The timing also drives the three accents on the opening mark.
function sfxReply(ac,o,t){
  const [a,b,c]=ZONE_BEATS.map(offset=>t+offset);
  sfxDi(ac,o,a,466,.285,.36);sfxDi(ac,o,a+.004,349,.285,.19);
  sfxDi(ac,o,b,440,.28,.3);sfxDi(ac,o,b+.004,349,.28,.13);
  sfxDi(ac,o,c,294,.225,.26);
}
// Three inharmonic modes struck together give the menu its metallic snap.
function sfxCatch(ac,o,t,v,gain){
  for(const [f,k] of [[1240,1],[3090,.64],[4750,.4]])sfxTone(ac,o,t,{type:'sine',f0:f*(1+.07*v),dur:.074,gain:gain*k});
  sfxHiss(ac,o,t,{f0:5300,f1:2400,dur:.052,gain:gain*3,offset:v});
}
// One stereo buffer per context. Each cut is followed by 50 ms of silence in interface.ogg.
const SFX_INTERFACE=new WeakMap();
function sfxInterface(ac){
  let clips=SFX_INTERFACE.get(ac);
  if(!clips){
    const data=Uint8Array.from(atob('__INTERFACE_OGG__'),ch=>ch.charCodeAt(0));
    clips={buffer:null};
    clips.ready=ac.decodeAudioData(data.buffer).then(buffer=>{clips.buffer=buffer;}).catch(()=>{});
    SFX_INTERFACE.set(ac,clips);
  }
  return clips;
}
function sfxClip(offset,duration,variants=1){
  return async(ac,o,t,v)=>{
    const clips=sfxInterface(ac);
    // Schedule before the synchronous layout work that follows a click or a contract swap.
    if(!clips.buffer)await clips.ready;
    if(!clips.buffer||ac.state==='closed')return;
    const cut=Math.min(variants-1,Math.max(0,Math.floor(v*variants)));
    const source=ac.createBufferSource();source.buffer=clips.buffer;source.connect(o);
    source.start(Math.max(t,ac.currentTime),offset+cut*(duration+.05),duration);
  };
}
const SFX={
  // A burst of static snaps into focus before the first vowel.
  logo(ac,o,t,v){
    sfxHiss(ac,o,t,{type:'lowpass',f0:260,f1:3400,attack:.13,dur:.78,gain:.38,offset:v});
    for(let i=0;i<7;i++)sfxHiss(ac,o,t+i*.041,{f0:5300-i*530,f1:1200,q:2.8,attack:.006,dur:.21,gain:.33,offset:v+i*.08});
    for(const f of [1312,1778])sfxTone(ac,o,t+.07,{type:'sine',f0:f,dur:1.22,gain:.023,attack:.08});
  },
  signature:sfxReply,
  async entry(ac,o,t,v,{offset=0}={}){
    const data=Uint8Array.from(atob('__ZONE_ENTRY_OGG__'),ch=>ch.charCodeAt(0));
    let buffer;
    try{buffer=await ac.decodeAudioData(data.buffer);}catch{return;}
    const when=Math.max(ac.currentTime,t),start=offset+when-t;
    if(ac.state==='closed'||start>=buffer.duration)return;
    const source=ac.createBufferSource(),fade=ac.createGain();
    fade.gain.setValueAtTime(0,when);fade.gain.linearRampToValueAtTime(.5,when+.025);
    source.buffer=buffer;source.connect(fade);fade.connect(o);source.start(when,start);
    sfxInterface(ac);
  },
  tick:sfxClip(0,.1),blip:sfxClip(.15,.15,3),
  open:sfxClip(.75,.4),back:sfxClip(1.2,.25),switch:sfxClip(1.5,.8),
  lock:sfxClip(2.35,.55),send:sfxClip(2.95,.45),alert:sfxClip(3.45,.65),
  pick:sfxClip(4.15,.3),link:sfxClip(4.5,1.55),seal:sfxClip(6.1,.65),release:sfxClip(6.8,.75),
  done:sfxReply,
  thud(ac,o,t,v){
    sfxTone(ac,o,t,{type:'sine',f0:146,f1:38,glide:.09,dur:.52,gain:.61,attack:.003});
    sfxTone(ac,o,t,{type:'triangle',f0:259,f1:65,glide:.074,dur:.34,gain:.16,crush:true});
    sfxHiss(ac,o,t,{dur:.29,gain:.48,type:'lowpass',f0:2600,f1:240,offset:v});
  },
  boom(ac,o,t,v){
    sfxTone(ac,o,t,{type:'sine',f0:74,f1:32,glide:.68,dur:1.65,gain:.55,attack:.02});
    sfxHiss(ac,o,t,{dur:1.4,gain:.44,type:'lowpass',f0:1400,f1:120,attack:.045});
    sfxHiss(ac,o,t+.04,{dur:.62,gain:.24,f0:5400,f1:910,q:3,attack:.09,offset:v});
    sfxTone(ac,o,t+.015,{type:'triangle',f0:146,f1:58,dur:1.2,gain:.14,attack:.012});
  },
  scan(ac,o,t,v){
    for(let i=0;i<11;i++)sfxHiss(ac,o,t+i*.028+i*i*.002,{f0:900+((i*7)%11)*420,f1:400,q:4,dur:.18,gain:.31,offset:v+i*.043});
    sfxHiss(ac,o,t,{type:'lowpass',f0:1650,f1:170,attack:.08,dur:1.4,gain:.24,offset:v});
  },
  ping(ac,o,t,v){
    sfxCatch(ac,o,t,v,.086);
    sfxHiss(ac,o,t+.034,{f0:3600,f1:740,q:2.8,dur:.27,gain:.31,offset:v});
    sfxTone(ac,o,t+.045,{type:'sine',f0:198,f1:54,glide:.085,dur:.46,gain:.34});
  },
  hum(ac,o,t,v,{dur=2.6}={}){
    sfxDrone(ac,o,t,{f:49,dur,gain:.047,cutoff:195});
    sfxHiss(ac,o,t,{type:'lowpass',f0:470,f1:1800,dur:.66,attack:Math.max(.01,dur-.55),gain:.15,offset:v});
  },
  crumble(ac,o,t,v){
    for(let i=0;i<8;i++)sfxHiss(ac,o,t+i*.034,{f0:4800-i*490,f1:290,q:1.6,dur:.15,gain:.36,offset:v+i*.058});
    sfxTone(ac,o,t,{type:'triangle',f0:190,f1:38,dur:.51,gain:.25,crush:true});
  },
  sweep(ac,o,t,v){
    sfxHiss(ac,o,t,{dur:.54,attack:.47,gain:.38,f0:460,f1:6300,q:.84,offset:v});
    sfxHiss(ac,o,t,{dur:.48,attack:.45,gain:.33,f0:130,f1:1570,q:4,offset:.38});
    sfxTone(ac,o,t,{type:'triangle',f0:46,f1:112,glide:.52,dur:.24,attack:.45,gain:.09});
  }
};
const SFX_NAMES=Object.freeze(Object.keys(SFX));

// What the opening sounds like, against its own clock: [time, sound, variation, options].
function zoneSoundCues(base=0,speed=1){
  // Short openings use the tail at its original pitch, ending on the same frame.
  if(base>=ZONE.title)return [[base,'entry',0,{offset:ZONE.end-ZONE.title-(ZONE.end-base)/speed}]];
  return [[ZONE.logo,'logo',.3],[ZONE.signature,'signature',0],[ZONE.title,'entry',0]];
}
// Which sounds a change in the agents' state calls for: a run starting, a run ending, a question waiting.
function statusSoundEvents(previous,next){
  const out=new Set(),asks=s=>s?.pendingInteraction!==undefined&&s?.pendingInteraction!==null;
  for(const [id,status] of next?.entries?.()??[]){
    const before=previous?.get?.(id),run=status?.running===true,was=before?.running===true;
    if(asks(status)&&!asks(before))out.add('alert');
    else if(run&&!was)out.add('send');
    else if(status?.running===false&&was&&!asks(status))out.add('done');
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
    play(name,{at=0,variation=Math.random(),bus=null,options,throttle=name==='done'?1.2:.06}={}){
      const gain=level();if(!gain||!Object.hasOwn(SFX,name)||!open())return false;wake();
      const now=ac.currentTime;if(throttle&&now-(last.get(name)??-Infinity)<throttle)return false;last.set(name,now);
      master.gain.setTargetAtTime(gain,now,.02);
      SFX[name](ac,bus?.node??master,now+.005+Math.max(0,at),variation,options);return true;
    },
    dispose(){disposed=true;globalThis.removeEventListener?.('pointerdown',wake,true);globalThis.removeEventListener?.('keydown',wake,true);ac?.close?.()?.catch?.(()=>{});ac=null;}
  };
}
// An idle goal can also be completed or cleared without a change in running status.
function installGoalSounds(bank,list){
  if(!bank||!list?.subscribe)return ()=>{};
  let previous=list.getSnapshot().projectionsBySession;
  return list.subscribe(()=>{
    const {projectionsBySession:next,byId}=list.getSnapshot();
    for(const id of Object.keys(next??{})){
      if(byId?.[id]?.running)continue; // The run itself will announce its stop.
      const before=previous?.[id]?.values?.goal?.goal,after=next[id]?.values?.goal;
      if(!before||before.phase==='complete')continue;
      if(after===null||(after?.goal?.id===before.id&&after.goal.phase==='complete')){
        bank.play('done');break;
      }
    }
    previous=next;
  });
}
// Normal completion and manual stop both take running from true to false.
function installStatusSounds({bank,statusSource}){
  if(!bank||!statusSource?.subscribe)return ()=>{};
  const copy=snapshot=>new Map([...(snapshot?.entries?.()??[])].map(([id,s])=>[id,{running:s?.running,pendingInteraction:s?.pendingInteraction}]));
  let previous=copy(statusSource.getSnapshot());
  return statusSource.subscribe(()=>{const next=copy(statusSource.getSnapshot());for(const name of statusSoundEvents(previous,next))bank.play(name);previous=next;});
}
