// Under contract the company takes the sidebar and the motion too, not only the desk behind them:
//   MARKS   every workspace's mark is redrawn in the company's own trade, still from the workspace id
//   LOCKS   the word stamped when a workspace locks in
//   SHUTTER the edge the print slab tears, cuts or sews its way across the page with
//   WAVES   the shape a message, a finished session and arriving text leave in the dot field
// faction-house.css dresses the rail itself and animates the mk-* parts drawn here.
const HOUSE_LOCKS=Object.freeze({cyac:'LINKED',traxus:'DELIVERED',nucal:'SERVED',mida:'HIJACKED',arachne:'REBORN',seki:'GROWN',uesc:'FILED'});
// what a workspace is doing, as the masthead's ops wall puts it
const HOUSE_OPS=Object.freeze({
  cyac:{attention:'NEEDS INPUT',working:'SYNCING',done:'SYNCED',quiet:'ALL LINKED'},
  traxus:{attention:'VALVE HELD',working:'PUMPING',done:'SHIPPED',quiet:'PRESSURE OK'},
  nucal:{attention:'FEED ME',working:'GROWING',done:'RIPE',quiet:'ALL FED'},
  mida:{attention:'PSST! YOU',working:'HACKING',done:'DONE :P',quiet:'TOO QUIET'},
  arachne:{attention:'ANSWER IT',working:'IN RITUAL',done:'REBORN',quiet:'ALL STILL'},
  seki:{attention:'CHECK ME',working:'WEAVING',done:'GROWN',quiet:'AT REST'},
  uesc:{attention:'SIGN HERE',working:'IN REVIEW',done:'FILED',quiet:'ALL IN ORDER'}
});
function houseKey(){const key=markHouse??globalThis.document?.documentElement?.dataset?.acidFaction;return HOUSE_LOCKS[key]?key:null;}
const houseInk='currentColor',houseAttr=`stroke="${houseInk}" fill="none"`;
const houseN=value=>+value.toFixed(2);
const HOUSE_MARKS={
  // A patch panel of quadrants and rings, the shapes of the company's own mark.
  cyac(r){
    let out='';
    for(let y=0;y<3;y++)for(let x=0;x<3;x++){
      const cx=2+x*10,cy=5+y*10,k=r(),turn=Math.floor(r()*4)*90;if(k<.13)continue;
      const shape=k<.55?'<path d="M0 0H10A10 10 0 0 1 0 10Z"/>':k<.72?'<path d="M0 0H10V10A10 10 0 0 1 0 0Z"/>':k<.88?'<path fill-rule="evenodd" d="M5 0A5 5 0 1 1 5 10A5 5 0 1 1 5 0ZM5 3A2 2 0 1 0 5 7A2 2 0 1 0 5 3Z"/>':'<rect width="4.4" height="10"/><rect x="5.6" width="4.4" height="10"/>';
      out+=`<g class="mk-cell" fill="${houseInk}" style="animation-delay:${houseN((x+y)*.14)}s"><g transform="translate(${cx} ${cy}) rotate(${turn} 5 5) scale(.94)">${shape}</g></g>`;
    }
    return out;
  },
  // Plant: a gauge, a valve wheel, a derrick or a pump, in plain drafting line.
  traxus(r){
    const kind=Math.floor(r()*4),a=r(),w='stroke-width="1.7"';
    if(kind===0){
      let ticks='';for(let i=0;i<9;i++){const t=(-210+i*30)*Math.PI/180;ticks+=`<path d="M${houseN(17+Math.cos(t)*9.5)} ${houseN(19+Math.sin(t)*9.5)}L${houseN(17+Math.cos(t)*12)} ${houseN(19+Math.sin(t)*12)}"/>`;}
      return `<g ${houseAttr} ${w}><circle cx="17" cy="19" r="14"/><g stroke-width="1.3">${ticks}</g><path d="M11 38h12M17 33v5" stroke-width="2.4"/></g><g transform="rotate(${Math.round(-60+a*120)} 17 19)"><g class="mk-needle"><path d="M15.4 21L17 8L18.6 21Z" fill="${houseInk}"/></g></g><circle cx="17" cy="19" r="2.4" fill="${houseInk}"/>`;
    }
    if(kind===1){
      const n=4+Math.floor(a*3);let spokes='';for(let i=0;i<n;i++){const t=i/n*Math.PI*2;spokes+=`<path d="M17 18L${houseN(17+Math.cos(t)*11)} ${houseN(18+Math.sin(t)*11)}"/><circle cx="${houseN(17+Math.cos(t)*12.6)}" cy="${houseN(18+Math.sin(t)*12.6)}" r="2" fill="${houseInk}"/>`;}
      return `<g ${houseAttr} ${w}><g class="mk-wheel"><circle cx="17" cy="18" r="11"/>${spokes}</g><path d="M2 36h30M6 33v6M28 33v6M17 31v5" stroke-width="2.2"/></g><circle cx="17" cy="18" r="3.6" fill="${houseInk}"/>`;
    }
    if(kind===2)return `<g ${houseAttr} stroke-width="1.4"><path d="M13 4h8M14 4L6 37M20 4L28 37M12.6 10h8.8L9.6 21h14.8L7.6 31h18.8M21.4 10L24.4 21M9.6 21L26.4 31M3 37.5h28"/><path d="M17 4V${houseN(16+a*8)}" stroke-width="1"/></g><g class="mk-block"><rect x="14" y="${houseN(14+a*8)}" width="6" height="5" fill="${houseInk}"/></g>`;
    return `<g ${houseAttr} ${w}><path d="M2 37.5h30M12 37L17 17L22 37M13.6 30h6.8"/><g class="mk-beam"><path d="M6 19L29 13" stroke-width="2.6"/><path d="M5.5 14Q1.5 19 4.5 26L8 18Z" fill="${houseInk}"/><path d="M28 13.5V27" stroke-width="1.2"/></g><circle cx="27" cy="30" r="${houseN(4+a*2)}"/></g><path d="M5 27V37" stroke="${houseInk}" stroke-width="1.2"/>`;
  },
  // A seed packet: the corner cut, the crop printed on it, the soil line.
  nucal(r){
    const pairs=2+Math.floor(r()*3),fat=3+r()*2.4,lift=3+r()*3,top=Math.floor(r()*3),round=r()>.5;let leaves='';
    for(let i=0;i<pairs;i++){
      const y=30-i*(17/pairs),l=9.5-i*1.5;
      for(const d of [-1,1]){const x=17+d*l,tip=y-lift;leaves+=`<path class="mk-leaf" fill="${houseInk}" style="transform-origin:17px ${houseN(y)}px;animation-delay:${houseN(i*.3)}s" d="${round?`M17 ${houseN(y)}Q${houseN(17+d*l*.45)} ${houseN(tip-fat)} ${houseN(x)} ${houseN(tip)}Q${houseN(17+d*l*.6)} ${houseN(y+fat*.5)} 17 ${houseN(y)}Z`:`M17 ${houseN(y)}L${houseN(17+d*l*.5)} ${houseN(tip-fat*.6)}H${houseN(x)}V${houseN(tip+1)}L${houseN(17+d*l*.5)} ${houseN(y)}Z`}"/>`;}
    }
    const head=[`<circle cx="17" cy="9.5" r="3.4" fill="${houseInk}"/>`,`<path d="M17 4.5Q21.5 10 17 13.5Q12.5 10 17 4.5Z" fill="${houseInk}"/>`,`<path d="M13.5 6h7v3l-2 4h-3l-2-4Z" fill="${houseInk}"/>`][top];
    return `<path d="M7 2H27L31 6V38H3V6Z" ${houseAttr} stroke-width="1.8"/><path d="M3 33.5H31" stroke="${houseInk}" stroke-width="1.2"/><path d="M17 33V12" stroke="${houseInk}" stroke-width="1.8"/>${leaves}<g class="mk-leaf" style="transform-origin:17px 13px;animation-delay:.9s">${head}</g>`;
  },
  // Wet paint: an eye, a hijacked set or a mast, drawn in a hurry.
  mida(r){
    const kind=Math.floor(r()*3),j=()=>(r()-.5)*1.8,x=r()>.55?`<g class="mk-x"><path d="M${houseN(4+j())} ${houseN(6+j())}L${houseN(30+j())} ${houseN(35+j())}M${houseN(30+j())} ${houseN(5+j())}L${houseN(4+j())} ${houseN(35+j())}" ${houseAttr} stroke-width="2.6" stroke-linecap="round"/></g>`:'';
    if(kind===0){
      const n=4+Math.floor(r()*3);let lashes='';for(let i=0;i<n;i++){const t=(200+i*140/(n-1))*Math.PI/180;lashes+=`<path d="M${houseN(17+Math.cos(t)*13)} ${houseN(23+Math.sin(t)*9)}L${houseN(17+Math.cos(t)*17+j())} ${houseN(23+Math.sin(t)*18+j())}"/>`;}
      return `<g ${houseAttr} stroke-width="2.2" stroke-linecap="round"><path d="M2 ${houseN(23+j())}Q17 ${houseN(7+j())} 32 23Q17 ${houseN(38+j())} 2 ${houseN(23+j())}Z"/>${lashes}</g><g class="mk-pupil"><circle cx="${houseN(15+r()*4)}" cy="23" r="5.2" fill="${houseInk}"/></g>${x}`;
    }
    if(kind===1)return `<g ${houseAttr} stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M${houseN(3+j())} 13L31 ${houseN(12+j())}L${houseN(30+j())} 36L4 ${houseN(35+j())}Z"/><path d="M17 12L${houseN(9+j())} 3M17 12L${houseN(25+j())} 4"/><g class="mk-pupil">${r()>.5?'<path d="M9 20l5 5M14 20l-5 5M20 20l5 5M25 20l-5 5M11 31h12"/>':'<path d="M17 18v8M17 30v1.4" stroke-width="3.4"/>'}</g></g>${x}`;
    const side=r()>.5?1:-1;
    return `<g ${houseAttr} stroke-width="2.2" stroke-linecap="round"><path d="M17 14L9 38M17 14L25 38M12.5 28h9M14.5 21h5"/><path class="mk-wave" d="M${17+side*5} 6Q${17+side*9} 11 ${17+side*5} 16"/><path class="mk-wave" style="animation-delay:.2s" d="M${17+side*9} 3Q${17+side*15} 11 ${17+side*9} 19"/><path class="mk-wave" style="animation-delay:.4s" d="M${17-side*5} 6Q${17-side*9} 11 ${17-side*5} 16"/></g><circle cx="17" cy="11" r="3" fill="${houseInk}"/>${x}`;
  },
  // A wreath of the mark's own hooks, with the eye or the bone at its centre.
  arachne(r){
    const n=3+Math.floor(r()*4),flip=r()>.5?1:-1,core=Math.floor(r()*3);let hooks='';
    for(let i=0;i<n;i++)hooks+=`<path transform="translate(17 20) rotate(${houseN(i*360/n)}) translate(0 -3.6) scale(${flip} 1) rotate(180) scale(.185) translate(-23.5 -35)" d="${factionFang(0)}" stroke="${houseInk}" stroke-width="5"/>`;
    return `<g class="mk-crown" fill="${houseInk}">${hooks}</g><g class="mk-lid">${[`<circle cx="17" cy="20" r="2.9" fill="${houseInk}"/>`,`<path d="M12.6 20Q17 16 21.4 20Q17 24 12.6 20Z" fill="${houseInk}"/>`,`<path d="M17 15.8L20.4 20L17 24.2L13.6 20Z" fill="${houseInk}"/>`][core]}</g>`;
  },
  // Embroidery: one flower per workspace, petals, midribs and the mark's blocks at the heart.
  seki(r){
    const n=5+Math.floor(r()*4),wide=n<7?5.6:4.2,fill=r()>.45,spin=r()*360/n;let petals='';
    for(let i=0;i<n;i++)petals+=`<g transform="translate(17 20) rotate(${houseN(spin+i*360/n)})"><path class="mk-thread" pathLength="1" style="animation-delay:${houseN(i*.12)}s" d="M0 -3C${wide} -7 ${wide} -13 0 -16.4C-${wide} -13 -${wide} -7 0 -3Z" fill="${fill&&i%2===0?houseInk:'none'}" stroke="${houseInk}" stroke-width="1.3"/>${fill&&i%2===0?'':`<path d="M0 -5V-13" stroke="${houseInk}" stroke-width="1.1" stroke-dasharray="1.6 1.5"/>`}</g>`;
    return `${petals}<g fill="${houseInk}"><rect x="13.6" y="17.6" width="3.4" height="2.2"/><rect x="17.6" y="17" width="2.8" height="3"/><rect x="14.4" y="20.6" width="5" height="2.4"/></g>`;
  },
  // A tracking plot with a case number under it.
  uesc(r){
    const a=Math.floor(r()*360);let blips='';
    for(let i=0,n=2+Math.floor(r()*3);i<n;i++){const t=r()*Math.PI*2,d=4+r()*8;blips+=`<rect class="mk-blip" style="animation-delay:${houseN(r()*1.6)}s" x="${houseN(17+Math.cos(t)*d-1.3)}" y="${houseN(15.5+Math.sin(t)*d-1.3)}" width="2.6" height="2.6" fill="${houseInk}"/>`;}
    const code=String.fromCharCode(65+Math.floor(r()*26))+'-'+String(Math.floor(r()*90)+10);
    return `<g ${houseAttr}><circle cx="17" cy="15.5" r="14" stroke-width="1.5"/><circle cx="17" cy="15.5" r="8.6" stroke-width=".9"/><circle cx="17" cy="15.5" r="3.4" stroke-width=".9"/><path d="M17 -1V32M0 15.5H34" stroke-width=".9"/></g><g transform="rotate(${a} 17 15.5)"><g class="mk-sweep"><path d="M17 15.5V1.5A14 14 0 0 1 26.9 5.6Z" fill="${houseInk}" opacity=".5"/></g></g>${blips}<text x="17" y="39.5" text-anchor="middle" fill="${houseInk}" font-size="7" font-weight="700" letter-spacing=".5">${code}</text>`;
  }
};
// The slab's leading edge as a polygon: `cut(u)` is how far (px) the edge lags at u across the page.
// Both frames of a run carry the same number of points, which is what lets the edge travel.
const HOUSE_CUTS={
  cyac:{ease:'steps(7,end)',steps:24,cut:(u,i)=>Math.floor(groundHash(i>>1,7)*4)*18},
  traxus:{ease:'cubic-bezier(.9,0,.08,1)',steps:1,cut:()=>0},
  nucal:{ease:'cubic-bezier(.3,.9,.3,1)',steps:1,cut:u=>u*120},
  mida:{ease:'steps(5,end)',steps:26,cut:(u,i)=>groundHash(i,3)*74},
  arachne:{ease:'cubic-bezier(.55,0,.2,1)',steps:16,cut:(u,i)=>i%2?0:96},
  seki:{ease:'cubic-bezier(.45,0,.15,1)',steps:48,cut:u=>46*Math.abs(Math.sin(u*Math.PI*6))},
  uesc:{ease:'cubic-bezier(.3,0,.1,1)',steps:1,cut:()=>0}
};
function houseEdge(key,at){
  const {steps,cut}=HOUSE_CUTS[key],points=[];
  // stepped edges need a riser at every tread, so each tread is drawn as two points
  const treads=key==='cyac';
  for(let i=steps;i>=0;i--){const x=(i/steps*100).toFixed(2),d=Math.round(cut(i/steps,i));points.push(`${x}% calc(${at}% - ${d}px)`);if(treads&&i)points.push(`${x}% calc(${at}% - ${Math.round(cut((i-1)/steps,i-1))}px)`);}
  return points;
}
// [enter from, enter to, leave from, leave to] for a slab falling down the page, or null.
function houseShutter(direction){
  const key=houseKey();if(!key||direction!=='down-up'||typeof groundHash!=='function')return null;
  const ease=HOUSE_CUTS[key].ease;
  // the council closes a file from both sides, and opens it the same way
  if(key==='uesc')return {ease,frames:['inset(0 50% 0 50%)','inset(0)','inset(0)','inset(0 0 100% 0)']};
  if(key==='traxus')return {ease,frames:['inset(0 0 100% 0)','inset(0)','inset(0)','inset(100% 0 0 0)']};
  const under=at=>`polygon(0% -200px,100% -200px,${houseEdge(key,at).join()})`,over=at=>`polygon(0% calc(100% + 200px),100% calc(100% + 200px),${houseEdge(key,at).join()})`;
  return {ease,frames:[under(0),under(150),over(0),over(150)]};
}
// Dot field under contract. `span(dx,dy)` measures how far a dot is from where the message left, so
// the ring becomes that company's figure; `dot` draws one lit dot of it.
const HOUSE_WAVES={
  cyac:{tint:[74,104,255],span:(x,y)=>Math.max(Math.abs(x),Math.abs(y)),lit:(x,y,k)=>groundHash(x,y)>.22?k:k*.2,dot(c,x,y,v){const s=v>.6?9:5;c.fillRect(x-s/2+1,y-s/2+1,s,s);}},
  traxus:{tint:[164,168,171],span:(x,y)=>Math.abs(x)+Math.max(0,-y)*1.6+Math.max(0,y)*.4,lit:(x,y,k)=>k,dot(c,x,y,v){const l=Math.round(2+v*13);c.fillRect(x,y-l,2,l+2);}},
  nucal:{tint:[18,12,15],span:(x,y)=>Math.abs(x+y)*.72,lit:(x,y,k)=>(x+y)%3?k*.55:k,dot(c,x,y,v){const s=2+Math.round(v*3);c.fillRect(x-s,y,s*2+2,2);c.fillRect(x,y-s,2,s*2+2);}},
  mida:{tint:[204,140,236],span:(x,y)=>Math.hypot(x,y)+(groundHash(Math.round(y/42),5)-.5)*260,lit:(x,y,k)=>groundHash(x,y)>.4?k:0,dot(c,x,y,v){const r=groundHash(x,y);c.fillRect(x-r*8,y,4+r*18*v,r>.5?3:5);}},
  arachne:{tint:[255,255,255],span:(x,y)=>Math.hypot(x,y)*(1+.16*Math.cos(Math.atan2(y,x)*12)),lit:(x,y,k)=>k,dot(c,x,y,v){const l=3+v*11;c.fillRect(x,y-l*.3,1.6,l);if(v>.5)c.fillRect(x-3,y-l*.3,7,1.6);}},
  seki:{tint:[124,227,192],span:(x,y)=>Math.hypot(x,y)/(.62+.38*Math.abs(Math.cos(Math.atan2(y,x)*4))),lit:(x,y,k)=>k,dot(c,x,y,v){c.beginPath();c.moveTo(x-4,y-3);c.lineTo(x+1,y+3);c.lineTo(x+6,y-3);c.lineWidth=1.4;c.globalAlpha=Math.min(1,v*1.3);c.strokeStyle=c.fillStyle;c.stroke();c.globalAlpha=1;}},
  uesc:{tint:[214,32,46],span:(x,y)=>Math.hypot(x,y),lit:(x,y,k)=>k,axis:true,dot(c,x,y,v){c.fillRect(x-2,y,6,1.4);if(v>.7)c.fillRect(x+.3,y-2,1.4,6);}}
};
// The front is a band around a square, two diagonals, or a distorted circle. Bound each row
// conservatively, then use the original distance and light functions for the exact edge.
function houseWaveEnergy(energy,cols,rows,wave,r,band,fade,house){
  if(fade<=0)return;
  const inner=r-band,outer=r+band*.35;
  for(let y=0;y<rows;y++){
    const dy=dotAt(y)-wave.y,ay=Math.abs(dy);
    let center=wave.x,lo=inner,hi=outer;
    if(house===HOUSE_WAVES.cyac){
      if(ay>hi)continue;
      if(ay>=lo)lo=0;
    }else if(house===HOUSE_WAVES.traxus){
      const shift=ay*(dy<0?1.6:.4);lo-=shift;hi-=shift;
    }else if(house===HOUSE_WAVES.nucal){
      center-=dy;lo/=.72;hi/=.72;
    }else{
      if(house===HOUSE_WAVES.mida){
        const shift=(groundHash(Math.round(dy/42),5)-.5)*260;lo-=shift;hi-=shift;
      }else if(house===HOUSE_WAVES.arachne){
        lo/=1.16;hi/=.84; // the twelve lobes multiply the radius by .84 to 1.16
      }else if(house===HOUSE_WAVES.seki){
        lo*=.62; // the four lobes divide by .62 to 1
      }
      if(ay>hi)continue;
      lo=lo>ay?Math.sqrt(lo*lo-dy*dy):0;
      hi=Math.sqrt(Math.max(0,hi*hi-dy*dy));
    }
    if(hi<0)continue;
    // Round outwards. The council cross-hair is also lit inside the ring.
    const left=Math.max(0,Math.floor((center-hi-DOT_OFFSET)/DOT_PITCH));
    const right=Math.min(cols-1,Math.ceil((center+hi-DOT_OFFSET)/DOT_PITCH));
    const gapStart=Math.floor((center-lo-DOT_OFFSET)/DOT_PITCH);
    const gapEnd=Math.ceil((center+lo-DOT_OFFSET)/DOT_PITCH);
    for(let x=left;x<=right;x++){
      if(x>gapStart&&x<gapEnd){
        if(!house.axis){x=gapEnd-1;continue;}
        if(ay>=8&&Math.abs(dotAt(x)-wave.x)>=8)continue;
      }
      const dx=dotAt(x)-wave.x,d=house.span(dx,dy)-r;let v=0;
      if(d>-band&&d<band*.35)v=house.lit(x,y,1-Math.abs(d)/band)*fade;
      if(house.axis&&d<0&&(Math.abs(dx)<8||ay<8))v=Math.max(v,.5*fade);
      const k=y*cols+x;if(v>energy[k])energy[k]=v;
    }
  }
}
// The rate meter in the masthead, read off the company's own instrument. Each draws one column of
// height h (0-5) at x, in a box 72 by 15.
const HOUSE_METERS={
  cyac(c,x,h){for(let y=0;y<h;y++)c.fillRect(x,13-y*3,2.2,2);},
  traxus(c,x,h){c.fillRect(x,15-h*3,1.4,h*3);},
  nucal(c,x,h,i){if(i%2===0)c.fillRect(x,15-h*3,4.6,h*3);},
  mida(c,x,h,i){for(let y=0;y<h;y++)if(groundHash(i*7+y,h)>.3)c.fillRect(x-groundHash(y,i)*2,13-y*3,3.4,2);},
  arachne(c,x,h){if(!h)return;c.fillRect(x+.7,15-h*3,.8,h*3);c.fillRect(x-.2,14-h*3,2.6,1.8);},
  seki(c,x,h,i,all){const n=(all[i+1]??h)*2.8;c.lineWidth=1.4;for(const s of[0,1]){c.globalAlpha=s?.45:1;c.beginPath();c.moveTo(x,13.4-h*2.6-((i+s)%2?1.2:0));c.lineTo(x+3,13.4-n*.93-((i+s)%2?0:1.2));c.stroke();}c.globalAlpha=1;},
  uesc(c,x,h,i){if(i%4===0)c.fillRect(x,12,.8,3);if(h)c.fillRect(x,15-h*3,3,1);}
};
function houseMeter(c,bar,history,color){
  const ink=color||'#888';
  c.fillStyle=c.strokeStyle=ink;c.globalAlpha=.4;c.fillRect(0,14.2,72,.8);c.globalAlpha=1;
  history.forEach((h,i)=>bar(c,i*3,h,i,history));
}

