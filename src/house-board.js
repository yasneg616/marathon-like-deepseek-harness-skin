// Picking a company on the contract board. A picked card is not tinted, it is filled the way that
// company fills things: data fed in by the row, crude pumped up, hatch off the conveyor, paint,
// jaws, cloth, ink. One number drives it, k: 0 is an untouched card, 1 a picked one, and a card
// under the pointer stands a little way in, so hovering already shows whose card it is.
// The same painter fills the link button. All of it flat, stepped and broken while it moves.
const BOARD_IN=520,BOARD_OUT=200,BOARD_PEEK=.2;
const HOUSE_CARDS={
  cyac(c,w,h,k,t,S){
    const n=Math.max(4,Math.round(h/11)),rh=h/n;
    for(let i=0;i<n;i++){
      const r=linkHash(i,3),u=linkStep(linkOut(linkK(k,r*.45,r*.45+.55)),10);if(!u)continue;const raw=k<.74+r*.26,color=raw?(r<.4?'#1528DE':r<.66?'#060D78':'#F1FFEF'):'#4FE05A';c.fillStyle=color;c.fillRect(i%2?w-w*u:0,i*rh,w*u,rh+.6);
      if(raw)linkTag(c,S,linkRow(S,i,Math.floor(t/60)+1,Math.max(0,Math.floor(w*u/6.4)-2)),(i%2?w-w*u:0)+6,(i+.5)*rh+.5,r<.66?'#4FE05A':'#060D78',{size:Math.min(9,rh-2),space:0});
    }
    if(k>=1)for(let i=0;i<9;i++){const r=linkHash(i,9),row=Math.floor(linkHash(i,6)*Math.max(1,n*.42)),cw=linkSnap(10+linkHash(i,4)*w*.11,4),from=h<60?.78:.6,span=w*(1.02-from),x=linkSnap(w*from+((r*span+t*(r<.5?-.03:.04))%span+span)%span,4);c.fillStyle=r<.4?'#1528DE':r<.75?'#F1FFEF':'#060D78';c.fillRect(x,row*rh+1,cw,rh-2);}
  },
  traxus(c,w,h,k,t){
    const n=Math.max(8,Math.round(w/14)),cw=w/n,f=Math.floor(t/130);
    for(let i=0;i<n;i++){const r=linkHash(i,17),u=linkStep(linkOut(linkK(k,r*.5,r*.5+.5)),7);if(!u)continue;c.fillStyle=u<1&&r>.72?'#DCDFE0':'#F4840C';c.fillRect(i*cw,h-h*u,cw+.6,h*u);}
    if(k>=1){const from=Math.floor(n*(h<60?.8:.62));for(let i=from;i<n;i++){const top=linkSnap(h*(.12+.5*linkHash(i,f)),4);c.fillStyle='#D8700A';c.fillRect(i*cw,h-5-top,cw-3,top);c.fillStyle='#FFD9A8';c.fillRect(i*cw,h-9-top,cw-3,2);}}
    linkTape(c,0,h-5,linkSnap(w*k,12),5,7,'#0B0C0D','#F4840C',k>=1?t*.02:0);
  },
  nucal(c,w,h,k,t){
    const n=Math.max(8,Math.round(w/26)),b=(w+h)/n;
    for(let i=0;i<n;i++){const u=linkStep(linkOut(linkK(k,i/n*.55,i/n*.55+.45)),6);if(!u)continue;const x=i*b-h;c.fillStyle=u<1&&i%2?'#120C0F':'#FF0A5A';c.beginPath();c.moveTo(x,h);c.lineTo(x+h*u,h-h*u);c.lineTo(x+h*u+b+.8,h-h*u);c.lineTo(x+b+.8,h);c.closePath();c.fill();}
    if(k>=1){c.save();c.beginPath();c.moveTo(w-h*.62,0);c.lineTo(w,0);c.lineTo(w,h);c.lineTo(w-h*1.62,h);c.closePath();c.clip();c.translate(-((t*.02)%26),0);c.fillStyle='#D6004A';for(let x=w-h*2.7;x<w+h+26;x+=26){c.beginPath();c.moveTo(x,h);c.lineTo(x+h,0);c.lineTo(x+h+13,0);c.lineTo(x+13,h);c.closePath();c.fill();}c.restore();}
    c.fillStyle='#120C0F';c.fillRect(0,h-3,w*k,3);
    if(h>=60&&k>0)linkPill(c,linkMix(-24,w-h*.46,linkStep(linkOut(k),14)),h*.4,h*.5,h*.13,linkMix(-9.4,-Math.PI/4,linkStep(linkOut(k),14)),'#fff','#120C0F');
  },
  mida(c,w,h,k,t,S){
    const rows=h<60?2:3,bh=h/rows;
    for(let i=0;i<rows;i++){
      const p=linkStep(linkOut(linkK(k,i*.24,i*.24+.52)),8);if(!p)continue;const d=i%2,y=i*bh,f=Math.floor(t/50);
      c.fillStyle='#D8DC5A';c.fillRect(d?w-w*p:0,y,w*p,bh+.6);
      if(p<1)for(let j=0;j<14;j++){const at=w*p+linkSnap((linkHash(j,f+i)-.4)*70,6),yy=y+linkSnap(linkHash(j,f+i+9)*bh,4);c.fillStyle=j%4===0?'#CC8CEC':j%4===1?'#7B68C8':'#D8DC5A';c.fillRect(d?w-at:at,yy,linkSnap(8+linkHash(j,3)*26,4),4);}
    }
    if(k>=1)linkGrain(c,S,w*.62,0,w*.38,h,'#B4B83F',{density:.5,t,rate:110});
  },
  arachne(c,w,h,k,t,S){
    if(k<=0)return;
    const n=Math.max(6,Math.round(w/21)),tooth=w/n/34*71;
    if(k<1){const edge=linkMix(-tooth,h/2+3,linkStep(k*k,9));linkJaw(c,S,w,h,edge,n,'#FF1A1F','#FF1A1F',false);linkJaw(c,S,w,h,edge,n,'#FF1A1F','#FF1A1F',true);return;}
    const u=t%1500,beat=u<90||u>190&&u<250;
    c.fillStyle='#FF1A1F';c.fillRect(0,0,w,h);
    c.fillStyle=beat?'#FF7A70':'#C50E13';const s=w/n/34;c.save();c.beginPath();c.rect(w*(h<60?.76:.66),0,w,h);c.clip();for(let r=0;r<4;r++)for(let i=Math.floor(n*.6);i<=n;i++){c.save();c.translate((i+(r%2?.5:0))*w/n,r*74*s-6);c.scale(s,s);c.translate(-14,-35);c.fill(S.fang);c.restore();}c.restore();
  },
  seki(c,w,h,k,t){
    const n=Math.max(12,Math.round(w/9)),sw=w/n;
    for(let i=0;i<n;i++){const u=linkStep(linkBoth(linkK(k,i/n*.5,i/n*.5+.42)),7);if(!u)continue;c.fillStyle=u<1&&i%3===1?'#6C5AD0':u<1&&i%3===2?'#E6E1F7':'#98D8C4';c.fillRect(i*sw,i%2?h-h*u:0,sw+.6,h*u);}
    const bloom=linkK(k,.4,1);
    if(bloom)linkStitched(c,w-h*.46,h*.5,h*.62,Math.max(4,Math.round(h/20)),['#E6E1F7','#C9BFF2','#A898E8'],bloom*(linkHash(Math.floor(t/170),4)>.8?.9:1));
    if(k>=1){c.strokeStyle='#6C5AD0';c.lineWidth=1.2;c.setLineDash([6,4]);c.lineDashOffset=-linkSnap(t*.01,2);c.strokeRect(4.5,4.5,w-9,h-9);c.setLineDash([]);}
  },
  uesc(c,w,h,k,t,S){
    const n=Math.max(3,Math.round(h/12)),rh=h/n;
    for(let i=0;i<n;i++){const r=linkHash(i,13),u=linkStep(linkK(k,r*.5,r*.5+.5),8);if(!u)continue;c.fillStyle=u<1&&r>.8?'#D6202E':'#0B1440';c.fillRect(0,i*rh,w*u,rh+.6);if(u<1)linkTag(c,S,linkRow(S,i,Math.floor(t/60)+1,Math.max(0,Math.floor(w*u/6.4)-2)),6,(i+.5)*rh+.5,'#D3DAF7',{size:Math.min(9,rh-2),space:0});}
    if(k<1)return;
    const x=w-h*.95,y=h/2,R=h*.4,a=linkSnap(t*.0016,.1);c.fillStyle='#24306E';c.beginPath();c.moveTo(x,y);c.arc(x,y,R,a-.8,a);c.closePath();c.fill();c.strokeStyle='#6B79CC';c.lineWidth=1;for(const s of[.4,.7,1]){c.beginPath();c.arc(x,y,R*s,0,7);c.stroke();}c.beginPath();c.moveTo(x-R*1.3,y);c.lineTo(x+R*1.3,y);c.moveTo(x,y-R*1.3);c.lineTo(x,y+R*1.3);c.stroke();c.fillStyle='#D6202E';c.fillRect(x+Math.cos(a-.5)*R*.6-2,y+Math.sin(a-.5)*R*.6-2,4,4);
  }
};

