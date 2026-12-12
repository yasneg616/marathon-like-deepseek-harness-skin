// The line. Under contract the skin's own seams are wired up: the masthead's rule runs down the
// sidebar's edge as far as the current workspace, and from there to the chat box. It is the one
// thing that joins the three, so it is also where work is seen to travel:
//   switch a workspace   the lit seam slides to it and the branch is laid again
//   send a message       something leaves the box and arrives at the workspace
//   while it answers     the company's goods keep coming the other way
//   it needs you         the plug at the box blinks
// The wire itself is one small still SVG, redrawn only when one of its ends moves; everything that
// travels is moved by transform alone.
const LINE_PIPE=Object.freeze({
  cyac:{ease:'steps(26,end)',speed:300,pulses:3,gap:.07},
  traxus:{ease:'cubic-bezier(.6,0,.3,1)',speed:170,pulses:1,gap:0},
  nucal:{ease:'linear',speed:130,pulses:3,gap:.333},
  mida:{ease:'steps(9,end)',speed:260,pulses:3,gap:.16},
  arachne:{ease:'cubic-bezier(.5,0,.3,1)',speed:150,pulses:2,gap:.5},
  seki:{ease:'cubic-bezier(.45,0,.55,1)',speed:150,pulses:1,gap:0},
  uesc:{ease:'cubic-bezier(.7,0,.2,1)',speed:150,pulses:1,gap:0}
});
const lineN=value=>Math.round(value*10)/10;
const linePath=points=>points.map(([x,y],i)=>`${i?'L':'M'}${lineN(x)} ${lineN(y)}`).join('');
// Wiggle without randomness: the same wire is drawn the same way every time.
const lineWiggle=i=>{const v=Math.sin(i*127.1+11.7)*43758.5453;return v-Math.floor(v);};
function lineSamples(points,step){
  const out=[];
  for(let i=1;i<points.length;i++){
    const [x0,y0]=points[i-1],[x1,y1]=points[i],n=Math.max(1,Math.round(Math.hypot(x1-x0,y1-y0)/step));
    for(let j=i===1?0:1;j<=n;j++)out.push([x0+(x1-x0)*j/n,y0+(y1-y0)*j/n]);
  }
  return out;
}
function lineCubic([x0,y0],[x1,y1],bend){
  const out=[],k=Math.max(18,(x1-x0)*bend);
  for(let i=0;i<=40;i++){const t=i/40,u=1-t,a=u*u*u,b=3*u*u*t,c=3*u*t*t,d=t*t*t;out.push([a*x0+b*(x0+k)+c*(x1-k)+d*x1,a*y0+b*y0+c*y1+d*y1]);}
  return out;
}
// Where the branch goes and how the company lays it. `from` is the workspace's edge, `seam` the
// sidebar's edge, `to` the left side of the chat box. Returns the path things travel, and the wire.
function houseRoute(key,{from,seam,to,top=to[1]-40,bottom=to[1]+40}){
  const [sx,sy]=from,[cx,cy]=to,room=cx-seam,flat=Math.abs(cy-sy)<10,down=cy>=sy?1:-1;
  const elbow=seam+Math.max(7,Math.min(40,room*.4)),cut=Math.min(16,Math.abs(cy-sy)/2,room*.3);
  const lead=sx<seam-1?`<path class="l-lead" d="M${lineN(sx)} ${lineN(sy)}H${lineN(seam)}"/>`:'';
  const square=flat?[[seam,sy],[cx,sy]]:[[seam,sy],[elbow,sy],[elbow,cy],[cx,cy]],end=square[square.length-1],ey=end[1];
  let body='',run=square;
  if(key==='cyac'){
    // a ribbon of three, nested round its corners, plugged into a lit connector
    const lane=d=>flat?`M${seam} ${lineN(sy+d)}H${cx}`:`M${seam} ${lineN(sy+d)}H${lineN(elbow-d*down)}V${lineN(cy+d)}H${cx}`;
    body=`<path class="l-b" d="${lane(-4)}${lane(4)}"/><path class="l-a" d="${lane(0)}"/>`;
    if(!flat)body+=`<g class="l-fill">${[.28,.5,.72].map(k=>`<rect x="${lineN(elbow-8)}" y="${lineN(sy+(cy-sy)*k)}" width="16" height="3"/>`).join('')}</g>`;
    body+=`<g class="l-end"><rect class="l-fill" x="${lineN(cx-9)}" y="${lineN(ey-9)}" width="9" height="18"/><path class="l-ink" d="M${lineN(cx-9)} ${lineN(ey-4)}h5M${lineN(cx-9)} ${lineN(ey)}h5M${lineN(cx-9)} ${lineN(ey+4)}h5"/></g>`;
  }else if(key==='traxus'){
    // pipe: sleeve, wall, highlight; a flange wherever it meets something, a wheel on the riser
    const r=Math.min(9,Math.abs(cy-sy)/2,elbow-seam),d=flat?`M${seam} ${lineN(sy)}H${cx}`:`M${seam} ${lineN(sy)}H${lineN(elbow-r)}Q${lineN(elbow)} ${lineN(sy)} ${lineN(elbow)} ${lineN(sy+r*down)}V${lineN(cy-r*down)}Q${lineN(elbow)} ${lineN(cy)} ${lineN(elbow+r)} ${lineN(cy)}H${cx}`;
    const flange=(x,y,v)=>v?`<rect x="${lineN(x-7)}" y="${lineN(y-2)}" width="14" height="4"/>`:`<rect x="${lineN(x-2)}" y="${lineN(y-7)}" width="4" height="14"/>`;
    const wy=sy+(cy-sy)*.5;
    body=`<path class="l-sleeve" d="${d}"/><path class="l-wall" d="${d}"/><path class="l-shine" d="${d}"/><g class="l-metal">${flange(seam+3,sy)}${flange(cx-3,ey)}${flat?'':flange(elbow,sy+(cy-sy)*.2,1)+flange(elbow,sy+(cy-sy)*.8,1)}</g>`;
    if(!flat&&Math.abs(cy-sy)>70)body+=`<g class="l-wheel" style="transform-origin:${lineN(elbow)}px ${lineN(wy)}px"><circle cx="${lineN(elbow)}" cy="${lineN(wy)}" r="9"/><path d="M${lineN(elbow-9)} ${lineN(wy)}h18M${lineN(elbow)} ${lineN(wy-9)}v18"/></g>`;
    body+=`<rect class="l-end l-fill" x="${lineN(cx-5)}" y="${lineN(ey-10)}" width="5" height="20"/>`;
  }else if(key==='nucal'){
    // a conveyor: chamfered, with its rollers, arriving at an arrow
    run=flat?square:[[seam,sy],[elbow-cut,sy],[elbow,sy+cut*down],[elbow,cy-cut*down],[elbow+cut,cy],[cx-9,cy]];
    body=`<path class="l-a" d="${linePath(run)}"/><path class="l-b" d="${linePath(run)}"/><path class="l-end l-fill" d="M${lineN(cx-10)} ${lineN(ey-7)}L${lineN(cx)} ${lineN(ey)}L${lineN(cx-10)} ${lineN(ey+7)}Z"/>`;
  }else if(key==='mida'){
    // strung up by hand: a lead that does not hang straight, taped where it was cut
    run=lineSamples(square,13).map(([x,y],i,all)=>i===0||i===all.length-1?[x,y]:[x+(lineWiggle(i)-.5)*5,y+(lineWiggle(i+90)-.5)*5]);
    const mid=run[Math.floor(run.length/2)];
    body=`<path class="l-b" d="${linePath(run.map(([x,y],i)=>[x+3+lineWiggle(i+40)*4,y+2]))}"/><path class="l-sleeve" d="${linePath(run)}"/><path class="l-a" d="${linePath(run)}"/><g transform="translate(${lineN(mid[0])} ${lineN(mid[1])}) rotate(-24)"><path class="l-tape" d="M-11 -4L10 -5L11 4L-10 5Z"/><path class="l-ink" d="M-3 -3L3 3M3 -3L-3 3"/></g><path class="l-end l-stroke" d="M${lineN(cx-9)} ${lineN(ey-7)}L${lineN(cx-1)} ${lineN(ey+7)}M${lineN(cx-1)} ${lineN(ey-7)}L${lineN(cx-9)} ${lineN(ey+7)}"/>`;
  }else if(key==='arachne'){
    // three threads let out of one place and hooked into the frame
    const sag=Math.min(34,room*.3),thread=y=>{const out=[];for(let i=0;i<=24;i++){const t=i/24,u=1-t;out.push([u*u*seam+2*u*t*(seam+room*.35)+t*t*cx,u*u*sy+2*u*t*(sy+(y-sy)*.75+sag*(y>=sy?1:-1))+t*t*y]);}return out;};
    const ends=[top+16,(top+bottom)/2,bottom-16];run=thread(ends[1]);
    body=ends.map((y,i)=>`<path class="${i===1?'l-a':'l-b'}" d="${linePath(thread(y))}"/><path class="${i===1?'l-end ':''}l-fill" d="M${lineN(cx-7)} ${lineN(y-4)}h7v10q-1 3 -7 5v-4q3 -1 3 -4h-3Z"/>`).join('');
  }else if(key==='seki'){
    // two strands wound round each other, running straight into the stitching of the frame
    run=lineCubic([seam,sy],[cx,cy],.62);const strand=phase=>{let l=0;return run.map(([x,y],i)=>{if(i)l+=Math.hypot(x-run[i-1][0],y-run[i-1][1]);const p=run[Math.max(0,i-1)],q=run[Math.min(run.length-1,i+1)],m=Math.hypot(q[0]-p[0],q[1]-p[1])||1,o=Math.sin(l/9+phase)*4*Math.min(1,i/4,(run.length-1-i)/4);return [x-(q[1]-p[1])/m*o,y+(q[0]-p[0])/m*o];});};
    body=`<path class="l-b" d="${linePath(strand(Math.PI))}"/><path class="l-a" d="${linePath(strand(0))}"/><g class="l-end"><circle class="l-fill" cx="${lineN(cx-2)}" cy="${lineN(ey)}" r="4.5"/><circle class="l-hole" cx="${lineN(cx-2)}" cy="${lineN(ey)}" r="1.6"/></g>`;
  }else{
    // a survey line: ruled off as it goes, closed on a reticle
    let ticks='';if(!flat)for(let y=Math.min(sy,cy)+10;y<Math.max(sy,cy)-8;y+=10)ticks+=`M${lineN(elbow)} ${lineN(y)}h${(Math.round((y-sy)/10)%5)?3:6}`;
    body=`<path class="l-a" d="${linePath(square)}"/><path class="l-b" d="${ticks}"/><g class="l-end"><rect class="l-stroke" x="${lineN(cx-14)}" y="${lineN(ey-7)}" width="14" height="14"/><path class="l-stroke" d="M${lineN(cx-7)} ${lineN(ey-10)}v6M${lineN(cx-7)} ${lineN(ey+4)}v6"/></g>`;
    if(!flat&&Math.abs(cy-sy)>110)body+=`<text class="l-text" transform="translate(${lineN(elbow-4)} ${lineN((sy+cy)/2)}) rotate(-90)" text-anchor="middle">TRACED</text>`;
  }
  if(sx<seam-1)run=[[sx,sy],...run];
  return {run,markup:lead+body,ends:{sy,cy:ey,elbow}};
}
// A path as transform keyframes: evenly paced, turning where it turns.
function lineKeyframes(run){
  const spans=[0];for(let i=1;i<run.length;i++)spans.push(spans[i-1]+Math.hypot(run[i][0]-run[i-1][0],run[i][1]-run[i-1][1]));
  const total=spans[spans.length-1]||1,frames=[];let turned=0,last=null;
  const angle=i=>{const a=Math.atan2(run[i+1][1]-run[i][1],run[i+1][0]-run[i][0])*180/Math.PI;if(last!==null){while(a+turned-last>180)turned-=360;while(a+turned-last<-180)turned+=360;}return last=a+turned;};
  for(let i=0;i<run.length;i++){
    const at=`translate(${lineN(run[i][0])}px,${lineN(run[i][1])}px)`,offset=Math.min(1,spans[i]/total),before=last;
    if(i<run.length-1){const next=angle(i);if(before!==null&&Math.abs(before-next)>1)frames.push({offset,transform:`${at} rotate(${lineN(before)}deg)`});frames.push({offset,transform:`${at} rotate(${lineN(next)}deg)`});}
    else frames.push({offset:1,transform:`${at} rotate(${lineN(before??0)}deg)`});
  }
  return {frames,total};
}

