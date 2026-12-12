// Signing a contract: how the seven short films (house-films.js) are drawn and played.
//   arrive   the company walks in over the screen as it stands
//   cards    a second of hard cuts: one flat picture after another, broken at every cut
//   stage    its mark is made the way it makes things, and its liaison says one line
//   seal     the page is shut in the company's own colour; the skin changes behind it, and it opens
// The look is the game's own company films: flat colour and hard edges, no shading, no gradients;
// black margins with bitten corners; data everywhere; and the picture only breaks on a cut.
// Every frame is drawn from the clock alone, so any moment can be looked at on its own, a skip is
// only a jump to the seal, and nothing is left behind when it ends.
const LINK=Object.freeze({cards:860,stage:1860,said:2420,read:3700,seal:4300,swap:4860,end:5540});
const linkK=(t,a,b)=>t<=a?0:t>=b?1:(t-a)/(b-a);
const linkMix=(a,b,k)=>a+(b-a)*k;
const linkIn=k=>k*k*k,linkOut=k=>1-Math.pow(1-k,3),linkBoth=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
const linkBack=k=>{const c=1.9;return k<=0?0:1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2);};
const linkStep=(k,n)=>Math.floor(k*n+.0001)/n;
const linkSnap=(v,s)=>Math.round(v/s)*s;
const linkHash=(a,b=0)=>{let h=a*374761393+b*668265263|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296;};
// How hard the picture is knocked `ms` after a blow landed at `at`.
const linkKnock=(t,at,force)=>t<at?0:force*Math.exp((at-t)/85)*Math.cos((t-at)/17);

