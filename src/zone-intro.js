// Opening the app the way a runner enters a zone: the DSH mark, the zone card, the map pushing in under
// nested frames and markers, the zone's colour filling the screen, then the screen breaking into dot-matrix
// blocks with the app showing through. Eleven seconds, skippable. Every frame is drawn from t alone (like
// linkFrame), so the showcase can record it frame by frame. Shapes, words and numbers are the skin's own.
const ZONE={logo:.12,signature:.78,title:2.65,map:3.08,push:3.54,marks:3.72,jump:5.2,solid:5.55,hide:7.5,breakAt:8.1,dissolve:8.83,orange:9.03,reveal:9.07,clear:10.85,end:11};
const ZONE_BEATS=[0,.6,.9];
// Measured from 60 fps footage of the current game: the snake covers the screen in about 0.63 s, a chunk every
// four frames, each one white-blue until the next lands; the orange runs its path in half a second with the app
// a couple of chunks behind; the leftover crosses go almost together a second and a bit later.
const ZONE_SNAKE=.63,ZONE_WIPE=.5,ZONE_SWEEP=.6;
// The push: a slow creep under the frames, then the camera cuts in three hard jumps to solid colour.
const ZONE_JUMPS=[[0,1.9],[.18,2.65],[.28,3.8]];
// Under the image the app shows in two tones: the HUD frame and the workspace list in green crosses, the
// conversation in grey squares on black. The crosses left behind by the wipe are always orange-red.
const ZONE_SKY='#43E06B',ZONE_EMBER='#FF4422';
// Windows draws minimize / maximize / close above every page (Electron's title bar overlay), so no canvas can
// cover them. Harness repaints them from a probe whenever <head> changes; while the zone plays the probe is
// given whatever the intro shows in that corner, symbols included, so the three buttons melt into it.
const ZONE_CAPTION='html[data-industrial-acid][data-windows-titlebar] body>span[style*="--dsw-specific-sidebar-fill"]';
function zoneZoom(t){
  if(t<ZONE.push)return 1;
  if(t<ZONE.jump)return 1+.32*Math.pow(zoneProg(t,ZONE.push,ZONE.jump),1.4);
  let z=1.32;for(const [at,v] of ZONE_JUMPS)if(t>=ZONE.jump+at)z=v*(1+.35*(t-ZONE.jump-at));
  return z;
}
const ZONE_SERIF="'Times New Roman','Source Han Serif SC','Noto Serif SC',SimSun,Georgia,serif";
const ZONE_MONO="'Industrial SIGNAL','Cascadia Code',Consolas,'Microsoft YaHei',monospace";
const ZONE_CLOCK="Bahnschrift,'DIN Condensed','Arial Narrow',Arial,sans-serif";
const ZONE_SCRAMBLE='ABCDEFGHJKLMNPRSTUVWXYZ0123456789';

function zoneHash(a,b=0){let h=Math.imul((a|0)^0x9E3779B9,0x85EBCA6B)^Math.imul((b|0)+0x632BE5AB,0xC2B2AE35);h^=h>>>15;h=Math.imul(h,0x2C1B3C6D);h^=h>>>12;h=Math.imul(h,0x297A2D39);h^=h>>>15;return (h>>>0)/4294967296;}
function zoneSeed(text){let h=2166136261;for(const ch of String(text))h=Math.imul(h^ch.codePointAt(0),16777619);return h>>>0;}
const zoneClamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const zoneProg=(t,a,b)=>zoneClamp((t-a)/(b-a));
const zoneOut=p=>1-Math.pow(1-p,3);
function zoneNoise(seed,x,y){
  const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,s=v=>v*v*(3-2*v),n=(i,j)=>zoneHash(seed+Math.imul(i,374761393),Math.imul(j,668265263));
  const a=n(xi,yi),b=n(xi+1,yi),c=n(xi,yi+1),d=n(xi+1,yi+1),u=s(xf),v=s(yf);
  return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;
}
function zoneMix(a,b,k){const x=rgb(a),y=rgb(b);return `rgb(${x.map((v,i)=>Math.round(v+(y[i]-v)*k)).join(',')})`;}

// Without a contract the zone is ultramarine with a yellow-green card; a contract lends its own colours.
function zoneColors(faction){
  const f=faction&&Object.hasOwn(FACTIONS,faction)?FACTIONS[faction]:null;
  if(!f)return {field:'#1B22D8',ink:'#D2EE3E',line:'#8BE35C',time:'#FF3B30',hot:['#FF6A2B','#43E06B'],white:'#E8ECFF'};
  const p=f.palette,field={cyac:'#1528DE',mida:'#4B2BB8',seki:'#6C5AD0',uesc:'#1B2A8C'}[faction]||p.accent;
  const score=c=>Math.min(contrast(c,'#000000'),contrast(c,field));
  // The company's own colour when it reads on both black and the field; otherwise whatever reads best.
  const inks=[p.accent,p.signal,p.text,'#FFFFFF'].filter(c=>c.toLowerCase()!==field.toLowerCase()),ink=inks.find(c=>score(c)>=3.5)??inks.sort((a,b)=>score(b)-score(a))[0];
  const hot=[p.accent,p.signal,ink].filter(c=>c.toLowerCase()!==field.toLowerCase());
  return {field,ink,line:ink,time:score('#FF3B30')>=2.5?'#FF3B30':ink,hot:[hot[0],hot[1]],white:'#F2F2F2'};
}

