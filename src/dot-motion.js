// Dot-matrix motion (Marathon chrome). Quiet until something happens; every effect is tied to a
// real event, never to a timer:
//   FIELD  a 14 px dot matrix hidden under the conversation's "+" grid, offset 6 px so every fourth
//          dot sits on a cross. Sending pushes a ring out of the composer; text arriving in the
//          conversation leaves a trail at the writing point; a session finishing sweeps a scan band.
//   RATE   a 24×5 dot meter beside today's tokens in the HUD, fed by how fast text arrives.
// Motion 'full' runs both, 'quiet' keeps the meter only, 'off' (or reduced motion) runs nothing.
// Frames are requested only while some dot is still lit.
const DOT_PITCH=14,DOT_OFFSET=6,DOT_SIZE=2,GRID_CROSS=56,GRID_FIRST=20;
const dotAt=i=>i*DOT_PITCH+DOT_OFFSET;
const RATE_COLS=24,RATE_ROWS=5,RATE_PITCH=3,RATE_TICK=90;
// Characters per second mapped onto the meter's five rows (log scale: a trickle still shows).
function dotRateLevel(charsPerSecond){return Math.max(0,Math.min(1,Math.log10(1+Math.max(0,charsPerSecond))/Math.log10(1+600)));}
function dotStageRoot(){return document.querySelector('[data-phase]:has([data-composer-card])');}
function runningSessions(snapshot){let n=0;for(const status of snapshot?.values?.()??[])if(status?.running===true)n++;return n;}