/* ───────── marks and type ───────── */
function linkLogo(c,S,x,y,size,fill){c.save();c.translate(x,y);c.scale(size/128,size/128);c.translate(-64,-64);c.fillStyle=fill;c.fill(S.logo);c.restore();}
function linkLogoLine(c,S,x,y,size,color,width=1){c.save();c.translate(x,y);c.scale(size/128,size/128);c.translate(-64,-64);c.strokeStyle=color;c.lineWidth=width*128/size;c.stroke(S.logo);c.restore();}
// Run `draw` inside the mark, in the mark's own 128-unit space.
function linkInLogo(c,S,x,y,size,draw){c.save();c.translate(x,y);c.scale(size/128,size/128);c.translate(-64,-64);c.clip(S.logo);draw();c.restore();}
function linkTape(c,x,y,w,h,s,a,b,slide=0){c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.fillStyle=a;c.fillRect(x,y,w,h);c.fillStyle=b;for(let i=-h-s*2+(slide%(s*2));i<w+s*2;i+=s*2){c.beginPath();c.moveTo(x+i,y+h);c.lineTo(x+i+h,y);c.lineTo(x+i+h+s,y);c.lineTo(x+i+s,y+h);c.closePath();c.fill();}c.restore();}
function linkWord(c,S,text,x,y,size,fill,{face=S.display,weight=900,align='center',space=0,max=0}={}){
  c.save();c.font=`${weight} ${size}px ${face}`;c.textAlign=align;c.textBaseline='middle';if('letterSpacing' in c)c.letterSpacing=space+'px';
  if(max){const wide=c.measureText(text).width;if(wide>max){size*=max/wide;c.font=`${weight} ${size}px ${face}`;}}
  c.fillStyle=fill;c.fillText(text,x,y);c.restore();
}
function linkTag(c,S,text,x,y,fill,{size=10,align='left',space=2}={}){linkWord(c,S,text,x,y,size,fill,{face:S.mono,weight:700,align,space});}
// A word `wide` across, torn into rows that slip sideways, with flat ghosts behind the slips.
function linkTorn(c,S,text,x,y,size,fill,{t=0,e=0,ghost=[],rows=9,wide=0,stretch=1,...type}={}){
  c.save();
  if(wide){c.font=`${type.weight??900} ${size}px ${type.face??S.display}`;size*=wide/Math.max(1,c.measureText(text).width);}
  c.translate(x,y);c.scale(1,stretch);
  if(e<=0||S.calm)linkWord(c,S,text,0,0,size,fill,type);
  else{
    const f=Math.floor(t/45),top=-size*.62,h=size*1.24/rows;
    for(let i=0;i<rows;i++){
      const r=linkHash(i,f),dx=r<.2+e*.5?linkSnap((linkHash(i,f+9)-.5)*size*1.5*e,4):0;
      c.save();c.beginPath();c.rect(-1e4,top+i*h,2e4,h+.5);c.clip();
      if(dx)ghost.forEach((g,j)=>linkWord(c,S,text,dx*(j?-.8:.45),0,size,g,type));
      linkWord(c,S,text,dx,0,size,fill,type);c.restore();
    }
  }
  c.restore();
}
function linkWrap(c,text,width){
  const out=[];let row='';
  for(const part of text.match(/[\x21-\x7e’]+\s*|\s+|[^\x00-\x7f]/g)??[text]){
    if(row&&c.measureText(row+part.trimEnd()).width>width&&!/^[，。！？、…；：]/.test(part)){out.push(row.trimEnd());row='';}
    row+=part;
  }
  if(row)out.push(row.trimEnd());return out;
}
// The liaison: a name plate, then the line typed under it behind a block cursor.
function linkSay(c,S,t,{x,y,w,size=15,ink,plate,on,face=S.mono,weight=400,align='left',ghost}){
  const k=linkStep(linkOut(linkK(t,LINK.said-180,LINK.said)),6);if(!k)return y;
  const who=S.f.handler,fs=Math.max(13,size),lead=fs*1.72;
  c.save();c.textBaseline='middle';c.textAlign='left';
  if('letterSpacing' in c)c.letterSpacing='1.5px';
  c.font=`700 ${fs}px ${S.mono}`;const pw=c.measureText(who).width+fs*1.5,ph=fs*1.9,px=align==='center'?x+(w-pw)/2:x;
  c.save();c.beginPath();c.rect(px,y,pw*k,ph);c.clip();c.fillStyle=plate;c.fillRect(px,y,pw,ph);c.fillStyle=on;c.fillText(who,px+fs*.75,y+ph/2+1);c.restore();
  if('letterSpacing' in c)c.letterSpacing='0px';
  c.font=`${weight} ${fs}px ${face}`;
  const rows=linkWrap(c,S.line,w);let left=Math.ceil(S.line.length*linkK(t,LINK.said,LINK.read)),at=y+ph+fs*1.15;const done=left>=S.line.length;
  for(const row of rows){
    const text=row.slice(0,Math.max(0,left)),more=left>0&&left<=row.length&&!done;left-=row.length;
    if(text){
      const tx=align==='center'?x+(w-c.measureText(row).width)/2:x;
      if(ghost)for(const [dx,color] of ghost){c.fillStyle=color;c.fillText(text,tx+dx,at);}
      c.fillStyle=ink;c.fillText(text,tx,at);
      if(more){c.fillStyle=plate;c.fillRect(tx+c.measureText(text).width+3,at-fs*.55,fs*.62,fs*1.1);}
    }
    at+=lead;
  }
  c.restore();return at;
}

