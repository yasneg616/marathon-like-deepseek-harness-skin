// The moving ground of a contract: one canvas laid under the conversation, plus a few CSS props.
// Every company moves the way its own film does (the drawing is ours). Two of them live here, the rest
// in ground-scenes.js:
//   CyberAcme   — desk: rows of data slide along the diagonal while slabs rise sheet by sheet;
//                 conversation: the lit wall, its banners creeping past and its panes coming on.
//   NuCaloric   — desk: measuring tapes slide, a crop grows out of the shelf and sways, grain falls
//                 and now and then settles into the mark; conversation: the crop stays in the margins.
// Capped near 30 frames a second, still while the window is hidden, one frozen frame with motion off.
const GROUND_PROPS={
  cyac:'<i class="g-scrim"></i>',
  traxus:'<i class="g-sky"><i class="a"></i><i class="b"></i></i><i class="g-scrim"></i>',
  nucal:'<i class="g-side"></i><i class="g-shelf"></i><i class="g-diag"></i><i class="g-icons"></i><i class="g-num"></i><i class="g-pouch"></i>',
  mida:'',
  arachne:'<i class="g-frieze"></i>',
  seki:'<i class="g-kana"></i><canvas class="g-flower"></canvas><i class="g-silk"></i><i class="g-needle"></i>'+[[1,0],[4,9],[7,4],[2.5,14],[92,2],[95,11],[98,6],[93.5,16]].map(([x,d],i)=>`<i class="g-fall" style="left:${x}%;--fd:${-d}s;--ft:${15+i%4*3}s"></i>`).join(''),
  uesc:''
};
const GROUND_SCENES={
  cyac:ctx=>({desk:createCityScene(ctx),talk:createNightWallScene(ctx)}),
  traxus:ctx=>Object.assign(createMineScene(ctx),{dpr:1.2}),nucal:ctx=>createFarmScene(ctx),mida:ctx=>createPirateScene(ctx),
  arachne:ctx=>createRiteScene(ctx),seki:ctx=>createBloomScene(ctx),uesc:ctx=>createSurveyScene(ctx)
};
const groundRandom=seed=>()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
const groundClamp=v=>v<0?0:v>1?1:v;
const groundEase=v=>{v=groundClamp(v);return v<.5?16*v**5:1-(-2*v+2)**5/2;};
const groundOut=v=>1-(1-groundClamp(v))**4;