// The React ref and the showcase share one clock. Wake on input or a changed selection;
// only transitions and the full-motion card textures need more than one frame.
const contractBoard=(()=>{
  const sets={},levels={};let root=null,frame=0,last=0,lastPick=null,watch,size;
  const events=['pointerover','pointerout','focusin','focusout'];
  const wake=()=>{if(root&&!frame&&!document.hidden)frame=requestAnimationFrame(tick);};
  const resize=()=>{if(root){for(const canvas of root.querySelectorAll('canvas.acid-contract-fx'))delete canvas._k;wake();}};
  const motionOf=()=>document.documentElement.dataset.industrialMotion||'full';
  const paint=(canvas,key,id,k,t,moving,motion)=>{
    const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
    const dpr=Math.min(devicePixelRatio||1,2),pw=Math.round(w*dpr),ph=Math.round(h*dpr);
    if(canvas.width!==pw||canvas.height!==ph){canvas.width=pw;canvas.height=ph;}
    const c=canvas.getContext?.('2d');if(!c)return;
    c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,w,h);if(k<=0)return;
    const S=sets[id+key]??=linkSet(key,'zh');S.dpr=dpr;S.calm=motion!=='full';
    c.save();HOUSE_CARDS[key](c,w,h,k,t,S);c.restore();
    // torn while it fills, and now and then while it stands
    linkBreak(c,w,h,t,S,moving?.5:k>=1&&t%2600<120?.32:0,{open:true});
  };
  // Move one surface toward its target; true while it has to be drawn again.
  const step=(node,key,id,target,dt,t,motion)=>{
    const canvas=node.querySelector('canvas.acid-contract-fx');if(!canvas||!HOUSE_CARDS[key])return;
    const was=levels[id]??(target===1?1:0);
    const now=motion==='off'?(target===1?1:0):target>was?Math.min(target,was+dt/BOARD_IN):Math.max(target,was-dt/BOARD_OUT);
    levels[id]=now;
    const fresh=canvas._key!==key||canvas._k!==now||canvas._motion!==motion,live=motion==='full'&&now>0;
    if(fresh||live){
      paint(canvas,key,id,now,t,now!==was,motion);canvas._key=key;canvas._k=now;canvas._motion=motion;
    }
    if(fresh){node.toggleAttribute('data-filled',now>.5);node.toggleAttribute('data-set',now>=1);}
    return live||(motion!=='off'&&now!==target);
  };
  const tick=now=>{
    frame=0;if(!root?.isConnected){detach();return;}
    if(document.hidden){last=0;return;}
    const dt=Math.min(64,last?now-last:16),motion=motionOf();last=now;
    let more=false;
    let pick=null;
    for(const card of root.querySelectorAll('.acid-contract-card')){
      const key=card.dataset.faction,on=card.getAttribute('aria-selected')==='true';if(on)pick=key;
      if(step(card,key,key,on?1:card.matches(':hover,:focus-visible')?BOARD_PEEK:0,dt,now,motion))more=true;
    }
    const link=root.querySelector('.acid-contract-link');
    if(link){
      if(pick!==lastPick){levels.link=0;lastPick=pick;}
      const off=link.disabled||!pick;if(link.dataset.faction!==(pick||''))link.dataset.faction=pick||'';
      if(step(link,pick||Object.keys(HOUSE_CARDS)[0],'link',off?0:1,off?1e4:dt,now,motion))more=true;
    }
    if(more)wake();else last=0;
  };
  function detach(){
    if(!root)return;
    if(frame)cancelAnimationFrame(frame);
    watch?.disconnect();size?.disconnect();
    for(const event of events)root.removeEventListener(event,wake);
    document.removeEventListener('visibilitychange',wake);window.removeEventListener('resize',resize);
    for(const id in levels)delete levels[id];
    root=watch=size=lastPick=null;last=frame=0;
  }
  return node=>{
    if(node===root){wake();return;}
    detach();if(!node||typeof requestAnimationFrame!=='function')return;
    root=node;
    for(const event of events)root.addEventListener(event,wake);
    document.addEventListener('visibilitychange',wake);window.addEventListener('resize',resize);
    watch=new MutationObserver(records=>{
      if(records.some(r=>r.target!==document.documentElement||r.oldValue!==motionOf()))wake();
    });
    watch.observe(root,{subtree:true,childList:true,attributes:true,attributeFilter:['aria-selected','disabled']});
    watch.observe(document.documentElement,{attributes:true,attributeOldValue:true,attributeFilter:['data-industrial-motion']});
    if(typeof ResizeObserver==='function'){size=new ResizeObserver(resize);size.observe(root);}
    wake();
  };
})();