// Where the conversation sits, as fractions of the window; without a reading, the usual place right of the
// workspace list and under the HUD.
function zoneTalkRects(talk){
  const ok=Array.isArray(talk)?talk.filter(r=>Array.isArray(r)&&r.length===4&&r.every(v=>Number.isFinite(v))).map(([x,y,w,h])=>{const x0=zoneClamp(x),y0=zoneClamp(y);return [x0,y0,zoneClamp(x+w)-x0,zoneClamp(y+h)-y0];}).filter(([,,w,h])=>w>.02&&h>.02):[];
  return ok.length?ok:[[.155,.12,.845,.88]];
}
// The conversation's rectangles in pixels, on the grid of the two-tone screen.
function zoneTalk(S,W,H){
  const dpr=S.dpr||1,q=Math.max(6,Math.round(H/69*dpr))/dpr,key=`${W}x${H}@${dpr}|${S.talk.join(';')}`;if(S.cache.talk?.key===key)return S.cache.talk.rects;
  const snap=v=>Math.round(v/q)*q;
  const rects=S.talk.map(([x,y,w,h])=>{const x0=snap(x*W),y0=snap(y*H),x1=Math.min(W,snap((x+w)*W)),y1=Math.min(H,snap((y+h)*H));return {x:x0,y:y0,w:x1-x0,h:y1-y0};}).filter(r=>r.w>0&&r.h>0);
  S.cache.talk={key,rects};return rects;
}
function zoneIntroSet({name='HARNESS',ordinal=1,faction=null,now=new Date(),dpr=1,talk=null}={}){
  faction=faction&&Object.hasOwn(FACTIONS,faction)?faction:null;
  const label=String(name||'').trim()||'HARNESS',index=String(Math.max(1,Math.min(999,ordinal|0||1))).padStart(3,'0'),seed=zoneSeed(`${label}|${index}`);
  const f=faction&&FACTIONS[faction],h=now.getHours(),m=now.getMinutes();
  const coord=k=>(100+zoneHash(seed,k)*300).toFixed(6);
  return {name:label,index,seed,faction,dpr,colors:zoneColors(faction),
    clock:[h>=12?'PM':'AM',`${String(h).padStart(2,'0')}${String(m).padStart(2,'0')}`],
    lines:f?[`DSH | ${f.short.toUpperCase()} CONTRACT | WS ${index}`,`LIAISON ${f.handler} · AGENT OPERATIONS SITE`]:[`DSH | LOCAL HARNESS | WS ${index}`,'AUTHORIZED AGENT OPERATIONS SITE'],
    coords:[coord(1),coord(2)],
    emblem:f?{paths:[f.logo],view:(f.view||'0 0 128 128').split(' ').map(Number),rule:'nonzero'}:{paths:[...SYMBOL.matchAll(/ d="([^"]+)"/g)].map(x=>x[1]),view:[0,0,96,96],rule:'evenodd'},
    talk:zoneTalkRects(talk),cache:{}};
}

// The zone: a blocky island grown from the workspace's name, so every workspace has its own map.
function zoneMap(S,W,H){
  const key=`${W}x${H}`;if(S.cache.map?.key===key)return S.cache.map;
  const cols=46,cell=W/cols,rows=Math.ceil(H/cell)+1,on=new Uint8Array(cols*rows),order=new Float32Array(cols*rows);
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
    const nx=(i+.5-cols/2)/(cols*.5),ny=(j+.5-rows/2)/(rows*.5),r=Math.hypot(nx/.74,ny/.98);
    const v=.62*zoneNoise(S.seed,i/6,j/6)+.38*zoneNoise(S.seed^0x5bd1e995,i/2.6,j/2.6)+.42-r*.55+(r<.22?.3:0);
    on[j*cols+i]=v>.4?1:0;order[j*cols+i]=zoneHash(S.seed+(i>>2)*31,(j>>2)*17)*.7+zoneHash(i,j+S.seed)*.3;
  }
  // The push ends on land: the focus is the filled cell nearest the centre.
  let fx=cols/2,fy=rows/2,best=1e9;
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++)if(on[j*cols+i]){const d=Math.hypot(i+.5-cols/2,j+.5-rows*.47);if(d<best){best=d;fx=i+.5;fy=j+.5;}}
  return S.cache.map={key,cols,rows,cell,on,order,fx:fx*cell,fy:fy*cell};
}
function zoneMapCanvas(S,map){
  if(S.cache.mapCanvas?.key===map.key)return S.cache.mapCanvas.canvas;
  const px=12,c=document.createElement('canvas');c.width=map.cols*px;c.height=map.rows*px;const g=c.getContext('2d'),dark=zoneMix(S.colors.field,'#000000',.38);
  for(let j=0;j<map.rows;j++)for(let i=0;i<map.cols;i++){if(!map.on[j*map.cols+i])continue;g.fillStyle=S.colors.field;g.fillRect(i*px,j*px,px,px);g.fillStyle=dark;for(let y=1;y<px;y+=4)for(let x=1;x<px;x+=4)g.fillRect(i*px+x,j*px+y,2,2);}
  S.cache.mapCanvas={key:map.key,canvas:c};return c;
}