/* ───────── data ───────── */
function linkCode(seed,n){let s='';for(let i=0;i<n;i++)s+='0123456789ABCDEF'[Math.floor(linkHash(seed,i)*16)];return s;}
// One row of a readout: the company's own words among hexadecimal.
function linkRow(S,i,f,length){
  const id=f?'':i+'|'+length,kept=id&&S.rows[id];if(kept)return kept;
  let s='';for(let j=0;s.length<length;j++){const r=linkHash(i*31+j,f);s+=r<.17?S.film.voc[Math.floor(linkHash(i+j*7,f+1)*S.film.voc.length)]+' ':linkCode(i*977+j*13+f,r<.5?4:r<.8?2:8)+(r>.72?' / ':' ');}
  s=s.slice(0,length);if(id)S.rows[id]=s;return s;
}
// A wall of it. A quarter of the rows will not hold still; `hot` blocks run through it.
function linkWall(c,S,x,y,w,h,{size=10,color,hot,t=0,seed=0,lead=1.5,busy=.25}={}){
  c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.font=`700 ${size}px ${S.mono}`;c.textBaseline='top';c.textAlign='left';
  const length=Math.ceil(w/(size*.58))+2,rows=Math.ceil(h/(size*lead)),f=Math.floor(t/70)+1;
  for(let i=0;i<rows;i++){
    c.fillStyle=color;c.fillText(linkRow(S,i+seed,linkHash(i,seed+3)<busy?f:0,length),x,y+i*size*lead);
    if(hot&&linkHash(i+seed,9+Math.floor(t/110))>.9){c.fillStyle=hot;c.fillRect(x+linkSnap(linkHash(i,f+5)*w*.8,size),y+i*size*lead-1,size*(3+linkHash(i,f+6)*9),size*lead*.86);}
  }
  c.restore();
}
function linkBars(c,x,y,w,h,color,seed=8,k=1){c.fillStyle=color;let bx=0;for(let i=0;bx<w;i++){const bw=1+Math.floor(linkHash(i,seed)*5);if(bx/w<k)c.fillRect(x+bx,y,Math.min(bw,w-bx),h);bx+=bw+2+Math.floor(linkHash(i,seed+1)*4);}}
function linkCross(c,x,y,s,color,width=1){c.fillStyle=color;c.fillRect(x-s,y-width/2,s*2,width);c.fillRect(x-width/2,y-s,width,s*2);}
function linkBox(c,x,y,w,h,l,color,width=2){c.strokeStyle=color;c.lineWidth=width;for(const sx of[0,1])for(const sy of[0,1]){const px=x+w*sx,py=y+h*sy,dx=sx?-l:l,dy=sy?-l:l;c.beginPath();c.moveTo(px+dx,py);c.lineTo(px,py);c.lineTo(px,py+dy);c.stroke();}}
function linkLabel(c,S,text,x,y,bg,fg,size=11){c.save();c.font=`700 ${size}px ${S.mono}`;if('letterSpacing' in c)c.letterSpacing='1px';const w=c.measureText(text).width+size;c.fillStyle=bg;c.fillRect(x,y,w,size*1.7);c.fillStyle=fg;c.textBaseline='middle';c.textAlign='left';c.fillText(text,x+size/2,y+size*.88);c.restore();return w;}
// Ground noise: rows of short dashes, never smooth.
function linkGrain(c,S,x,y,w,h,color,{density=.5,t=0,rate=80}={}){
  const f=Math.floor(t/rate),ox=linkSnap(linkHash(f,1)*250,5),oy=linkSnap(linkHash(f,2)*250,5);
  c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.translate(-ox,-oy);c.fillStyle=S.grain(c,color,density);c.fillRect(x+ox,y+oy,w,h);c.restore();
}