let activeHouseLine=null;
function createHouseLine({getMotion=()=>'full'}={}){
  if(typeof document==='undefined'||typeof MutationObserver!=='function'||typeof requestAnimationFrame!=='function'||typeof document.createElementNS!=='function'||!document.body?.append)return {dispose(){}};
  const html=document.documentElement,layer=document.createElement('div');
  layer.className='acid-line';layer.setAttribute('aria-hidden','true');layer.dataset.acidMotionOwned='';
  layer.innerHTML='<i class="l-seam"></i><i class="l-up"></i><svg></svg><i class="l-go"></i><i class="l-go"></i><i class="l-go"></i>';
  const [seamBar,upBar,svg,...goods]=layer.children;
  let key=null,shape='',route=null,travel=null,flow=[],active=null,frame=0,still=0,disposed=false;
  const slow=()=>getMotion()==='quiet'?2.2:1,moves=()=>getMotion()!=='off'&&typeof svg.animate==='function';
  const shown=node=>{const r=node?.getBoundingClientRect?.();return r&&r.width>0&&r.height>0?r:null;};
  function stop(){for(const run of flow)run.cancel();flow=[];}
  function play(node,frames,options){try{return node.animate(frames,options);}catch{return null;}}
  // Goods on the line for as long as the workspace is at work.
  function work(){
    stop();if(!key||!travel||layer.dataset.state!=='working'||!moves())return;
    const pipe=LINE_PIPE[key],count=getMotion()==='quiet'?1:pipe.pulses,duration=Math.max(900,Math.min(4200,travel.total/pipe.speed*1000))*slow();
    const frames=travel.frames.map(f=>({...f,opacity:f.offset<.04||f.offset>.97?0:1}));
    for(let i=0;i<count;i++){const run=play(goods[i],frames,{duration,iterations:Infinity,delay:-duration*(1-pipe.gap*i),easing:pipe.ease});if(run)flow.push(run);}
  }
  // One parcel, quickly. `back` sends it from the box to the workspace.
  function send(back=true){
    if(!key||!travel||!moves())return;
    const seen=travel.frames.map(f=>({...f,opacity:1})),duration=Math.max(260,Math.min(620,travel.total*1.15))*(getMotion()==='quiet'?1.4:1);
    const run=play(goods[goods.length-1],seen,{duration,direction:back?'reverse':'normal',easing:'cubic-bezier(.6,0,.4,1)'});
    if(!run)return;
    layer.dataset.sent=back?'out':'in';
    run.onfinish=()=>{
      delete layer.dataset.sent;if(!back)return;
      if(active?.isConnected){active.setAttribute('data-acid-line-hit','');const hit=active;setTimeout(()=>hit.removeAttribute('data-acid-line-hit'),360);}
      // and on up the seam to the number in the masthead
      if(route)play(upBar,[{transform:`translateY(${route.ends.sy-route.top-26}px)`,opacity:1},{transform:'translateY(0)',opacity:1,offset:.9},{transform:'translateY(0)',opacity:0}],{duration:260*slow(),easing:'cubic-bezier(.5,0,.2,1)'});
    };
  }
  // The branch is laid: out of the workspace, along the riser, into the box.
  function lay(){
    if(!route||!moves())return;
    const {box,ends}=route,l=ends.sy-box.y,c=ends.cy-box.y,r=Math.max(0,box.w-(ends.elbow-box.x)-14),pad=14,at=(a,b,right)=>`inset(${Math.max(0,a)}px ${right}px ${Math.max(0,box.h-b)}px 0px)`;
    play(svg,[{clipPath:at(l-pad,l+pad,box.w)},{clipPath:at(l-pad,l+pad,r),offset:.3},{clipPath:at(Math.min(l,c)-pad,Math.max(l,c)+pad,r),offset:.72},{clipPath:at(0,box.h,0)}],{duration:460*slow(),easing:key==='mida'?'steps(6,end)':'cubic-bezier(.5,0,.2,1)'});
  }
  // A page change prints over the branch; it is laid again when the slab has gone.
  let covered=0;
  function cover(time){
    if(!key)return;clearTimeout(covered);layer.dataset.covered='';
    covered=setTimeout(()=>{delete layer.dataset.covered;kick();lay();},time);
  }
  function hide(){if(layer.isConnected)layer.remove();stop();shape='';route=travel=active=null;}
  // One look at the page; says whether anything moved since the last.
  function look(){
    const want=html.getAttribute('data-acid-faction'),next=LINE_PIPE[want]&&html.getAttribute('data-acid-chrome')==='marathon'?want:null;
    if(next!==key){key=next;shape='';layer.dataset.faction=key??'';}
    if(!key||document.hidden){if(!key)hide();return false;}
    const rail=shown(document.querySelector(moduleSelector('.mP3x-q_sidebarCol'))),card=shown(document.querySelector('[data-composer-card]')??document.querySelector(moduleSelector('.GRgSLq_card')));
    let strip,at;
    for(const candidate of document.querySelectorAll('[data-acid-ws-strip][data-acid-ws-active],.acid-thin-rail .acid-thin-line[data-active]')){
      at=shown(candidate);if(at){strip=candidate;break;}
    }
    if(!rail||!at){hide();return false;}
    const top=rail.top,seam=rail.right,floor=rail.bottom-40,middle=at.top+at.height/2,inside=middle>top+12&&middle<floor;
    const sy=Math.max(top+14,Math.min(floor,middle)),room=card?card.left-seam:0;
    const state=strip.getAttribute('data-acid-ws-status')??strip.getAttribute('data-status')??'',fresh=active!==strip,moved=[key,Math.round(at.right),Math.round(sy),Math.round(seam),Math.round(top),inside,card?[card.left,card.top,card.height].map(Math.round):0].join();
    if(!layer.isConnected){document.body.append(layer);shape='';}
    if(layer.dataset.state!==state){const was=layer.dataset.state;layer.dataset.state=state;if(shape)work();if(!fresh&&was==='working'&&state!=='working')send(false);}
    if(moved===shape){active=strip;return false;}
    const first=!shape;shape=moved;active=strip;
    seamBar.style.left=upBar.style.left=lineN(seam-2)+'px';seamBar.style.top=upBar.style.top=lineN(top)+'px';seamBar.style.transform=`scaleY(${lineN(sy-top)})`;
    if(!card||room<14||card.top>innerHeight){svg.style.display='none';stop();route=travel=null;return true;}
    svg.style.display='';
    const path=houseRoute(key,{from:[inside?at.right:seam,sy],seam,to:[card.left,card.top+card.height/2],top:card.top,bottom:card.bottom}),xs=path.run.map(p=>p[0]),ys=[...path.run.map(p=>p[1]),...(key==='arachne'?[card.top,card.bottom]:[])];
    const x=Math.floor(Math.min(...xs))-4,y=Math.floor(Math.min(...ys))-16,w=Math.ceil(card.left)-x,hh=Math.ceil(Math.max(...ys))+16-y;
    svg.setAttribute('viewBox',`${x} ${y} ${w} ${hh}`);Object.assign(svg.style,{left:x+'px',top:y+'px',width:w+'px',height:hh+'px'});
    svg.innerHTML=path.markup;route={...path,top,box:{x,y,w,h:hh}};travel=lineKeyframes(path.run);work();
    if((fresh||first)&&layer.dataset.covered===undefined)lay();
    return true;
  }
  // Ends move rarely but for a while when they do: look often until they have settled, then seldom.
  function settle(){
    frame=0;if(disposed||document.hidden)return;
    still=look()?0:still+1;
    if(key&&still<14)frame=requestAnimationFrame(settle);
  }
  const kick=()=>{
    if(disposed||document.hidden||(!key&&!html.hasAttribute('data-acid-faction')))return;
    still=0;if(!frame)frame=requestAnimationFrame(settle);
  };
  const timer=setInterval(()=>{if(key&&!frame&&!disposed&&!document.hidden&&look())kick();},260);
  // Reapplying the same root attributes must not restart a 14-frame settle or a running flow.
  const watch=new MutationObserver(records=>{
    let changed=false,motion=false;
    for(const {attributeName,oldValue} of records){
      if(oldValue===html.getAttribute(attributeName))continue;
      changed=true;if(attributeName==='data-industrial-motion')motion=true;
    }
    if(motion&&key)work();
    if(changed)kick();
  });
  watch.observe(html,{attributes:true,attributeOldValue:true,attributeFilter:['data-acid-faction','data-acid-chrome','data-acid-sidebar','data-industrial-motion']});
  const inBox=target=>target?.closest?.('[data-composer-card]');
  const onKey=event=>{if(event.key==='Enter'&&!event.shiftKey&&!event.isComposing&&inBox(event.target)&&(event.target.textContent||event.target.value||'').trim())send();};
  const onClick=event=>{const button=event.target?.closest?.('[data-composer-card] button');if(button?.matches(moduleSelector('.GRgSLq_primary,.RlGAzG_primary')))send();};
  document.addEventListener('keydown',onKey,true);document.addEventListener('click',onClick,true);addEventListener('resize',kick);document.addEventListener('visibilitychange',kick);
  kick();
  return activeHouseLine={send,cover,dispose(){disposed=true;activeHouseLine=null;clearTimeout(covered);cancelAnimationFrame(frame);clearInterval(timer);watch.disconnect();document.removeEventListener('keydown',onKey,true);document.removeEventListener('click',onClick,true);removeEventListener('resize',kick);document.removeEventListener('visibilitychange',kick);hide();}};
}