// The screen breaking up, the way the game does it: a snake. Three rows, the first filled left to right, the
// second back from the right, the third left to right again, a chunk at a time; chunks are whole squares of a
// sixth of the height. The image then crumbles from the bottom into the zone in two tones, and the same path
// carries an orange wipe with the app right behind it, leaving clumps of orange crosses.
function zoneBreak(S,W,H){
  const key=`${W}x${H}`;if(S.cache.brk?.key===key)return S.cache.brk;
  const seed=S.seed^0x27d4eb2f,unit=H/6,units=W/unit,path=[];
  for(let r=0;r<3;r++){
    const y=Math.round(r*H/3),h=Math.round((r+1)*H/3)-y;let a=0,n=0;
    while(units-a>1e-6){
      const pick=zoneHash(seed+r*31,n*7+1),size=pick<.35?1:pick<.65?2:pick<.9?3:5,left=units-a,len=n>=3||left<size+1?left:size;
      const x0=Math.round(a*unit),x1=a+len>=units-1e-6?W:Math.round((a+len)*unit);
      path.push({x:r%2?W-x1:x0,y,w:x1-x0,h,row:r});a+=len;n++;
    }
  }
  const N=path.length,step=ZONE_SNAKE/N;
  // Each chunk lands white-blue and settles a little before the next one lands, a strobe down the path.
  path.forEach((c,k)=>{const on=ZONE.breakAt+k*step;Object.assign(c,{k,on,white:on+step*(k===N-1?1.1:.75),orange:ZONE.orange+k/N*ZONE_WIPE,reveal:ZONE.reveal+k/N*ZONE_SWEEP});});
  const owner=(x,y)=>path.find(c=>x>=c.x&&x<c.x+c.w&&y>=c.y&&y<c.y+c.h)??path[N-1];
  // The crumble: small runs of the image, the bottom going first.
  const bits=[],bit=H/12,cols=Math.ceil(W/bit);
  for(let j=0;j<12;j++){
    const y=Math.round(j*bit),h=Math.round((j+1)*bit)-y;
    for(let i=0;i<cols;){const run=1+Math.floor(zoneHash(seed+j*53,i)*4),x=Math.round(i*bit),x1=Math.min(W,Math.round((i+run)*bit));
      bits.push({x,y,w:x1-x,h,k:owner(x,y).k,clear:ZONE.dissolve+(1-(y+h/2)/H)*.13+zoneHash(seed+i,j*11)*.06});i+=run;}
  }
  // What the wipe leaves behind: clumps of orange crosses, some on black, nearly all gone at once.
  const marks=[];
  for(let j=0;j<12;j++)for(let i=0;i<cols;i++){
    if(zoneNoise(seed^0x51ed,i/2.2,j/2.2)*.75+zoneHash(seed+i*131,j*17+5)*.25<.56)continue;
    const x=Math.round(i*bit),y=Math.round(j*bit),w=Math.min(W,Math.round((i+1)*bit))-x,h=Math.round((j+1)*bit)-y,from=Math.max(owner(x,y+h/2).reveal,owner(x+w-1,y+h/2).reveal),q=zoneHash(seed+j*7,i*29);
    marks.push({x,y,w,h,kind:zoneHash(seed+i,j*3+1)<.22?'black':'cross',from,until:q<.2?Math.min(ZONE.clear,from+.3+q*3):ZONE.clear-.06+zoneHash(seed+i*3,j)*.12});
  }
  return S.cache.brk={key,path,bits,marks};
}
// The zone's dot-matrix image, drawn once per size: round LED dots in the zone's colour, irregular panels of
// crosses on deep navy, a few near-black panels with sparse dots, soft dark blotches. The flash is the same
// image in white-blue.
function zoneMosaic(S,W,H){
  const dpr=S.dpr||1,key=`${W}x${H}@${dpr}`;if(S.cache.mosaic?.key===key)return S.cache.mosaic;
  const p=Math.max(5,H/80),cols=Math.ceil(W/p),rows=Math.ceil(H/p),kind=new Uint8Array(cols*rows),seed=S.seed^0x6a09e667,{field}=S.colors;
  for(let n=0;n<Math.round(cols*rows/200);n++){
    const w=4+Math.floor(zoneHash(seed+n,1)*11),h=3+Math.floor(zoneHash(seed+n,2)*9),x0=Math.floor(zoneHash(seed+n,3)*cols)-2,y0=Math.floor(zoneHash(seed+n,4)*rows)-2,k=zoneHash(seed+n,5)<.74?1:2;
    for(let j=Math.max(0,y0);j<Math.min(rows,y0+h);j++)for(let i=Math.max(0,x0);i<Math.min(cols,x0+w);i++)kind[j*cols+i]=k;
  }
  const shade=new Float32Array(cols*rows);
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++)shade[j*cols+i]=Math.min(3,Math.floor(Math.max(0,zoneNoise(seed,i/7,j/7)*.75+zoneHash(i+seed,j)*.25-.3)*7));
  const draw=pal=>{
    const c=document.createElement('canvas');c.width=Math.round(W*dpr);c.height=Math.round(H*dpr);const g=c.getContext('2d');g.scale(dpr,dpr);
    g.fillStyle=pal.base;g.fillRect(0,0,W,H);
    const dots=pal.dots.map(()=>new Path2D()),xs=new Path2D(),sparse=new Path2D(),r=p*.4,a=p*.23;
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
      const x=i*p,y=j*p,cx=x+p/2,cy=y+p/2,k=kind[j*cols+i];
      if(k){g.fillStyle=k===1?pal.navy:pal.void;g.fillRect(x,y,p+.5,p+.5);
        if(k===1){xs.moveTo(cx-a,cy-a);xs.lineTo(cx+a,cy+a);xs.moveTo(cx+a,cy-a);xs.lineTo(cx-a,cy+a);}
        else if(i%3===1&&j%3===1){sparse.moveTo(cx+p*.15,cy);sparse.arc(cx,cy,p*.15,0,Math.PI*2);}
        continue;}
      const d=dots[shade[j*cols+i]];d.moveTo(cx+r,cy);d.arc(cx,cy,r,0,Math.PI*2);
    }
    dots.forEach((d,k)=>{g.fillStyle=pal.dots[k];g.fill(d);});
    g.strokeStyle=pal.cross;g.lineWidth=Math.max(1,p*.13);g.stroke(xs);g.fillStyle=pal.cross;g.fill(sparse);
    for(let n=0;n<9;n++){const x=zoneHash(seed+n,11)*W,y=zoneHash(seed+n,12)*H,rad=p*(4+zoneHash(seed+n,13)*8),grad=g.createRadialGradient(x,y,0,x,y,rad);
      grad.addColorStop(0,pal.blot);grad.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=grad;g.fillRect(x-rad,y-rad,rad*2,rad*2);}
    return c;
  };
  const dark=draw({base:zoneMix(field,'#000000',.32),navy:zoneMix(field,'#000000',.68),void:zoneMix(field,'#000000',.9),cross:zoneMix(field,'#000000',.04),blot:'rgba(0,0,20,.32)',
    dots:[0,.14,.28,.44].map(k=>zoneMix(field,'#000000',k))});
  const flash=draw({base:zoneMix(field,'#FFFFFF',.42),navy:zoneMix(field,'#FFFFFF',.16),void:zoneMix(field,'#000000',.35),cross:zoneMix(field,'#FFFFFF',.7),blot:'rgba(40,30,160,.28)',
    dots:[.9,.8,.68,.55].map(k=>zoneMix(field,'#FFFFFF',k))});
  return S.cache.mosaic={key,dark,flash};
}
// The two-tone screen and the leftovers, as repeating tiles: a green cross, a grey hollow square, an orange cross.
function zonePattern(g,S,kind,H){
  const dpr=S.dpr||1,key=`${kind}@${dpr}@${H}`;S.cache.patterns??={};if(S.cache.patterns[key])return S.cache.patterns[key];
  const q=Math.max(6,Math.round(H/(kind==='cross'?49:69)*dpr)),c=document.createElement('canvas');c.width=c.height=q;const x=c.getContext('2d'),m=q/2;
  if(kind==='sky'){x.fillStyle=zoneMix('#000000',ZONE_SKY,.1);x.fillRect(0,0,q,q);x.fillStyle=zoneMix('#000000',ZONE_SKY,.8);const a=Math.round(q*.3),w=Math.max(1,Math.round(q*.13));x.fillRect(m-a,m-w/2,a*2,w);x.fillRect(m-w/2,m-a,w,a*2);}
  if(kind==='ground'){x.fillStyle='#08090B';x.fillRect(0,0,q,q);const s=Math.round(q*.56),w=Math.max(1,Math.round(q*.1));x.strokeStyle='#767983';x.lineWidth=w;x.strokeRect(m-s/2+w/2,m-s/2+w/2,s-w,s-w);}
  if(kind==='cross'){const a=Math.round(q*.33),w=Math.max(1.5,q*.19);x.fillStyle=ZONE_EMBER;x.globalAlpha=.28;x.fillRect(m-a-1,m-w/2-1,a*2+2,w+2);x.fillRect(m-w/2-1,m-a-1,w+2,a*2+2);x.globalAlpha=1;x.fillRect(m-a,m-w/2,a*2,w);x.fillRect(m-w/2,m-a,w,a*2);}
  const pattern=g.createPattern(c,'repeat');pattern.setTransform?.(new DOMMatrix().scale(1/dpr));
  return S.cache.patterns[key]=pattern;
}