// DSH 0.3 opens a session panel in the right gutter, which is where a contract's house layer draws its stacks and
// sparks. That layer is fixed above the whole app, so over the panel it is cut away: a CSS mask with a hole the
// size of the panel (session-panel.css), its rectangle kept in four root variables while the panel is open. A
// light poll finds the panel (it mounts and unmounts inside the host's tree); a resize observer follows its size.
function installHouseClearance({ poll = 300 } = {}) {
  const win = globalThis.window;
  if (typeof document === 'undefined' || typeof win?.requestAnimationFrame !== 'function' || typeof win?.setInterval !== 'function') return () => {};
  const root = document.documentElement, keys = ['x', 'y', 'w', 'h'];
  let panel = null, frame = 0, last = '';
  const sizer = typeof win.ResizeObserver === 'function' ? new win.ResizeObserver(() => schedule()) : null;
  const clear = () => { if (!last) return; last = ''; root.removeAttribute('data-acid-clear'); for (const k of keys) root.style.removeProperty(`--acid-clear-${k}`); };
  const update = () => {
    frame = 0;
    // Nothing to cut without a contract layer on screen.
    if (!document.querySelector('.acid-house,.acid-line')) { clear(); return; }
    const next = document.querySelector('[data-session-panel]');
    if (next !== panel) { if (panel) sizer?.unobserve(panel); panel = next; if (panel) sizer?.observe(panel); }
    const rect = panel && panel.dataset.sessionPanelMotion !== 'exit' ? panel.getBoundingClientRect() : null;
    if (!rect || rect.width < 2 || rect.height < 2) { clear(); return; }
    const values = [rect.left - 2, rect.top - 2, rect.width + 4, rect.height + 4].map(v => `${Math.round(v)}px`), key = values.join();
    if (key === last) return;
    last = key; keys.forEach((k, i) => root.style.setProperty(`--acid-clear-${k}`, values[i])); root.setAttribute('data-acid-clear', '');
  };
  const schedule = () => { if (!frame) frame = win.requestAnimationFrame(update); };
  const timer = win.setInterval(schedule, poll);
  win.addEventListener?.('resize', schedule); win.addEventListener?.('scroll', schedule, true);
  schedule();
  return () => { win.clearInterval(timer); win.cancelAnimationFrame?.(frame); sizer?.disconnect(); win.removeEventListener?.('resize', schedule); win.removeEventListener?.('scroll', schedule, true); clear(); };
}