// ── CyberAcme ───────────────────────────────────────────────────────────────────────────────
const CITY={B0:'#060D78',B1:'#0C1AB4',B2:'#1528DE',B3:'#3F74F0',B4:'#7DB4FF',G1:'#4FE05A',G2:'#8FF09A',G3:'#C8F8C2',DG:'#0B4A14'};
// Five scan lines per letter; each is a list of spans in letter widths.
const CITY_GLYPHS={C:[[[0,1]],[[0,.32]],[[0,.32]],[[0,.32]],[[0,1]]],Y:[[[0,.3],[.7,1]],[[.1,.42],[.58,.9]],[[.26,.74]],[[.34,.66]],[[.34,.66]]],A:[[[.26,.74]],[[.18,.44],[.56,.82]],[[.1,.9]],[[.06,.32],[.68,.94]],[[0,.28],[.72,1]]],L:[[[0,.32]],[[0,.32]],[[0,.32]],[[0,.32]],[[0,1]]],I:[[[.3,.7]],[[.3,.7]],[[.3,.7]],[[.3,.7]],[[.3,.7]]],N:[[[0,.36],[.7,1]],[[0,.5],[.7,1]],[[0,.3],[.36,1]],[[0,.3],[.52,1]],[[0,.3],[.66,1]]],K:[[[0,.3],[.64,1]],[[0,.3],[.48,.84]],[[0,.66]],[[0,.3],[.48,.84]],[[0,.3],[.64,1]]]};
function createCityScene(ctx){
  const {B0,B1,B2,B3,B4,G1,G2,G3,DG}=CITY,rnd=groundRandom(47),pick=list=>list[rnd()*list.length|0],STEP=7;
  const REST=[0,-.4,.5,0,-.6];
  const word=(text,x,y,cw,lh,slips)=>{
    const p=new Path2D(),gap=lh>15?3:1;
    for(let li=0;li<5;li++)for(let i=0;i<text.length;i++)for(const [a,b] of CITY_GLYPHS[text[i]][li])p.rect(x+i*cw*1.12+a*cw+slips[li],y+li*lh,(b-a)*cw,lh-gap);
    return p;
  };
  const bars=(x,y,w,h,density=.5)=>{const p=new Path2D();let at=0;while(at<w){const t=pick([1,1,2,2,3,5,8]);if(rnd()<density)p.rect(x+at,y,Math.min(t,w-at),h);at+=t+pick([1,2,3]);}return p;};
  const dots=(x,y,nx,ny,s,r=3.2)=>{const p=new Path2D();for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)if(rnd()<.8)p.rect(x+i*s-r/2,y+j*s-r/2,r,r);return p;};
  const box=(x,y,w,h)=>{const p=new Path2D();p.rect(x,y,w,h);return p;};
  const ink=(p,c)=>({p,c}),say=(text,x,y,size,c,outline)=>({text,x,y,size,c,outline}),live=(text,x,y,cw,lh,c,slip)=>({word:text,x,y,cw,lh,c,slip,p:word(text,x,y,cw,lh,REST.map(v=>v*slip)),seed:rnd()*7});
  const slabs=[];
  // cx,cy is the middle of the top face when the slab stands at its full k sheets.
  const slab=(cx,cy,w,h,k,top,side,lip,decor=[],move={})=>slabs.push({w,h,k,top,side,lip,decor,e:cx-(.9*w-.66*h)/2,f:cy-(.42*w+.6*h)/2,lo:move.lo??.4,period:move.period??(10+rnd()*7),phase:move.phase??rnd(),slide:move.slide??0,still:!!move.still});
  for(const [x,y,w,h,k,t,s,l] of [[470,150,190,120,3,B2,B1,B4],[330,60,120,90,2,B3,B1,B4],[300,260,90,200,2,B1,B0,B2],[1250,360,220,70,2,B4,B3,G3],[1330,450,90,120,3,B3,B1,B4],[1120,330,120,60,2,B3,B2,G2],[190,640,120,160,3,B2,B0,B3],[60,700,150,70,2,G2,'#1E8A5A',G3],[1050,760,160,80,2,B2,B1,B4],[1420,700,240,60,2,B4,B3,G3]])
    slab(x,y,w,h,k,t,s,l,[ink(bars(8,8,w-16,h-16,.22),l)],{lo:0,slide:pick([-1,1])*(40+rnd()*70)});
  slab(1390,150,300,230,7,[G3,B4],B2,B4,[live('CYAC',16,36,62,22,B2,9),ink(bars(16,168,262,40),B3)]);
  slab(820,70,430,250,9,[G1,G2],'#1E8A5A',G2,[ink(bars(190,0,236,250,.42),'#1B6FC0'),ink(box(0,76,180,5),B2),ink(box(178,0,5,250),B2),say('C3.7',24,56,50,B2),ink(box(24,66,104,4),B2),ink(bars(14,100,150,60,.6),G2)],{lo:.5});
  slab(1120,196,90,70,12,G2,B1,B4,[ink(bars(8,10,74,50),B2)],{lo:.1,period:7});
  slab(60,330,260,300,8,B1,B0,B3,[ink(dots(20,20,12,14,19),B4),ink(box(0,188,260,4),B3)]);
  slab(120,110,220,150,6,B0,'#040850',B2,[live('LINK',18,40,42,14,B3,6)]);
  // The quiet stage the words and the composer stand on: it never moves.
  slab(820,530,960,520,11,[B2,B1],B0,B3,[ink(box(0,299,960,2),B1),ink(box(619,0,2,520),B1),ink(dots(640,310,16,10,20,2.6),B3),say('0418.9/07',700,276,40,B3,true)],{still:true});
  slab(1520,560,230,250,10,B2,B0,G1,[live('CY',20,26,80,18,G1,8),say('LINK LAYER',20,146,28,G2),ink(bars(20,166,180,60,.4),G1)]);
  slab(300,850,460,150,8,[G3,B4],B3,G3,[ink(bars(20,20,180,110),G1),ink(box(230,30,200,34),G1)]);
  slab(70,880,170,130,11,G1,DG,G2,[ink(bars(10,10,150,110,.35),DG)],{lo:.2});
  slab(760,940,330,170,6,B1,B0,B3,[ink(dots(14,14,18,7,18,3),G2),ink(box(0,130,330,14),G1)],{lo:.2});
  slab(1180,880,300,190,9,[B3,G2],B1,G3,[live('LINK',22,30,52,18,B2,8),ink(bars(22,132,250,34),B2)]);
  slab(1480,930,200,150,12,G1,'#158A3A',G3,[say('7B',18,60,54,B1),ink(bars(18,80,160,50),B1)],{lo:.3});
  for(const [x,y,k,c] of [[520,800,13,G2],[566,822,17,B4],[980,800,12,B3],[1380,740,14,G3],[1426,330,13,B4],[240,470,10,B3],[640,150,9,G3]])slab(x,y,46,40,k,c,B0,c,[],{lo:.05,period:5+rnd()*4});
  const tops=slabs.map(s=>{if(!Array.isArray(s.top))return s.top;const g=ctx.createLinearGradient(0,0,s.w,0);g.addColorStop(0,s.top[0]);g.addColorStop(1,s.top[1]);return g;});
  // Rows of data on the ground: each slides along the plane's own x axis and wraps.
  const LANE=2400,lanes=[];
  for(let y=-330;y<1560;y+=78+rnd()*52){
    const h=pick([14,22,30,40]),groups=new Map(),add=(c,x,w)=>{if(!groups.has(c))groups.set(c,new Path2D());groups.get(c).rect(x,0,w,h);};
    for(let x=0;x<LANE-180;){
      const w=pick([30,46,70,110,180]),c=pick([G1,G1,G2,B4,B3,B0,B1,G3]);
      if(rnd()<.62){if(rnd()<.4)for(let b=0;b<w;b+=8)add(c,x+b,pick([2,4,5]));else add(c,x,w);}
      x+=w+pick([6,10,30,90]);
    }
    lanes.push({y,h,v:(24+rnd()*62)*(rnd()<.85?1:-1),groups:[...groups],a:.5+rnd()*.4});
  }
  const packets=Array.from({length:34},()=>({y:pick(lanes).y-8+rnd()*4,x:rnd()*LANE,v:170+rnd()*260,l:24+rnd()*60}));
  const cross=new Path2D(),seen=[];
  while(seen.length<46){const x=20+rnd()*1560,y=16+rnd()*968;if(seen.every(q=>Math.abs(q[0]-x)+Math.abs(q[1]-y)>110)){seen.push([x,y]);cross.moveTo(x-7,y+2);cross.lineTo(x+7,y-2);cross.moveTo(x-2,y-7);cross.lineTo(x+2,y+7);}}
  const floor=ctx.createLinearGradient(0,0,1600,500);floor.addColorStop(0,B1);floor.addColorStop(1,B3);
  const bloom=(x,y,r,a)=>{const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(200,248,194,${a})`);g.addColorStop(1,'rgba(79,176,240,0)');return g;};
  const b1=bloom(1180,300,420,.4),b2=bloom(330,890,420,.6);
  // low → up → hold → down, one sheet at a time.
  const lift=(s,t)=>{if(s.still)return 1;const u=(t/s.period+s.phase)%1;return u<.14?groundEase(u/.14):u<.56?1:u<.7?1-groundEase((u-.56)/.14):0;};
  return function drawCity(W,H,t){
    const k=Math.max(W/1600,H/1000)*1.03,base=ctx.getTransform();
    ctx.translate(W/2+Math.sin(t*.11)*12,H/2+Math.cos(t*.09)*8);ctx.scale(k,k);ctx.translate(-800,-500);
    ctx.fillStyle=floor;ctx.fillRect(-60,-60,1720,1120);ctx.fillStyle=b1;ctx.fillRect(700,-60,960,800);ctx.fillStyle=b2;ctx.fillRect(-100,440,900,620);
    ctx.save();ctx.transform(.9,.42,-.66,.6,300,-300);
    for(const lane of lanes){
      const x=((lane.v*t)%LANE+LANE)%LANE;ctx.globalAlpha=lane.a;
      for(const dx of [x-LANE,x]){ctx.save();ctx.translate(dx,lane.y);for(const [c,p] of lane.groups){ctx.fillStyle=c;ctx.fill(p);}ctx.restore();}
    }
    ctx.globalAlpha=.9;ctx.fillStyle=G3;for(const p of packets)ctx.fillRect((p.x+p.v*t)%LANE-200,p.y,p.l,3);
    ctx.restore();ctx.globalAlpha=1;
    for(let i=0;i<slabs.length;i++){
      const s=slabs[i],u=lift(s,t),full=s.k*STEP,height=s.still?full:Math.max(0,Math.round((s.lo+(1-s.lo)*u)*s.k*2)/2*STEP),glide=s.slide*u;
      const e=s.e+.9*glide,f=s.f+.42*glide+full-height;
      const dx=e-.66*s.h,dy=f+.6*s.h,cx=dx+.9*s.w,cy=dy+.42*s.w,bx=e+.9*s.w,by=f+.42*s.w;
      if(height>0){
        ctx.beginPath();ctx.moveTo(dx,dy);ctx.lineTo(cx,cy);ctx.lineTo(bx,by);ctx.lineTo(bx,by+height);ctx.lineTo(cx,cy+height);ctx.lineTo(dx,dy+height);ctx.closePath();ctx.fillStyle=s.side;ctx.fill();
        ctx.beginPath();for(let j=STEP-1;j<=height;j+=STEP){ctx.moveTo(dx,dy+j);ctx.lineTo(cx,cy+j);ctx.lineTo(bx,by+j);}
        ctx.strokeStyle=s.lip;ctx.lineWidth=2.4;ctx.stroke();
        ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(bx,by);ctx.lineTo(bx,by+height);ctx.lineTo(cx,cy+height);ctx.closePath();ctx.fillStyle='rgba(2,4,50,.22)';ctx.fill();
      }
      ctx.save();ctx.transform(.9,.42,-.66,.6,e,f);ctx.fillStyle=tops[i];ctx.fillRect(0,0,s.w,s.h);
      for(const d of s.decor){
        if(d.text){ctx.font=`700 ${d.size}px Consolas,monospace`;if(d.outline){ctx.strokeStyle=d.c;ctx.lineWidth=1.4;ctx.strokeText(d.text,d.x,d.y);}else{ctx.fillStyle=d.c;ctx.fillText(d.text,d.x,d.y);}continue;}
        ctx.fillStyle=d.c;
        // A word tears along its scan lines for a moment, then settles again.
        if(d.word&&(t+d.seed)%7<.5){const n=groundRandom(Math.floor(t*14)+Math.floor(d.seed*99));ctx.fill(word(d.word,d.x,d.y,d.cw,d.lh,REST.map(()=>(n()-.5)*d.slip*7)));}
        else ctx.fill(d.p);
      }
      ctx.restore();
    }
    ctx.strokeStyle='#03072E';ctx.lineWidth=1.8;ctx.stroke(cross);
    ctx.setTransform(base);
  };
}
function createNightWallScene(ctx){
  const rnd=groundRandom(19),pick=list=>list[rnd()*list.length|0],mark=new Path2D(FACTIONS.cyac.logo);
  const bands=[[40,70,90,440,['#1528DE','#0C1AB4','#0B4A14','#1528DE'],.8,9],[128,104,150,440,['#E6FF3A','#B8F52E','#3BEB4B','#3BEB4B','#1FA838'],1,0],[236,30,250,440,['#3BEB4B','#1528DE','#8FF09A'],.9,-22],[300,96,60,440,['#0B4A14','#1FA838','#0B4A14','#3BEB4B','#8FF09A'],.9,14],[430,40,180,440,['#1528DE','#1FA838','#0C1AB4'],.75,-12]].map(([y,h,x0,x1,cols,o,v])=>{
    const panes=[];let length=0;while(length<x1-x0+90){const w=pick([8,14,22,36,60]);panes.push({x:length,w,c:pick(cols),level:.4+rnd()*.6,next:rnd()*2});length+=w;}
    return {y,h,x0,x1,o,v,panes,length,sweep:rnd()*6};
  });
  const lights=Array.from({length:64},()=>({x:6+rnd()*410,y:rnd(),v:.004+rnd()*.012,r:1.4+rnd()*2.2,c:pick(['#3BEB4B','#3BEB4B','#E6FF3A','#4A68FF']),on:rnd()*9}));
  const face=(t,alpha)=>{
    for(const b of bands){
      ctx.save();ctx.beginPath();ctx.rect(b.x0,b.y,b.x1-b.x0,b.h);ctx.clip();
      const shift=((b.v*t)%b.length+b.length)%b.length,sweep=((t+b.sweep)%6)/1.1*(b.x1-b.x0+120)-60;
      for(const p of b.panes)for(const x of [b.x0+p.x+shift,b.x0+p.x+shift-b.length]){
        if(x>b.x1||x+p.w<b.x0)continue;
        const hit=Math.abs(x-b.x0-sweep)<46;ctx.globalAlpha=alpha*(hit?1:b.o*p.level);ctx.fillStyle=p.c;ctx.fillRect(x,b.y,p.w,b.h);
      }
      ctx.restore();
    }
    ctx.globalAlpha=1;ctx.fillStyle='#020503';ctx.save();ctx.translate(300,134);ctx.scale(.72,.72);ctx.fill(mark);ctx.restore();
    ctx.font='700 40px Helvetica,Arial,sans-serif';ctx.fillText('CyAc',166,206);
  };
  return function drawNight(W,H,t){
    for(const b of bands)for(const p of b.panes)if(t>p.next){p.level=pick([.25,.45,.7,1]);p.next=t+.8+rnd()*4;}
    ctx.clearRect(0,0,W,H);ctx.save();ctx.translate(W-420,0);
    for(const [dy,a] of [[0,.95],[420,.24]]){ctx.save();ctx.transform(1,-.46,0,1,0,184+dy);face(t,a);ctx.restore();}
    for(const l of lights){const y=(1-((l.y+l.v*t)%1))*H;ctx.globalAlpha=Math.floor(t*1.6+l.on)%7===0?.15:.85;ctx.fillStyle=l.c;ctx.beginPath();ctx.ellipse(l.x,y,l.r*1.25,l.r,0,0,7);ctx.fill();}
    ctx.globalAlpha=1;ctx.restore();
  };
}

// ── NuCaloric ───────────────────────────────────────────────────────────────────────────────
// Plants are drawn once in a 100-unit space (root at 0,0, growing towards −y) and posed by the canvas.
function cropShapes(){
  const blade=(p,y,dx,up,fat)=>{p.moveTo(0,-y);p.quadraticCurveTo(dx*.42,-y-up*1.15,dx,-y-up*.55);p.quadraticCurveTo(dx*.4,-y-up*.78+fat,0,-y+fat*.9);p.closePath();};
  const stem=(p,top)=>{p.moveTo(-1.1,2);p.quadraticCurveTo(-.4,-top*.5,0,-top);p.quadraticCurveTo(.9,-top*.5,1.3,2);p.closePath();};
  const grass=new Path2D();stem(grass,98);for(const [y,dx,up] of [[10,34,30],[16,-38,34],[30,30,36],[40,-28,34],[56,20,30],[64,-16,26]])blade(grass,y,dx,up,4.5);
  const wheat=new Path2D();stem(wheat,70);for(const [y,dx,up] of [[8,30,26],[20,-30,28],[34,20,24]])blade(wheat,y,dx,up,4);
  for(let i=0;i<6;i++){const y=58+i*6.5,w=7.2-i*.55;for(const d of [-1,1]){wheat.moveTo(0,-y);wheat.quadraticCurveTo(d*w*.3,-y-7,d*w,-y-9);wheat.quadraticCurveTo(d*w*1.05,-y-2,0,-y);wheat.closePath();}}
  wheat.moveTo(0,-112);wheat.quadraticCurveTo(3,-102,0,-95);wheat.quadraticCurveTo(-3,-102,0,-112);wheat.closePath();
  const sprout=new Path2D();stem(sprout,46);blade(sprout,40,30,26,7);blade(sprout,40,-26,22,7);blade(sprout,14,20,16,4);
  return [grass,wheat,grass,sprout,wheat];
}
function createFarmScene(ctx){
  const rnd=groundRandom(83),pick=list=>list[rnd()*list.length|0],shapes=cropShapes();
  const plants=Array.from({length:46},(_,i)=>({x:(i+.15+rnd()*.7)/46,size:.55+rnd()*.75,shape:pick(shapes),tone:i%3,sway:rnd()*6,flip:rnd()<.5?-1:1})).sort((a,b)=>a.tone-b.tone);
  // Grain, and where each grain stands when the mark is spelled out.
  const spots=[],logo=new Path2D(FACTIONS.nucal.logo);
  ctx.save();ctx.setTransform(1,0,0,1,0,0);for(let y=40;y<90;y+=5.2)for(let x=12;x<120;x+=5.2)if(ctx.isPointInPath(logo,x,y))spots.push([x-64,y-64]);ctx.restore();
  const grains=spots.map(([x,y])=>({tx:x,ty:y,x:rnd(),y:rnd(),v:.05+rnd()*.12,r:1.8+rnd()*2.6,spin:(rnd()-.5)*5,a:rnd()*6,c:pick(['#FFFFFF','#FFFFFF','#FFC2D6','#8A0A35','#120C0F']),late:rnd()}));
  const TAPE=1560,TH=112;let tape=null;
  const buildTape=()=>{
    const c=document.createElement('canvas'),q=c.getContext('2d');c.width=TAPE;c.height=TH;if(!q)return c;
    q.fillStyle='#F1004F';q.fillRect(0,0,TAPE,TH);q.fillStyle='#C9063F';q.fillRect(0,0,TAPE,2);q.fillRect(0,TH-2,TAPE,2);
    for(let x=0;x<TAPE;x+=13)q.fillRect(x,TH-(x%130===0?20:9),2,18);
    q.fillStyle='#DD0049';q.font='italic 900 92px "Helvetica Neue",Arial,sans-serif';q.textBaseline='middle';
    for(const [text,x] of [['07',30],['24',560],['36',1080]])q.fillText(text,x,TH/2-4);
    q.font='italic 800 24px "Helvetica Neue",Arial,sans-serif';for(const [text,x] of [['SEED',210],['FEED',740],['RATION',1260]])q.fillText(text,x,40);
    for(const x of [320,850,1400])for(let i=0;i<9;i++){q.save();q.translate(x+i*11,64);q.transform(1,0,-.7,1,0,0);q.fillRect(0,0,4,22);q.restore();}
    q.fillStyle='#8A0A35';for(const x of [500,1030,1530]){q.save();q.translate(x,TH-4);q.scale(.62,.62);q.fill(shapes[3]);q.restore();q.beginPath();q.ellipse(x,TH-4,11,6,0,0,7);q.fill();}
    return c;
  };
  const crop=(W,base,t,tones,height,keep)=>{
    for(const p of plants){
      const x=p.x*W;if(!keep(x))continue;
      // A wave crosses the field: cut, a breath, then it comes up again.
      const u=((t+6-p.x*3.2)%30+30)%30,grow=t<0?1:u<1.9?groundOut((u-p.sway*.06)/1.6):u>29.4?1-groundEase((u-29.4)/.6):1;
      if(grow<=.01)continue;
      const s=p.size*height/100,lean=Math.sin(t*.9+p.sway+p.x*9)*.09+Math.sin(t*.37+p.x*5)*.06;
      ctx.save();ctx.translate(x,base);ctx.transform(s*p.flip*(.6+.4*grow),0,-lean*s,s*grow,0,0);ctx.fillStyle=tones[p.tone];ctx.fill(p.shape);ctx.restore();
    }
  };
  const fall=(W,H,t,keep,mark)=>{
    const c=t%24,gather=mark?(c<14?0:c<20?1:0):0,since=c<14?0:c<20?c-14:c-20;
    for(const g of grains){
      const fx=((g.x+Math.sin(t*.4+g.a)*.012)%1+1)%1*W,fy=((g.y+g.v*t)%1)*(H+20)-10;let x=fx,y=fy,turn=g.a+g.spin*t,tint=0;
      if(mark){
        const pull=gather?groundEase((since-g.late*.9)/1.2):c>=20?1-groundEase((since-g.late*.4)/.9):0;
        if(pull>0){x+=(mark.x+g.tx*mark.s-x)*pull;y+=(mark.y+g.ty*mark.s-y)*pull;turn*=1-pull;tint=pull;}
      }
      if(!keep(x))continue;
      ctx.save();ctx.translate(x,y);ctx.rotate(turn);ctx.fillStyle=tint>.5?'#FFFFFF':g.c;ctx.beginPath();ctx.ellipse(0,0,g.r*(1+tint*.5),g.r*(.55+tint*.95),0,0,7);ctx.fill();ctx.restore();
    }
  };
  return {
    desk(W,H,t){
      tape??=buildTape();ctx.clearRect(0,0,W,H);
      const shelf=innerHeight<=780?64:124;
      ctx.save();ctx.beginPath();ctx.rect(0,0,W,H-shelf);ctx.clip();
      ctx.save();ctx.translate(W/2,H/2);ctx.rotate(-.25);const reach=W*.75+H*.4;
      for(let i=-4;i<=4;i++){const v=(i&1?-1:1)*(16+(i+4)%3*7),x=((v*t+i*410)%TAPE+TAPE)%TAPE;for(let at=x-TAPE-reach;at<reach;at+=TAPE)if(at+TAPE>-reach)ctx.drawImage(tape,at,i*158-TH/2);}
      ctx.restore();
      fall(W,H,t,()=>true,{x:W*.64,y:H*.2,s:1.55});
      crop(W,H-shelf+2,t,['#FF5C91','#C20845','#8A0A35'],Math.min(190,H*.27),()=>true);
      ctx.restore();
    },
    talk(W,H,t,busy){
      ctx.clearRect(0,0,W,H);const edge=Math.min(150,W*.13),margin=x=>x<edge||x>W-edge;
      if(busy)fall(W,H,t,margin,null);
      crop(W,H+4,t,['#FFB3CC','#FF6B9A','#FF0A5A'],Math.min(170,H*.26),margin);
    }
  };
}

// ── the layer ───────────────────────────────────────────────────────────────────────────────
function createFactionGround({getMotion=()=>'full',findRoot}={}){
  const probe=typeof document!=='undefined'?document.createElement?.('canvas'):null;
  if(!probe?.getContext||typeof MutationObserver!=='function'||typeof ResizeObserver!=='function'||typeof requestAnimationFrame!=='function'||typeof Path2D!=='function')return {dispose(){}};
  const html=document.documentElement,layer=document.createElement('div'),canvas=document.createElement('canvas'),props=document.createElement('div');
  layer.className='acid-ground';layer.setAttribute('aria-hidden','true');layer.dataset.acidMotionOwned='';props.className='acid-ground-props';layer.append(canvas,props);
  const ctx=canvas.getContext('2d');if(!ctx)return {dispose(){}};
  let root=null,key=null,scenes=null,W=0,H=0,dpr=1,frame=0,last=0,clock=30,pace=1,disposed=false;
  const desk=()=>root?.dataset.phase==='hero'||(!root?.dataset.phase&&!!root?.querySelector('.demo-center'));
  const build=()=>{canvas.style.opacity='';scenes=key?GROUND_SCENES[key](ctx):null;};
  // Where the chat box stands, for a scene that works round it. Looked up now and then, not every frame.
  let card=null,box=null,boxAge=0;
  function releaseCard(){
    if(card)sizeObserver.unobserve(card);
    card=null;box=null;boxAge=0;
  }
  function chatBox(){
    if(card&&!card.isConnected)releaseCard();
    if(!card){
      // A missing composer gets the same short lease as a measured one, not two queries per frame.
      if(boxAge>0){boxAge--;return null;}
      card=root.querySelector('.acid-accepted-composer,[data-composer-card]')??root.querySelector(moduleSelector('.GRgSLq_card'));
      if(!card){boxAge=8;return null;}
      sizeObserver.observe(card);
    }
    if(boxAge--<=0){boxAge=8;const a=card.getBoundingClientRect(),b=layer.getBoundingClientRect(),k=b.width/W||1;box=a.width?{x:(a.left-b.left)/k,y:(a.top-b.top)/k,w:a.width/k,h:a.height/k}:null;}
    return box;
  }
  const busy=()=>html.hasAttribute('data-acid-busy');
  function paint(){
    if(!scenes||!W||!H)return;
    const hero=desk(),name=hero?'desk':'talk';if(layer.dataset.scene!==name)layer.dataset.scene=name;
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.globalAlpha=1;
    scenes[name](W,H,clock,busy(),scenes.box?chatBox():null);
  }
  function tick(now){
    frame=0;if(disposed||!key||!root?.isConnected)return;
    const motion=getMotion();
    if(document.hidden)return;
    if(motion==='off'){paint();return;}
    if(now-last>=30){
      const dt=Math.min((now-last)/1000,.1);last=now;
      pace+=((motion==='quiet'?.35:1)*(busy()?1.7:1)-pace)*.05;clock+=dt*pace;paint();
    }
    frame=requestAnimationFrame(tick);
  }
  const kick=()=>{if(key&&root&&!document.hidden&&!frame&&!disposed){last=performance.now();frame=requestAnimationFrame(tick);}};
  const sizeObserver=new ResizeObserver(()=>{
    if(!root)return;boxAge=0;W=root.clientWidth;H=root.clientHeight;dpr=Math.min(devicePixelRatio||1,scenes?.dpr??1.5);
    const w=Math.round(W*dpr),h=Math.round(H*dpr);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;if(!document.hidden)paint();}
    kick();
  });
  const phaseObserver=new MutationObserver(()=>{boxAge=0;kick();});
  const locate=findRoot??(()=>dotStageRoot()??document.querySelector(moduleSelector('.mP3x-q_centerCol .an3WzG_root')));
  function detach(){releaseCard();sizeObserver.disconnect();phaseObserver.disconnect();layer.remove();html.removeAttribute('data-acid-ground');if(root)delete root.dataset.acidGroundRoot;root=null;}
  function sync(){
    if(disposed)return;
    const want=html.getAttribute('data-acid-faction'),next=GROUND_SCENES[want]&&html.getAttribute('data-acid-chrome')==='marathon'?want:null;
    if(next!==key){
      releaseCard();key=next;layer.dataset.faction=key??'';props.innerHTML=key?GROUND_PROPS[key]:'';build();
      if(root&&key){sizeObserver.unobserve(root);sizeObserver.observe(root);}
    }
    if(!key){if(root)detach();return;}
    if(!root?.isConnected||!layer.isConnected){
      detach();const found=locate();if(!found)return;
      root=found;root.dataset.acidGroundRoot='';root.prepend(layer);sizeObserver.observe(root);phaseObserver.observe(root,{attributes:true,attributeFilter:['data-phase']});
    }
    if(html.getAttribute('data-acid-ground')!==key)html.setAttribute('data-acid-ground',key);
    kick();
  }
  const attributeObserver=new MutationObserver(records=>{
    if(records.some(record=>record.oldValue!==html.getAttribute(record.attributeName)))sync();
  });
  attributeObserver.observe(html,{attributes:true,attributeOldValue:true,attributeFilter:['data-acid-faction','data-acid-chrome','data-industrial-motion']});
  // The conversation root is remounted on some switches; look again only when it is really gone.
  const timer=setInterval(()=>{if(key&&!document.hidden&&!(root?.isConnected&&layer.isConnected))sync();},600);
  const visibility=()=>{if(!document.hidden)sync();};
  document.addEventListener('visibilitychange',visibility);
  sync();
  return {dispose(){disposed=true;cancelAnimationFrame(frame);clearInterval(timer);attributeObserver.disconnect();document.removeEventListener('visibilitychange',visibility);detach();}};
}