function zoneText(g,str,x,y,{font,size,color,align='center',spacing=0,weight=''}){
  g.font=`${weight} ${size}px ${font}`.trim();g.fillStyle=color;g.textAlign=align;g.textBaseline='alphabetic';
  if('letterSpacing' in g)g.letterSpacing=`${spacing}px`;g.fillText(str,x,y);if('letterSpacing' in g)g.letterSpacing='0px';
}
function zoneEmblem(g,S,cx,cy,size,color,reveal){
  const [vx,vy,vw,vh]=S.emblem.view,k=size/Math.max(vw,vh),rows=8,shown=Math.floor(reveal*rows+1e-6);
  if(shown<=0)return;
  g.save();g.beginPath();
  for(let r=0;r<Math.min(rows,shown);r++)g.rect(cx-size,cy-vh*k/2+r*vh*k/rows,size*2,vh*k/rows+.5);
  g.clip();g.translate(cx-vw*k/2,cy-vh*k/2);g.scale(k,k);g.translate(-vx,-vy);g.fillStyle=color;
  for(const d of S.emblem.paths)g.fill(new Path2D(d),S.emblem.rule);
  g.restore();
}
// The card: emblem, the workspace's name decoding in, two lines typed, coordinates.
function zoneCard(g,S,W,H,t,color){
  const u=Math.min(W/1280,H/720),cx=W/2;
  const jitter=t<ZONE.title+.4&&Math.floor(t*30)%5===0?Math.round((zoneHash(Math.floor(t*30),S.seed)-.5)*14*u):0;
  zoneEmblem(g,S,cx+jitter,H*.392,58*u,color,zoneOut(zoneProg(t,ZONE.title,ZONE.title+.35)));
  if(t<ZONE.title+.12)return;
  const chars=[...S.name.toUpperCase()],tick=Math.floor(t/.045);
  const title=chars.map((ch,i)=>t>=ZONE.title+.25+i*.045||ch===' '?ch:ZONE_SCRAMBLE[Math.floor(zoneHash(tick,i+S.seed)*ZONE_SCRAMBLE.length)]).join('');
  zoneText(g,title,cx,H*.505,{font:ZONE_SERIF,size:Math.round(Math.min(56*u,W*.8/Math.max(6,chars.length)*1.25)),color,spacing:1.5*u});
  const typed=Math.max(0,Math.floor((t-ZONE.title-.3)*95));
  const mono=Math.max(9,Math.round(13.5*u));
  zoneText(g,S.lines[0].slice(0,typed),cx,H*.548,{font:ZONE_MONO,size:mono,color,spacing:1.2*u});
  zoneText(g,S.lines[1].slice(0,Math.max(0,typed-S.lines[0].length)),cx,H*.573,{font:ZONE_MONO,size:mono,color,spacing:1.2*u});
  if(t>ZONE.title+.9){const tiny=Math.max(7,Math.round(7.5*u));zoneText(g,S.coords[0],cx,H*.6,{font:ZONE_MONO,size:tiny,color,spacing:.5*u});zoneText(g,S.coords[1],cx,H*.6+tiny*1.3,{font:ZONE_MONO,size:tiny,color,spacing:.5*u});}
}
// What sits on the map: nested frames, markers, dot stickers, a striped flag, the local time.
function zoneMarks(g,S,W,H,t,z,map){
  const cut=t>=ZONE.jump+ZONE_JUMPS[1][0];
  const u=Math.min(W/1280,H/720),{line,ink,time,white}=S.colors,lw=Math.max(1,1.6*u)/z,fx=map.fx,fy=map.fy;
  g.lineWidth=lw;g.strokeStyle=line;
  [[.82,.67],[.6,.49],[.48,.38],[.39,.31],[.34,.28]].forEach(([w,h],k)=>{
    const p=zoneOut(zoneProg(t,ZONE.push+k*.07,ZONE.push+.35+k*.07));if(!p||cut)return;
    const x0=fx-W*w/2,y0=fy-H*h/2,x1=fx+W*w/2,y1=fy+H*h/2,mx=fx,my=fy;
    g.beginPath();
    g.moveTo(mx-(mx-x0)*p,y0);g.lineTo(mx+(x1-mx)*p,y0);g.moveTo(mx-(mx-x0)*p,y1);g.lineTo(mx+(x1-mx)*p,y1);
    g.moveTo(x0,my-(my-y0)*p);g.lineTo(x0,my+(y1-my)*p);g.moveTo(x1,my-(my-y0)*p);g.lineTo(x1,my+(y1-my)*p);g.stroke();
  });
  const at=(dx,dy)=>[fx+dx*W,fy+dy*H],show=(k)=>t>=ZONE.marks+k*.11&&!(t<ZONE.marks+k*.11+.12&&Math.floor(t*40)%2);
  const s=15*u/Math.sqrt(z);
  // Markers: a crossed square, two pennants, a sideways label.
  [[-.335,-.19,'S-01 LIVE'],[.445,.005,'S-02 IDLE'],[-.375,.305,'S-03 SYNC'],[.12,-.315,'S-04 HOLD']].forEach(([dx,dy,label],k)=>{
    if(!show(k))return;const [x,y]=at(dx,dy);
    g.fillStyle=ink;g.fillRect(x-s/2,y-s/2,s,s);g.strokeStyle='#000000';g.lineWidth=Math.max(1,1.5*u)/Math.sqrt(z);g.beginPath();g.moveTo(x-s*.3,y-s*.3);g.lineTo(x+s*.3,y+s*.3);g.moveTo(x+s*.3,y-s*.3);g.lineTo(x-s*.3,y+s*.3);g.stroke();
    for(const o of [.95,1.6]){g.beginPath();g.moveTo(x+s*.5,y+s*o-s*.32);g.lineTo(x-s*.25,y+s*o);g.lineTo(x+s*.5,y+s*o+s*.32);g.fill();}
    g.save();g.translate(x+s*.95,y-s*.5);g.rotate(Math.PI/2);zoneText(g,label,0,0,{font:ZONE_MONO,size:Math.max(5,6.5*u/Math.sqrt(z)),color:ink,align:'left',spacing:.6*u});g.restore();
  });
  const dots=(dx,dy,cols,rows,k)=>{if(!show(k))return;const [x,y]=at(dx,dy),d=3.2*u,gp=9*u;g.fillStyle=white;for(let j=0;j<rows;j++)for(let i=0;i<cols;i++)g.fillRect(x+i*gp,y+j*gp,d,d);};
  dots(-.075,-.235,4,3,4);dots(.115,.075,4,4,5);
  const reticle=(dx,dy,k)=>{if(!show(k))return;const [x,y]=at(dx,dy),r=6*u/Math.sqrt(z);g.fillStyle=white;g.fillRect(x-r,y-r,r*2,r*2);g.fillStyle='#000000';g.fillRect(x-r*.55,y-r*.55,r*1.1,r*1.1);g.fillStyle=white;g.fillRect(x-r*.22,y-r*.22,r*.44,r*.44);};
  reticle(-.395,-.075,6);reticle(.115,-.03,7);reticle(-.215,.29,8);reticle(.2,.33,9);
  if(show(3)){const [x,y]=at(.155,-.29),bw=34*u,bh=3.4*u;g.fillStyle=white;for(let i=0;i<5;i++)g.fillRect(x+(i%2?5*u:0),y+i*bh*1.75,bw-(i%2?5*u:0),bh);}
  if(show(10)){g.fillStyle=time;for(let i=0;i<6;i++){const [x,y]=at(.17+i*.009,.14-i*.016);g.fillRect(x,y,4*u,3*u);}for(const [dx,dy] of [[-.43,-.12],[.3,-.07],[-.2,.24]]){const [x,y]=at(dx,dy);g.fillRect(x,y,6*u,2.5*u);}}
  if(show(11)){const [x,y]=at(-.085,.27),bw=13*u,bh=40*u;g.strokeStyle=white;g.lineWidth=lw;g.strokeRect(x,y,bw,bh);g.save();g.translate(x+bw*.72,y+bh*.08);g.rotate(Math.PI/2);zoneText(g,`x${S.index}`,0,0,{font:ZONE_MONO,size:8*u,color:white,align:'left'});g.restore();}
  if(t>=ZONE.marks+.3&&!cut){const [x,y]=at(-.215,-.255),size=54*u;zoneText(g,S.clock[0],x,y,{font:ZONE_CLOCK,size,color:time,align:'center',weight:'600'});zoneText(g,S.clock[1],x,y+size*.86,{font:ZONE_CLOCK,size,color:time,align:'center',weight:'600'});}
}