// The ring lights the cells whose distance falls in (r − band, r + .35 band). Each row resolves
// the x span that can hold the annulus, so the loop visits the ring instead of the whole grid and
// only hits pay for a square root. Exported for the numeric-equivalence test.
function dotRingEnergy(energy,cols,rows,wave,r,band,fade){
  const outer=r+band*.35,inner=r-band;
  if(outer<=0)return;
  const outer2=outer*outer,inner2=inner>0?inner*inner:0;
  for(let y=0;y<rows;y++){
    const dy=dotAt(y)-wave.y,dy2=dy*dy;
    if(dy2>=outer2)continue;
    const xOut=Math.sqrt(outer2-dy2);
    const x0=Math.max(0,Math.ceil((wave.x-xOut-DOT_OFFSET)/DOT_PITCH));
    const x1=Math.min(cols-1,Math.floor((wave.x+xOut-DOT_OFFSET)/DOT_PITCH));
    for(let x=x0;x<=x1;x++){
      const d2=(dotAt(x)-wave.x)**2+dy2;
      if(d2<=inner2||d2>=outer2)continue;
      const d=Math.sqrt(d2)-r,k=y*cols+x,v=(1-Math.abs(d)/band)*fade;
      if(v>energy[k])energy[k]=v;
    }
  }
}
function createDotMotion({getMotion,statusSource}){
  // Without a canvas, observers or frames (a test sandbox, an old host) the skin still loads; the
  // dots simply stay off.
  const probe=typeof document!=='undefined'?document.createElement?.('canvas'):null;
  if(!probe?.getContext||typeof MutationObserver!=='function'||typeof ResizeObserver!=='function'||typeof requestAnimationFrame!=='function')
    return {attachRate(){},dispose(){}};
  const allowed=kind=>{const m=getMotion();return m!=='off'&&(m==='full'||kind!=='field');};
  // The workspace colour only changes on a switch, but the field asks for it several times a
  // frame: read it on a short lease instead of going through the style system on every pass.
  let rgb=null,rgbAt=-1/0;
  const wsRgb=()=>{
    const now=performance.now();
    if(rgb&&now-rgbAt<500)return rgb;
    const rootStyle=getComputedStyle(document.documentElement);
    const value=rootStyle.getPropertyValue('--acid-ws-context').trim()||rootStyle.getPropertyValue('--acid-lime').trim()||'#C5FA31';
    const n=parseInt(value.replace('#','').slice(0,6),16);
    rgb=Number.isNaN(n)?[197,250,49]:[n>>16&255,n>>8&255,n&255];rgbAt=now;return rgb;
  };
  /* FIELD */
  const field=document.createElement('canvas');field.className='acid-dots-field';field.setAttribute('aria-hidden','true');field.dataset.acidMotionOwned='';
  const fctx=field.getContext('2d');
  let root=null,cols=0,rows=0,fw=0,fh=0,energy=new Float32Array(0);
  const waves=[];let head=null,incoming=0,lastText=null;
  const at=i=>i*DOT_PITCH+DOT_OFFSET;
  const resize=()=>{
    if(!root)return;const r=root.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);
    fw=r.width;fh=r.height;field.width=Math.round(fw*dpr);field.height=Math.round(fh*dpr);fctx?.setTransform(dpr,0,0,dpr,0,0);
    // A resize or zoom can leave the canvas partially stale: wipe it and forget the old box.
    if(fctx)fctx.clearRect(0,0,fw,fh);dirty=null;
    cols=Math.ceil(fw/DOT_PITCH);rows=Math.ceil(fh/DOT_PITCH);energy=new Float32Array(cols*rows);
  };
  const sizeObserver=new ResizeObserver(resize);
  // The writing point and the arrival rate come from the conversation's own DOM: text nodes added
  // or grown outside the composer.
  const textObserver=new MutationObserver(records=>{
    for(const record of records){
      const target=record.target;
      if(target.nodeType===1&&target.closest?.('[data-composer-card],[data-acid-motion-owned]'))continue;
      if(target.parentElement?.closest?.('[data-composer-card],[data-acid-motion-owned]'))continue;
      if(record.type==='characterData'){const grown=(target.data?.length??0)-(record.oldValue?.length??0);if(grown>0){incoming+=grown;lastText=target;}}
      else for(const node of record.addedNodes){const length=node.textContent?.length??0;if(length){incoming+=length;lastText=node.nodeType===3?node:node.lastChild&&node.lastChild.nodeType===3?node.lastChild:node;}}
    }
    if(incoming)kick();
  });
  function attach(){
    const next=dotStageRoot();
    if(next===root)return root;
    textObserver.disconnect();sizeObserver.disconnect();
    if(root)delete root.dataset.acidDots;
    root=next;
    if(!root){field.remove();return null;}
    root.dataset.acidDots='';root.prepend(field);sizeObserver.observe(root);resize();
    textObserver.observe(root,{subtree:true,childList:true,characterData:true,characterDataOldValue:true});
    return root;
  }
  // Re-attach only when the stage actually went away. Querying the document with :has() once a
  // second is the most expensive selector in the file and bought nothing while the root stayed put.
  const rootTimer=setInterval(()=>{if(getMotion()==='off')return;if(root&&root.isConnected)return;attach();},1000);
  const local=rect=>{const b=root.getBoundingClientRect();return {x:rect.left-b.left,y:rect.top-b.top,w:rect.width,h:rect.height};};
  function ring(){
    if(!allowed('field')||!attach())return;
    const card=root.querySelector('[data-composer-card]');if(!card)return;
    const p=local(card.getBoundingClientRect());waves.push({kind:'ring',x:p.x+p.w/2,y:p.y,t0:performance.now()});kick();
  }
  function scan(){if(!allowed('field')||!attach())return;waves.push({kind:'scan',t0:performance.now()});kick();}
  function writingPoint(){
    if(!lastText?.isConnected||!root?.contains(lastText))return null;
    try{
      let rect;
      if(lastText.nodeType===3){const range=document.createRange();const len=lastText.data.length;range.setStart(lastText,Math.max(0,len-1));range.setEnd(lastText,len);rect=range.getBoundingClientRect();}
      else rect=lastText.getBoundingClientRect();
      return rect&&(rect.width||rect.height)?local(rect):null;
    }catch{return null;}
  }
  function feed(now){
    for(let i=waves.length-1;i>=0;i--){
      const w=waves[i],t=(now-w.t0)/1000;
      if(w.kind==='ring'){
        const r=t*900,band=46;if(r>Math.hypot(fw,fh)){waves.splice(i,1);continue;}
        const house=HOUSE_WAVES[houseKey()];
        if(house)houseWaveEnergy(energy,cols,rows,w,r,band*1.5,1-t*.45,house);else dotRingEnergy(energy,cols,rows,w,r,band,1-t*.45);
      }else{
        const yPos=t*1100-40;if(yPos>fh+40){waves.splice(i,1);continue;}
        for(let y=0;y<rows;y++){const d=Math.abs(at(y)-yPos);if(d<34)for(let x=0;x<cols;x++){const k=y*cols+x;energy[k]=Math.max(energy[k],(1-d/34)*(x%4===0?1:.7));}}
      }
    }
    if(head){
      const cx=Math.round((head.x+head.w-DOT_OFFSET)/DOT_PITCH),cy=Math.round((head.y+head.h/2-DOT_OFFSET)/DOT_PITCH);
      for(let n=0;n<4;n++){const x=cx-Math.floor(Math.random()*6),y=cy+Math.floor(Math.random()*3)-1;if(x>=0&&y>=0&&x<cols&&y<rows)energy[y*cols+x]=Math.max(energy[y*cols+x],.55+Math.random()*.45);}
      head=null;
    }
  }
  // Erasing the whole surface every frame costs as much as painting it. The canvas is only dirty
  // where the previous frame drew, and every earlier frame erased exactly that box, so clearing
  // the last box is enough — the field stays transparent everywhere else.
  let dirty=null;
  const styles=new Map();
  const alphaStyle=(r,g,b,v)=>{
    const bucket=Math.round(Math.min(1,v)*12),key=bucket+'|'+r+'|'+g+'|'+b;
    let style=styles.get(key);
    if(style===undefined){style='rgba('+r+','+g+','+b+','+(bucket/12)+')';styles.set(key,style);}
    return style;
  };
  let lastWipe=-Infinity;
  function drawField(now){
    if(!fctx)return false;
    const [r,g,b]=wsRgb();
    // Incremental erasing depends on the previous box being exact. A missed frame (a resize, a
    // suspended rAF, a zoom that changes the device pixel ratio) can leave a speck behind forever,
    // so a full wipe lands at most 1.75 s after the previous one. Wall time, not frame count: under
    // load the frame rate drops and a frame-counted wipe would stretch exactly when specks are
    // most likely, and a high refresh rate would wipe twice as often as needed. The lit dots are
    // repainted right after, so the picture does not change.
    if(typeof now==='number'&&now-lastWipe>=1750){fctx.clearRect(0,0,fw,fh);dirty=null;lastWipe=now;}
    else if(dirty)fctx.clearRect(dirty[0],dirty[1],dirty[2]-dirty[0],dirty[3]-dirty[1]);
    const house=HOUSE_WAVES[houseKey()];
    let lit=false,x0=1/0,y0=1/0,x1=-1/0,y1=-1/0;
    for(let k=0;k<energy.length;k++){
      const v=energy[k];if(v<.02){energy[k]=0;continue;}lit=true;
      const x=at(k%cols),y=at(Math.floor(k/cols)),node=(x-GRID_FIRST)%GRID_CROSS===0&&(y-GRID_FIRST)%GRID_CROSS===0;
      fctx.fillStyle=alphaStyle(r,g,b,Math.min(1,v)*(node?1:.75));
      if(house){
        // a company's dots are bigger than the grid's, and every fifth carries its second colour
        if((k*7)%5===0)fctx.fillStyle=alphaStyle(...house.tint,Math.min(1,v));
        house.dot(fctx,x,y,Math.min(1,v));
        if(x-18<x0)x0=x-18;if(x+24>x1)x1=x+24;if(y-18<y0)y0=y-18;if(y+18>y1)y1=y+18;
      }else if(node){
        fctx.fillRect(x-5,y,11,1);fctx.fillRect(x,y-5,1,11);
        if(x-5<x0)x0=x-5;if(x+6>x1)x1=x+6;if(y-5<y0)y0=y-5;if(y+6>y1)y1=y+6;
      }else{
        fctx.fillRect(x,y,DOT_SIZE,DOT_SIZE);
        if(x<x0)x0=x;if(x+DOT_SIZE>x1)x1=x+DOT_SIZE;if(y<y0)y0=y;if(y+DOT_SIZE>y1)y1=y+DOT_SIZE;
      }
      energy[k]=v*.88;
    }
    dirty=lit?[x0,y0,x1,y1]:null;
    return lit;
  }
  /* RATE */
  let meter=null,mctx=null,history=new Array(RATE_COLS).fill(0),lastTick=0,arrived=0,running=runningSessions(statusSource.getSnapshot());
  let paintedColor=null,paintedHouse=null,inkHouse=null,ink='',inkAt=-Infinity;
  // A contract's line colour is stable. Recheck periodically for late styles, and immediately
  // when the company changes. Keep this cache local to the mounted controller.
  function meterColor(house,now,lit){
    if(house&&(house!==inkHouse||now-inkAt>=500)){
      ink=getComputedStyle(document.documentElement).getPropertyValue('--line').trim();inkAt=now;
    }
    inkHouse=house;
    if(house&&ink)return ink;
    return lit?`rgb(${wsRgb().join(',')})`:null;
  }
  function drawRate(now,force=false){
    if(!mctx)return false;
    let changed=false;
    if(now-lastTick>=RATE_TICK){
      const seconds=lastTick?(now-lastTick)/1000:RATE_TICK/1000;lastTick=now;
      const level=running>0||arrived?dotRateLevel(arrived/seconds):0;arrived=0;
      const height=Math.round(level*RATE_ROWS);
      changed=history.some((h,i)=>h!==(history[i+1]??height));
      history.push(height);history.shift();
    }else if(!force){
      // The meter only changes every RATE_TICK. Between those ticks the loop stays alive while
      // a session runs, but it no longer rebuilds 120 cells and their colours on every frame.
      return running>0||arrived>0||history.some(h=>h>0);
    }
    const litHistory=history.some(h=>h>0),more=running>0||litHistory||arrived>0;
    const house=HOUSE_METERS[houseKey()],color=meterColor(house,now,litHistory);
    if(!force&&!changed&&house===paintedHouse&&color===paintedColor)return more;
    paintedHouse=house;paintedColor=color;mctx.clearRect(0,0,RATE_COLS*RATE_PITCH,RATE_ROWS*RATE_PITCH);
    if(house){houseMeter(mctx,house,history,color);return more;}
    for(let x=0;x<RATE_COLS;x++){
      const h=history[x];
      for(let y=0;y<RATE_ROWS;y++){
        const lit=RATE_ROWS-1-y<h,base=y===RATE_ROWS-1;
        mctx.fillStyle=lit?color:base?'rgba(236,236,232,.35)':'rgba(255,255,255,.07)';
        mctx.fillRect(x*RATE_PITCH,y*RATE_PITCH,2,2);
      }
    }
    return more;
  }
  /* loop */
  // The field is only walked while it has something to show; a long-running session keeps the
  // loop alive for the meter without touching the 5 000-odd field dots every frame.
  let frame=0,disposed=false,fieldLit=false;
  function tick(now){
    frame=0;if(disposed)return;
    if(incoming){arrived+=incoming;if(allowed('field'))head=writingPoint();incoming=0;}
    let more=false;
    if(allowed('field')&&root){if(fieldLit||waves.length||head){feed(now);fieldLit=drawField(now);}more=fieldLit||waves.length>0;}
    else if(root&&fctx&&fieldLit){fctx.clearRect(0,0,fw,fh);waves.length=0;energy.fill(0);fieldLit=false;}
    if(allowed('rate'))more=drawRate(now)||more;
    if(more)frame=requestAnimationFrame(tick);
  }
  function kick(){if(!frame&&!disposed&&getMotion()!=='off')frame=requestAnimationFrame(tick);}
  // Sending: Enter in the composer (not Shift+Enter, not while composing text) or its send key.
  const onKey=event=>{if(event.key==='Enter'&&!event.shiftKey&&!event.isComposing&&event.target?.closest?.('[data-composer-card]')&&(event.target.textContent||event.target.value||'').trim())ring();};
  const onClick=event=>{const button=event.target?.closest?.('[data-composer-card] button');if(button&&button.matches(moduleSelector('.GRgSLq_primary,.RlGAzG_primary')))ring();};
  document.addEventListener('keydown',onKey,true);document.addEventListener('click',onClick,true);
  // A session finishing sweeps the scan band; any running session keeps the meter alive.
  const unsubscribe=statusSource.subscribe(()=>{const next=runningSessions(statusSource.getSnapshot());if(next<running)scan();running=next;kick();});
  attach();
  return {
    attachRate(canvas){
      meter=canvas||null;mctx=meter?.getContext?.('2d')??null;
      if(mctx){meter.width=RATE_COLS*RATE_PITCH*2;meter.height=RATE_ROWS*RATE_PITCH*2;mctx.setTransform(2,0,0,2,0,0);drawRate(performance.now(),true);kick();}
    },
    dispose(){
      disposed=true;cancelAnimationFrame(frame);clearInterval(rootTimer);unsubscribe();
      document.removeEventListener('keydown',onKey,true);document.removeEventListener('click',onClick,true);
      textObserver.disconnect();sizeObserver.disconnect();field.remove();if(root)delete root.dataset.acidDots;root=null;
    }
  };
}