/* ───────── breaking ───────── */
// Break the picture that is on the canvas. e is how badly, 0 to 1. Rows torn sideways, one column
// pulled along a row, cells put down somewhere else, a patch gone coarse, a bar of flat colour.
// `open` is for a picture with holes in it: what is torn away shows the page behind.
function linkBreak(c,W,H,t,S,e,{seed=0,top=0,bottom=H,open=false}={}){
  if(e<=.02||S.calm||!c.canvas.width)return;
  const f=Math.floor(t/42)+seed*131,q=S.dpr,a=c.canvas,b=S.shot??=document.createElement('canvas');
  if(b.width!==a.width||b.height!==a.height){b.width=a.width;b.height=a.height;}
  const g=b.getContext('2d');g.globalCompositeOperation='copy';g.drawImage(a,0,0);
  const put=(sx,sy,sw,sh,dx,dy,dw,dh)=>{if(open)c.clearRect(dx,dy,dw,dh);c.drawImage(b,sx*q,sy*q,sw*q,sh*q,dx,dy,dw,dh);};
  c.save();c.imageSmoothingEnabled=false;
  const n=Math.round(3+11*e),colors=S.film.flat;
  for(let i=0;i<n;i++){
    const r=linkHash(i,f),y=linkSnap(linkMix(top,bottom,linkHash(i,f+1)),6),h=Math.min(bottom-y,linkSnap(6+linkHash(i,f+2)**2*H*.2*e,3)),x=linkSnap(linkHash(i,f+4)*W,8);if(h<=0)continue;
    if(r<.52){const dx=linkSnap((linkHash(i,f+3)-.5)*W*.5*e,8);if(open)c.clearRect(0,y,W,h);c.drawImage(b,0,y*q,W*q,h*q,dx,y,W,h);}
    else if(r<.66){const w=linkSnap(W*(.12+.4*linkHash(i,f+5)),8);c.drawImage(b,Math.min(a.width-2,x*q),y*q,1,h*q,x,y,w,h);}
    else if(r<.88){const cell=linkSnap(18+linkHash(i,f+6)*30,6);for(let j=0;j<7;j++){const gx=x+linkSnap((linkHash(i*9+j,f)-.5)*cell*10,cell),gy=linkSnap(Math.min(bottom-cell,Math.max(top,y+(linkHash(i*9+j,f+1)-.5)*cell*5)),cell);put(linkHash(i*9+j,f+2)*W*.9,linkMix(top,bottom-cell,linkHash(i*9+j,f+3)),cell*(1+j%3),cell,gx,gy,cell*(1+j%3),cell);}}
    else{c.fillStyle=colors[Math.floor(linkHash(i,f+7)*colors.length)];c.fillRect(x,y,linkSnap(30+linkHash(i,f+8)*W*.24,6),Math.max(3,h*.4));}
  }
  if(e>.4&&!open){
    const px=20,w=linkSnap(W*(.2+.2*linkHash(f,31)),px),h=linkSnap((bottom-top)*.34,px),x=linkSnap(linkHash(f,32)*(W-w),px),y=linkSnap(linkMix(top,bottom-h,linkHash(f,33)),px),m=S.tiny??=document.createElement('canvas');
    if(w>0&&h>0){m.width=w/px;m.height=h/px;m.getContext('2d').drawImage(b,x*q,y*q,w*q,h*q,0,0,w/px,h/px);c.drawImage(m,0,0,w/px,h/px,x,y,w,h);}
  }
  c.restore();
}
// Stray data landing on a page that does not know yet.
function linkStray(c,W,H,t,S,e){
  if(S.calm)return;const f=Math.floor(t/60),n=Math.round(14*e),colors=S.film.flat;
  for(let i=0;i<n;i++){const x=linkSnap(linkHash(i,f)*W,8),y=linkSnap(linkHash(i,f+1)*H,8),w=linkSnap(16+linkHash(i,f+2)**2*W*.22,8),h=linkSnap(5+linkHash(i,f+3)*20,4);c.fillStyle=colors[i%colors.length];c.fillRect(x,y,w,h);if(w>90&&h>12)linkTag(c,S,linkRow(S,i,f,12),x+6,y+h/2+1,S.film.ground,{size:9,space:1});}
}
// The black margins: bitten corners, crosses, and print too small to be for you.
function linkMargin(c,W,H,bar,t,S,fresh){
  const j=fresh&&!S.calm?linkSnap((linkHash(Math.floor(t/42),4)-.5)*60,6):0,n=Math.max(8,Math.round(H*.016)),low=H-bar;
  c.fillStyle='#000';c.fillRect(0,0,W,bar);c.fillRect(0,low,W,bar);
  for(const [x,w] of[[W*.03+j,W*.1],[W*.86-j,W*.11]]){c.fillRect(x,bar-1,w,n);c.fillRect(x+w*.12,bar-1,w*.5,n*1.7);c.fillRect(x+w*.1,low-n+1,w,n);c.fillRect(x+w*.5,low-n*1.7+1,w*.42,n*1.7);}
  c.save();c.globalCompositeOperation='difference';for(const x of[22,W-22])for(const y of[bar+22,low-22])linkCross(c,x,y,8,'#fff');c.restore();
  const dim='#6A6E6A',s=9,mid=bar/2;
  linkLogo(c,S,W*.035,mid,18,'#B9BDB8');linkTag(c,S,S.f.name.toUpperCase()+' // LIAISON CHANNEL',W*.035+18,mid,'#B9BDB8',{size:s});
  linkCross(c,W*.36,mid,5,dim);linkTag(c,S,'T+'+(t/1000).toFixed(2).padStart(5,'0'),W*.36+14,mid,dim,{size:s});
  linkTag(c,S,linkRow(S,77,Math.floor(t/140)+1,34),W*.965,mid,dim,{size:s,align:'right'});
  linkBars(c,W*.035,low+mid-6,W*.08,12,dim,S.key.length);linkTag(c,S,linkRow(S,41,0,26),W*.035+W*.09,low+mid,dim,{size:s});linkCross(c,W*.36,low+mid,5,dim);
}