// The skin's own mark precedes the workspace, even when a contract replaces its emblem.
function zoneLogo(g,W,H,t,S){
  const age=t-ZONE.logo,tail=Math.floor((t-(ZONE.title-.66))*30);
  if(age<0||tail>=17)return;
  if(!S.cache.logo){
    const symbol=[...SYMBOL.matchAll(/ d="([^"]+)"/g)].map(m=>m[1]);
    const letters=[...MASTHEAD.matchAll(/data-letter="." d="([^"]+)"/g)].map(m=>m[1]);
    S.cache.logo={whale:new Path2D(symbol.join(' ')),outline:new Path2D(symbol[0]),
      type:new Path2D(letters.join(' ')),letters:letters.map(d=>new Path2D(d))};
  }
  const logo=S.cache.logo,scale=Math.min(W*.41/1030,H*.23/162);
  // One 30 Hz exposure per mask, from left to right in the wordmark. A few glyphs light up again.
  const mask=[0xdb,0x76,0xdb,0x5b,0x24,0xdb,0x5b,0x24,0xdb,0x1b,0x5b,0x1b,0x12,4,0,0,0][tail];
  g.save();g.translate(W/2,H/2);g.scale(scale,scale);g.translate(-515,-76);
  g.globalAlpha=.94-.54*zoneProg(t,1.43,ZONE.title-.66)-.36*zoneProg(t,ZONE.title-.66,ZONE.title-.08);
  const stamp=(color='#E0FA03')=>{
    g.fillStyle=color;
    g.save();g.scale(1.65,1.65);
    if(tail<0)g.fill(logo.whale,'evenodd');
    else{
      if(tail===15)g.globalAlpha*=.15;
      g.strokeStyle=color;g.lineWidth=3;g.stroke(logo.outline);g.fillRect(74,5,18,11);
    }
    g.restore();
    if(mask===0)return;
    g.save();g.translate(202,4);
    if(tail<0)g.fill(logo.type,'evenodd');
    else logo.letters.forEach((letter,i)=>{if(mask&(128>>i))g.fill(letter,'evenodd');});
    g.fillStyle='#000';g.fillRect(0,37,828,5);g.fillRect(0,75,828,3);
    for(let i=0;i<7;i++)if(tail<0||(tail<9&&(mask&(128>>i))))zoneText(g,'HARNESS'[i],14+i*133,141,{font:ZONE_MONO,size:38,weight:700,color});
    g.restore();
  };
  if(age<.30){
    // A wrapped scan, a tear, then a final duplicate of the lower edge.
    const strip=(y,h,dy)=>{
      g.save();g.translate(0,dy);g.beginPath();g.rect(0,y,1030,h);g.clip();stamp();g.restore();
    };
    if(age<.05){strip(56,36,-12);strip(0,32,80);}
    else if(age<.13){strip(65,92,-87);strip(0,65,83);}
    else if(age<.23){strip(0,66,-16);strip(74,86,16);}
    else{stamp();strip(60,32,104);}
    g.globalAlpha=.48;
    for(const x of [8,1018])for(const y of [-52,238]){
      g.fillStyle='#D4FA03';g.fillRect(x-12,y,24,2);g.fillRect(x,y-10,2,22);
    }
    for(let i=0;i<44;i++){
      g.fillStyle=i%8?'#D4FA03':'#315AFF';
      g.fillRect(360+i*8,i%8?204:-23,1+zoneHash(i)*5,i%8?12:3);
    }
    zoneText(g,'DSH / 03     0'+Math.floor(age*60),890,-24,{font:ZONE_MONO,size:18,color:'#D4FA03'});
  }else{
    stamp();
    [[0,0,165,160],[202,0,828,96],[202,98,828,58]].forEach(([x,y,w,h],i)=>{
      const dt=t-(ZONE.signature+ZONE_BEATS[i]);if(dt<0||dt>=.16)return;
      g.save();g.globalAlpha=.37*(1-dt/.16);g.beginPath();g.rect(x,y,w,h);g.clip();stamp('#FCFFBC');g.restore();
    });
  }
  g.restore();
}
function zoneIntroPaint(g,W,H,t,S){
  const dpr=S.dpr||1;g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);g.imageSmoothingEnabled=false;
  if(t>=ZONE.end)return;
  const {field,ink}=S.colors;
  if(t<ZONE.breakAt){
    if(t<ZONE.solid){
      g.fillStyle='#000000';g.fillRect(0,0,W,H);
      if(t<ZONE.title){zoneLogo(g,W,H,t,S);return;}
      if(t>=ZONE.map){
        const map=zoneMap(S,W,H),src=zoneMapCanvas(S,map),px=src.width/map.cols;
        const z=zoneZoom(t);
        g.save();g.translate(W/2,H/2);g.scale(z,z);g.translate(-map.fx,-map.fy);
        const grown=zoneProg(t,ZONE.map,ZONE.map+1);
        if(grown>=1)g.drawImage(src,0,0,map.cols*map.cell,map.rows*map.cell);
        else for(let j=0;j<map.rows;j++)for(let i=0;i<map.cols;i++){const k=j*map.cols+i;if(map.on[k]&&map.order[k]<grown)g.drawImage(src,i*px,j*px,px,px,i*map.cell,j*map.cell,map.cell+.5,map.cell+.5);}
        if(t>=ZONE.push)zoneMarks(g,S,W,H,t,z,map);
        g.restore();
      }
      zoneCard(g,S,W,H,t,ink);
    }else{
      g.fillStyle=field;g.fillRect(0,0,W,H);
      // The image is drawn once while the screen holds still; the card fades out before the snake.
      if(t>=ZONE.solid+.2)zoneMosaic(S,W,H);
      if(t<ZONE.hide){g.globalAlpha=1-zoneProg(t,ZONE.hide-.25,ZONE.hide);zoneCard(g,S,W,H,99,ink);g.globalAlpha=1;}
    }
    return;
  }
  const B=zoneBreak(S,W,H),M=zoneMosaic(S,W,H),d=S.dpr||1;
  const piece=(src,x,y,w,h)=>{const sw=Math.min(w*d,src.width-x*d),sh=Math.min(h*d,src.height-y*d);if(sw>0&&sh>0)g.drawImage(src,x*d,y*d,sw,sh,x,y,sw/d,sh/d);};
  if(t<ZONE.dissolve){
    g.fillStyle=field;g.fillRect(0,0,W,H);
    for(const c of B.path)if(t>=c.on)piece(t<c.white?M.flash:M.dark,c.x,c.y,c.w,c.h);
    return;
  }
  const under=B.path.filter(c=>t<c.orange);
  if(under.length){
    g.save();g.beginPath();for(const c of under)g.rect(c.x,c.y,c.w,c.h);g.clip();
    g.fillStyle=zonePattern(g,S,'sky',H);g.fillRect(0,0,W,H);
    g.fillStyle=zonePattern(g,S,'ground',H);for(const r of zoneTalk(S,W,H))g.fillRect(r.x,r.y,r.w,r.h);
    g.restore();
  }
  for(const b of B.bits)if(t<b.clear)piece(M.dark,b.x,b.y,b.w,b.h);
  g.fillStyle=S.colors.hot[0];
  for(const c of B.path)if(t>=c.orange&&t<c.reveal)g.fillRect(c.x,c.y,c.w,c.h);
  const cross=zonePattern(g,S,'cross',H);
  for(const m of B.marks){
    if(t<m.from||t>=m.until)continue;
    if(m.kind==='black'){g.fillStyle='rgba(0,0,0,.82)';g.fillRect(m.x,m.y,m.w,m.h);}
    g.fillStyle=cross;g.fillRect(m.x,m.y,m.w,m.h);
  }
}

// Everything glows like a lit panel. Only the halo is added: a small blurred copy of the frame, less the frame
// itself, so flat colour keeps its colour and light spills only around dots, crosses and the edges of blocks.
function zoneGlow(g,S,strength){
  const src=g.canvas;if(!src?.width||typeof document==='undefined')return;
  const w=Math.max(1,Math.round(src.width/8)),h=Math.max(1,Math.round(src.height/8));
  let c=S.cache.glow,f=S.cache.halo;
  if(!c||c.width!==w||c.height!==h){c=document.createElement('canvas');c.width=w;c.height=h;S.cache.glow=c;}
  if(!f||f.width!==src.width||f.height!==src.height){f=document.createElement('canvas');f.width=src.width;f.height=src.height;S.cache.halo=f;}
  const x=c.getContext('2d');x.clearRect(0,0,w,h);x.imageSmoothingEnabled=true;x.filter='blur(1.6px)';x.drawImage(src,0,0,w,h);x.filter='none';
  const y=f.getContext('2d');y.globalCompositeOperation='source-over';y.clearRect(0,0,f.width,f.height);y.imageSmoothingEnabled=true;y.drawImage(c,0,0,f.width,f.height);
  y.globalCompositeOperation='difference';y.drawImage(src,0,0);y.globalCompositeOperation='source-over';
  g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='lighter';g.globalAlpha=strength;g.drawImage(f,0,0);g.restore();
}
function zoneIntroFrame(g,W,H,t,S){
  zoneIntroPaint(g,W,H,t,S);
  if(t>=ZONE.logo&&t<ZONE.end)zoneGlow(g,S,t<ZONE.title ? .58 : .85);
}
// What the intro shows behind the caption buttons in the top-right corner; null once the app is back there.
function zoneCaptionColor(t,S,W,H){
  if(t>=ZONE.end)return null;
  if(t<ZONE.jump+ZONE_JUMPS[1][0])return '#000000';
  const {field}=S.colors,corner=zoneBreak(S,W,H).path.filter(c=>c.row===0).reduce((a,c)=>c.x+c.w>a.x+a.w?c:a);
  if(t<corner.on)return field;
  if(t<ZONE.dissolve+.19)return zoneMix(field,'#000000',.25);
  if(t<corner.orange)return zoneMix('#000000',ZONE_SKY,.1);
  if(t<corner.reveal)return S.colors.hot[0];
  return null;
}
function zoneRead(){
  const index=document.querySelector('#workspace-index'),name=document.querySelector('#workspace-name')?.textContent?.trim(),ordinal=Number(index?.dataset.ordinal)||parseInt(index?.textContent?.replace(/\D+/g,'')||'',10)||0;
  const talk=[...document.querySelectorAll('.mP3x-q_centerCol')].map(e=>e.getBoundingClientRect()).filter(b=>b.width>40&&b.height>40).map(b=>[b.left/innerWidth,b.top/innerHeight,b.width/innerWidth,b.height/innerHeight]);
  return {name:name||'HARNESS',ordinal:ordinal||1,faction:document.documentElement.getAttribute('data-acid-faction')||null,talk};
}
// Plays once over the app. A click or a key skips ahead to the break; quiet motion plays only the colour and the break.
function playZoneIntro({getMotion=()=> 'full',read=zoneRead,sound=null}={}){
  const motion=getMotion();if(motion==='off'||document.hidden)return ()=>{};
  const c=document.createElement('canvas'),g=c.getContext?.('2d');if(!g)return ()=>{};
  c.className='acid-zone-intro';c.setAttribute('aria-hidden','true');document.body.append(c);
  let dpr=1,S=zoneIntroSet({...read(),dpr}),locked=false,placed=false,raf=0,disposed=false,caption=null;
  const titlebar=document.documentElement.hasAttribute('data-windows-titlebar');
  const setCaption=color=>{
    if(!titlebar||color===caption)return;caption=color;let style=document.head.querySelector('style[data-acid-zone-caption]');
    if(!color){style?.remove();return;}
    if(!style){style=document.createElement('style');style.dataset.acidZoneCaption='';document.head.append(style);}
    style.textContent=`${ZONE_CAPTION}{--dsw-specific-sidebar-fill:${color}!important;--dsw-alias-label-primary:${color}!important}`;
  };
  let base=motion==='quiet'?ZONE.hide-.55:0,speed=motion==='quiet'?1.5:1,start=null;
  const now=()=>start===null?base:base+(performance.now()-start)/1000*speed;
  // Schedule against the audio clock so map loading and dropped frames cannot interrupt the score.
  let bus;
  const score=()=>{
    bus?.fade();bus=sound?.bus?.();
    start=performance.now();
    if(!bus)return;
    for(const [at,name,variation,options] of zoneSoundCues(base,speed))
      sound.play(name,{at:(at-base)/speed,variation,bus,options,throttle:0});
  };
  const fit=()=>{dpr=Math.min(2,window.devicePixelRatio||1);c.width=Math.round(innerWidth*dpr);c.height=Math.round(innerHeight*dpr);S.dpr=dpr;S.cache.patterns={};};
  const skip=()=>{
    const t=now();
    if(t<ZONE.hide){base=ZONE.hide;speed=1.6;}
    else if(speed<2&&t<ZONE.end){base=t;speed=2.4;}
    else return;
    score();
  };
  const dispose=()=>{if(disposed)return;disposed=true;cancelAnimationFrame(raf);clearTimeout(guard);removeEventListener('resize',fit);removeEventListener('keydown',skip,true);c.remove();setCaption(null);};
  // Keep the wall clock for cues and skips. The full-screen canvas only needs 60 draws/s.
  let lastDraw=-Infinity;
  const frame=stamp=>{
    if(stamp-lastDraw<1000/60-.5){raf=requestAnimationFrame(frame);return;}
    lastDraw=stamp;
    if(start===null)score();
    const t=now();
    // The masthead may fill in a moment after the app starts: follow it until the map is drawn.
    if(!locked&&t>=ZONE.title){if(t>=ZONE.map)locked=true;else{const info=read(),next=zoneIntroSet({...info,dpr});if(next.seed!==S.seed||next.faction!==S.faction)S=next;}}
    // The app has settled by the time the card fades: take the conversation's place once more for the two tones.
    if(!placed&&t>=ZONE.hide-.3){placed=true;const talk=zoneTalkRects(read().talk);if(talk.join(';')!==S.talk.join(';'))S.talk=talk;}
    c.style.pointerEvents=t<ZONE.reveal?'auto':'none';
    setCaption(zoneCaptionColor(t,S,innerWidth,innerHeight));
    zoneIntroFrame(g,innerWidth,innerHeight,t,S);
    if(t>=ZONE.end)dispose();else raf=requestAnimationFrame(frame);
  };
  fit();addEventListener('resize',fit);addEventListener('keydown',skip,true);c.addEventListener('pointerdown',skip);
  const guard=setTimeout(dispose,(ZONE.end+4)*1000);
  // A cold desktop can stall for longer than the tear. Wait for a short run of smooth frames.
  setCaption(zoneCaptionColor(base,S,innerWidth,innerHeight));
  zoneIntroFrame(g,innerWidth,innerHeight,base,S);
  const deadline=performance.now()+1600;
  let previous=-Infinity,steady=0;
  const ready=stamp=>{
    steady=stamp-previous<40?steady+1:0;previous=stamp;
    if(start!==null||motion==='quiet'||steady>=4||stamp>=deadline)frame(stamp);
    else raf=requestAnimationFrame(ready);
  };
  raf=requestAnimationFrame(ready);
  return ()=>{bus?.fade();dispose();};
}