// What a film needs besides the clock: the mark, the line, the type and two textures.
function linkSet(key,lang){
  const f=FACTIONS[key],style=getComputedStyle(document.documentElement),face=(name,fallback)=>style.getPropertyValue(name).trim()||fallback;
  const tiles={},tile=(id,w,h,paint)=>c=>{if(!tiles[id]){const a=document.createElement('canvas');a.width=w;a.height=h;paint(a.getContext('2d'));tiles[id]=c.createPattern(a,'repeat');}return tiles[id];};
  return {f,key,lang,film:HOUSE_FILMS[key],rows:{},logo:new Path2D(f.logo),fang:new Path2D(factionFang(0)),line:f.line[lang]||f.line.zh,dpr:1,calm:false,
    display:face('--acid-display',"'Arial Black',sans-serif"),mono:face('--acid-mono','Consolas,monospace'),serif:'"Noto Serif SC","Source Han Serif SC",SimSun,Georgia,serif',
    grain:(c,color,density)=>tile('g'+color+density,250,250,p=>{p.fillStyle=color;for(let y=0;y<50;y++)for(let x=0;x<250;){const w=2+Math.floor(linkHash(x,y)*12);if(linkHash(x+7,y+3)<density)p.fillRect(x,y*5+1,w,2.6);x+=w+2;}})(c),
    stitch:(c,a,b)=>tile('s'+a+b,24,24,p=>{p.fillStyle=a;p.fillRect(0,0,24,24);p.fillStyle=b;for(const[x,y]of[[0,0],[12,12]])for(let i=0;i<4;i++){p.fillRect(x+i*3,y+i*3,3,3);p.fillRect(x+9-i*3,y+i*3,3,3);}})(c)};
}
function linkFrame(c,W,H,t,S){
  c.setTransform(S.dpr,0,0,S.dpr,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.clearRect(0,0,W,H);c.save();
  const film=S.film,n=film.cards.length,each=(LINK.stage-LINK.cards)/n,bar=Math.round(H*.1),P=H-bar*2;
  if(t<LINK.cards){linkStray(c,W,H,t,S,1-linkK(t,0,620));film.arrive(c,W,H,t,S);linkBreak(c,W,H,t,S,.16+.5*linkK(t,LINK.cards-160,LINK.cards));}
  else if(t<LINK.seal+500){
    const i=Math.floor((t-LINK.cards)/each),cut=t<LINK.stage?LINK.cards+i*each:LINK.stage;
    c.fillStyle='#000';c.fillRect(0,0,W,H);c.save();c.beginPath();c.rect(0,bar,W,P);c.clip();c.translate(0,bar);
    if(t<LINK.stage){c.fillStyle=film.ground;c.fillRect(0,0,W,P);film.cards[i](c,W,P,t-cut,S);}else film.stage(c,W,P,t,S);
    c.restore();linkMargin(c,W,H,bar,t,S,t-cut<90);
    // broken on the cut, and three times more while the liaison is speaking
    let e=.9*(1-linkK(t,cut,cut+100));for(const at of[LINK.said-60,linkMix(LINK.said,LINK.read,.55),LINK.seal-130])if(t>=at&&t<at+100)e=Math.max(e,.34);
    if(t<LINK.seal)linkBreak(c,W,H,t,S,e,{top:bar,bottom:H-bar});
  }
  c.restore();
  if(t>=LINK.seal){
    c.save();film.seal(c,W,H,t,S);c.restore();
    const hit=LINK.seal+360;
    if(t<LINK.swap)linkBreak(c,W,H,t,S,t<hit?0:.7*(1-linkK(t,hit,hit+110)),{seed:3});
    else linkBreak(c,W,H,t,S,.75*linkK(t,LINK.swap+70,LINK.swap+200)*(1-linkK(t,LINK.end-120,LINK.end)),{seed:5,open:true});
  }
}

// Play it. A click or Escape jumps to the seal; with motion off the change is immediate; quiet
// motion starts with the mark already standing and breaks nothing. Returns the skip.
let linkPlaying=null;
function playFactionLink(key,{getMotion,onSwap,lang='zh'}={}){
  const motion=getMotion?.()??'full',ready=FACTIONS[key]&&HOUSE_FILMS[key]&&typeof document!=='undefined'&&motion!=='off';
  linkPlaying?.();linkPlaying=null;
  const canvas=ready?document.createElement('canvas'):null,c=canvas?.getContext?.('2d');
  if(!c||typeof Path2D!=='function'||typeof requestAnimationFrame!=='function'){onSwap?.();return()=>{};}
  const ov=document.createElement('div');ov.className='acid-link';ov.setAttribute('aria-hidden','true');ov.dataset.faction=key;ov.dataset.acidMotionOwned='';
  const hint=document.createElement('div');hint.className='acid-link-skip';hint.innerHTML=`<kbd>Esc</kbd> ${lang==='en'?'Skip':'跳过'}`;ov.append(canvas,hint);
  const S=linkSet(key,lang);S.calm=motion==='quiet';let W=0,H=0,t=S.calm?LINK.said-200:0,last=0,frame=0,swapped=false,over=false;
  const size=()=>{W=innerWidth;H=innerHeight;S.dpr=Math.min(devicePixelRatio||1,1.5,2200/W);canvas.width=Math.round(W*S.dpr);canvas.height=Math.round(H*S.dpr);};
  const swap=()=>{if(swapped)return;swapped=true;ov.classList.add('is-open');onSwap?.();};
  const end=()=>{if(over)return;over=true;cancelAnimationFrame(frame);clearTimeout(guard);removeEventListener('keydown',onKey,true);removeEventListener('resize',size);swap();ov.remove();if(linkPlaying===end)linkPlaying=null;
    // and the first parcel goes down the company's own line
    if(activeHouseLine)setTimeout(()=>activeHouseLine?.send(),700);};
  const skip=()=>{if(t<LINK.seal)t=LINK.seal;};
  const onKey=event=>{if(event.key==='Escape'&&!swapped){event.preventDefault();event.stopPropagation();skip();}};
  const tick=now=>{
    if(over)return;
    // A late frame holds the film, it does not cut it: the change of skin itself is one long frame.
    t+=Math.min(48,last?now-last:16);last=now;
    try{linkFrame(c,W,H,t,S);}catch{end();return;}
    if(t>=LINK.swap)swap();
    if(t>=LINK.end){end();return;}
    frame=requestAnimationFrame(tick);
  };
  size();document.body.append(ov);linkPlaying=end;
  ov.addEventListener('click',skip);addEventListener('keydown',onKey,true);addEventListener('resize',size);
  // a hidden window draws nothing; the contract is signed all the same
  const guard=setTimeout(end,12000);
  frame=requestAnimationFrame(tick);
  return skip;
}
