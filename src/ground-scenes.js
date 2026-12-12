// More moving grounds (see ground.js for the layer itself). Each scene is {desk, talk}: desk fills
// the empty desk, talk keeps to the two margins so nothing moves under the words being read.
//   Traxus    — a low flight over a field of veins, past rigs, wells and pipelines drawn in its lines.
//   MIDA      — a hijacked photocopy: noise, half-tone slogans, notes piling up, a scrawled eye.
//   Arachne   — flat red contours breathing in mirror image, hooks let down one after another.
//   Sekiguchi — one thread stitches round the chat box, then embroiders a flower and the mark on it.
//   UESC      — the surveyed globe turning under its satellites while a file is typed and struck out.
const groundHash=(a,b)=>{let h=a*374761393+b*668265263|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296;};
const groundTile=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const q=c.getContext('2d');if(q)draw(q);return c;};
const groundMargins=(ctx,W,H)=>{const edge=Math.min(150,W*.13);ctx.beginPath();ctx.rect(0,0,edge,H);ctx.rect(W-edge,0,edge,H);ctx.clip();return edge;};

function createMineScene(ctx){
  const rnd=groundRandom(12),mark=new Path2D(FACTIONS.traxus.logo),O='#F4840C',BODY='#14171A';
  const clouds=groundTile(1200,300,q=>{
    for(let i=0;i<150;i++){
      const x=rnd()*1200,y=40+rnd()*220,r=30+rnd()*90,light=rnd()<.5;
      for(const dx of [-1200,0,1200]){const g=q.createRadialGradient(x+dx,y,0,x+dx,y,r);g.addColorStop(0,light?'rgba(150,158,163,.11)':'rgba(6,7,8,.17)');g.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=g;q.fillRect(x+dx-r,y-r,r*2,r*2);}
    }
  });
  // Sky, floor and drifting clouds never change, so they are plain layers under the canvas (faction
  // props) that the compositor slides by itself; the canvas only carries the moving lines.
  const sky=ctx.canvas.nextElementSibling?.querySelector?.('.g-sky');
  if(sky&&!sky.style.getPropertyValue('--cloud'))sky.style.setProperty('--cloud',`url(${clouds.toDataURL()})`);
  const TAGS=['Fe 61.2%','SEAM 07','DEPTH 340','Ti 0.9','YIELD +4','LOT 1138'];
  const DZ=.42,ROWS=30,STRANDS=62;
  // Strand i at world row k: where it wanders to.
  const px=(i,k)=>(i-STRANDS/2)*.27+(groundHash(i,k)-.5)*.42+Math.sin(k*.35+i)*.18;
  // One camera for everything: x across, Y up, z ahead. Ground, pipes and machines share its lines.
  const camera=(W,H,t,y0)=>{const f=W*.46,lift=(H-y0)*.62,cx=W*.52;return {W,H,y0,f,lift,cam:t*.62,at:(x,Y,z)=>[cx+x*f/z,y0+(lift-Y*f)/z]};};
  const fog=z=>groundClamp((17-z)/7)*groundClamp((z-.75)*3);
  const ink=(z,a=1)=>`rgba(${z<3?'196,203,206':z<7?'172,180,184':'150,158,162'},${(fog(z)*(z<3?.8:z<7?.74:.68)*a).toFixed(3)})`;
  function field(c,tags){
    const {W,H,y0,f,lift,cam}=c,first=Math.floor(cam/DZ)+1,at=(i,k)=>{const z=k*DZ-cam;return [W*.52+px(i,k)*f/z,y0+lift/z,z];};
    const tones=['rgba(120,127,131,.22)','rgba(138,146,150,.32)','rgba(160,168,172,.42)','rgba(190,197,200,.5)'],paths=tones.map(()=>new Path2D()),ore=new Path2D(),labels=[];
    for(let i=0;i<STRANDS;i++)for(let k=first;k<first+ROWS;k++){
      const a=at(i,k+1),b=at(i,k);
      if(a[2]<.3||b[2]<.12||(b[0]<-60&&a[0]<-60)||(b[0]>W+60&&a[0]>W+60)||a[1]>H+400)continue;
      const p=paths[b[2]<1.4?3:b[2]<2.8?2:b[2]<5.5?1:0],n=groundHash(i*7+3,k);
      p.moveTo(a[0],a[1]);p.lineTo(b[0],b[1]);
      if(n>.62&&i+1<STRANDS&&b[2]>.5){const d=at(i+1,k);p.moveTo(a[0],a[1]);p.lineTo(d[0],d[1]);}
      if(n<.2){const r=Math.min(4,2.4/a[2]);ore.rect(a[0]+r*3,a[1]-r,r,r);}
      if(tags&&n>.992&&a[2]>1.1&&a[2]<8)labels.push([a[0],a[1],a[2],k]);
    }
    paths.forEach((p,j)=>{ctx.strokeStyle=tones[j];ctx.lineWidth=[.7,1,1.5,2.4][j];ctx.stroke(p);});
    ctx.fillStyle='rgba(205,211,214,.5)';ctx.fill(ore);
    return labels;
  }
  function tag(x,y,z,text){
    const s=Math.min(1,2.6/z);ctx.globalAlpha=groundClamp((8-z)/2)*groundClamp((z-1.1)*3);
    ctx.fillStyle=O;ctx.fillRect(x-2*s,y-2*s,4*s,4*s);ctx.fillRect(x,y-30*s,1,30*s);ctx.fillRect(x,y-44*s,(text.length*6.2+10)*s,14*s);
    ctx.fillStyle='#0B0C0D';ctx.font=`700 ${10*s}px Consolas,monospace`;ctx.fillText(text,x+5*s,y-33.6*s);ctx.globalAlpha=1;
  }
  // A pipeline is two more lines running to the horizon, on trestles, with batches going down it.
  function pipeline(c,x,t,r=.06,Y=.17){
    const {at,cam,y0,H}=c,far=13,near=.4,tone=ctx.createLinearGradient(0,y0,0,H),path=f=>{ctx.beginPath();f();};
    tone.addColorStop(0,'rgba(150,158,162,0)');tone.addColorStop(.1,'rgba(160,168,172,.4)');tone.addColorStop(1,'rgba(205,212,215,.8)');
    const L0=at(x-r,Y,near),L1=at(x-r,Y,far),R0=at(x+r,Y,near),R1=at(x+r,Y,far);
    ctx.strokeStyle=tone;ctx.lineWidth=1.6;
    path(()=>{for(let k=Math.ceil((cam+near)/1.3);k*1.3-cam<far;k++){const z=k*1.3-cam;for(const d of [-1,1]){const a=at(x+d*r,Y-r,z),b=at(x+d*r*2.4,0,z);ctx.moveTo(...a);ctx.lineTo(...b);}}});ctx.stroke();
    path(()=>{ctx.moveTo(...L0);ctx.lineTo(...L1);ctx.lineTo(...R1);ctx.lineTo(...R0);const b0=at(x,Y-r*1.2,near),b1=at(x,Y-r*1.2,far);ctx.lineTo(...b0);ctx.lineTo(...b1);});ctx.fillStyle=BODY;path(()=>{ctx.moveTo(...L0);ctx.lineTo(...L1);ctx.lineTo(...R1);ctx.lineTo(...R0);});ctx.fill();
    path(()=>{for(const d of [-1,-.3,1]){ctx.moveTo(...at(x+d*r,Y+(d===-.3?r*.6:0),near));ctx.lineTo(...at(x+d*r,Y+(d===-.3?r*.6:0),far));}
      for(let k=Math.ceil((cam+near)/.65);k*.65-cam<far;k++){const z=k*.65-cam;ctx.moveTo(...at(x-r,Y,z));ctx.lineTo(...at(x,Y+r*.8,z));ctx.lineTo(...at(x+r,Y,z));}});ctx.stroke();
    ctx.strokeStyle=O;for(let k=0;k<6;k++){const z=((k*2.4-t*1.5-cam)%14.4+14.4)%14.4;if(z<near||z>far)continue;ctx.globalAlpha=fog(z);ctx.lineWidth=Math.min(4,3.4/z);path(()=>{ctx.moveTo(...at(x+r*.35,Y+r*.6,z));ctx.lineTo(...at(x+r*.35,Y+r*.6,z+.42));});ctx.stroke();}
    ctx.globalAlpha=1;
  }
  // Machines are wire drawings with their insides painted the colour of the dark, so near hides far.
  const hull=(c,pts,x,z,d,a=1,stroke)=>{
    const near=pts.map(p=>c.at(x+p[0],p[1],z)),far=pts.map(p=>c.at(x+p[0],p[1],z+d)),loop=q=>{ctx.beginPath();q.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();};
    ctx.fillStyle=BODY;ctx.globalAlpha=fog(z);loop(far);ctx.fill();loop(near);ctx.fill();ctx.globalAlpha=1;
    ctx.lineWidth=Math.max(.7,Math.min(1.7,5/z));ctx.strokeStyle=stroke??ink(z,a*.6);loop(far);ctx.stroke();ctx.beginPath();near.forEach((p,i)=>{ctx.moveTo(p[0],p[1]);ctx.lineTo(far[i][0],far[i][1]);});ctx.stroke();
    ctx.strokeStyle=stroke??ink(z,a);loop(near);ctx.stroke();
  };
  const wire=(c,list,x,z,stroke)=>{ctx.strokeStyle=stroke??ink(z);ctx.lineWidth=Math.max(.7,Math.min(1.7,5/z));ctx.beginPath();for(const [a,b,e,g,dz=0,dw=dz] of list){ctx.moveTo(...c.at(x+a,b,z+dz));ctx.lineTo(...c.at(x+e,g,z+dw));}ctx.stroke();};
  const hot=z=>`rgba(244,132,12,${fog(z).toFixed(3)})`;
  const lamp=(c,x,Y,z,on)=>{if(!on)return;const p=c.at(x,Y,z),s=Math.max(2,9/z);ctx.fillStyle=hot(z);ctx.fillRect(p[0]-s/2,p[1]-s/2,s,s);};
  function derrick(c,x,z,t){
    const T=2.5,b=Y=>.52-.4*Y/T,lines=[],n=7;
    for(let i=0;i<n;i++){
      const a=T*i/n,e=T*(i+1)/n,p=b(a),q=b(e);
      for(const [sx,sz] of [[-1,-1],[1,-1],[1,1],[-1,1]])lines.push([sx*p,a,sx*q,e,sz*p+.5,sz*q+.5]);
      for(const s of [-1,1]){lines.push([-p,a,q,e,s*p+.5,s*q+.5],[p,a,-q,e,s*p+.5,s*q+.5],[-q,e,q,e,s*q+.5,s*q+.5]);lines.push([s*p,a,s*q,e,-p+.5,q+.5],[s*q,e,s*q,e,-q+.5,q+.5]);}
    }
    hull(c,[[-.75,0],[.95,0],[.95,.22],[-.75,.22]],x,z,1);hull(c,[[.5,.22],[.95,.22],[.95,.6],[.5,.6]],x,z+.1,.7);
    wire(c,lines,x,z);hull(c,[[-.16,T],[.16,T],[.16,T+.16],[-.16,T+.16]],x,z+.36,.28);
    const Y=.55+1.45*(.5+.5*Math.sin(t*.55));wire(c,[[0,T,0,Y+.14,.5]],x,z);hull(c,[[-.08,Y],[.08,Y],[.08,Y+.14],[-.08,Y+.14]],x,z+.42,.16,1,hot(z));wire(c,[[0,Y,0,.1,.5]],x,z,hot(z));
    lamp(c,x,T+.24,z+.5,t%1.6<.8);return T;
  }
  function pump(c,x,z,t){
    const a=Math.sin(t*1.15)*.26,co=Math.cos(a),si=Math.sin(a),beam=(u,v)=>[u*co-v*si,1.3+u*si+v*co];
    hull(c,[[-1.15,0],[1.15,0],[1.15,.12],[-1.15,.12]],x,z,.5);
    wire(c,[0,.4].flatMap(d=>[[-.34,.12,0,1.3,d],[.34,.12,0,1.3,d],[-.22,.5,.22,.5,d],[-.13,.85,.13,.85,d]]),x,z);
    const crank=t*1.15+Math.PI/2,kx=.72+Math.cos(crank)*.22,ky=.42+Math.sin(crank)*.22,tail=beam(.78,0);
    hull(c,Array.from({length:14},(_,i)=>[.72+Math.cos(i*.449+crank)*(i<7?.34:.2),.42+Math.sin(i*.449+crank)*(i<7?.34:.2)]),x,z,.14);
    wire(c,[[kx,ky,tail[0],tail[1],.05]],x,z);
    hull(c,[beam(-.86,-.06),beam(.86,-.06),beam(.86,.07),beam(-.86,.1)],x,z+.1,.2);
    hull(c,[beam(-.86,.3),beam(-1.02,.22),beam(-1.1,0),beam(-1.06,-.24),beam(-.94,-.38),beam(-.84,-.1)],x,z+.1,.2,1,hot(z));
    const head=beam(-1.1,0);wire(c,[[-1.08,head[1],-1.08,.1,.2]],x,z,hot(z));lamp(c,x,1.42,z+.2,(t+.5)%2<1);return 1.6;
  }
  function digger(c,x,z,t){
    const U=1/88,m=(...p)=>p.map(([a,b])=>[a*U,-b*U]),sway=Math.sin(t*.28)*.05,co=Math.cos(sway),si=Math.sin(sway),arm=(a,b)=>[-18+a*co-b*si,-140+a*si+b*co];
    hull(c,m([52,-70],[188,-6],[180,0],[44,-58]),x,z+.3,.2);
    hull(c,m([30,-156],[166,-136],[166,-100],[132,-100],[132,-126],[30,-130]),x,z+.2,.4);
    hull(c,m([-122,0],[122,0],[122,-20],[-122,-20]),x,z,.9);hull(c,m([-104,-20],[104,-20],[104,-44],[-104,-44]),x,z+.1,.7);
    hull(c,m([-36,-44],[-20,-196],[28,-196],[46,-44]),x,z+.2,.4);
    wire(c,Array.from({length:5},(_,i)=>{const y=-44-i*30;return [[(-34+i*3)*U,-y*U,(26-i)*U,(28-y)*U,.2],[(40-i*3)*U,-y*U,(-28+i*2)*U,(28-y)*U,.2]];}).flat(),x,z);
    hull(c,m([-58,-64],[60,-64],[60,-122],[-58,-122]),x,z+.1,.5);wire(c,[[-58*U,122*U,60*U,122*U,.1]],x,z,hot(z));
    hull(c,m([-14,-196],[50,-196],[50,-222],[-14,-222]),x,z+.2,.3);
    wire(c,[[4*U,222*U,158*U,134*U,.3],[4*U,222*U,...(p=>[p[0]*U,-p[1]*U])(arm(-168,76)),.3],[0,222*U,0,262*U,.3]],x,z);
    hull(c,m(arm(0,-14),arm(-186,80),arm(-182,92),arm(4,10)),x,z+.2,.16);
    const hub=arm(-188,88),R=(r,a)=>[(hub[0]+Math.cos(a)*r)*U,-(hub[1]+Math.sin(a)*r)*U];
    hull(c,Array.from({length:18},(_,i)=>R(30,i*Math.PI/9)),x,z+.14,.2);
    wire(c,[...Array.from({length:6},(_,i)=>{const a=R(0,0),b=R(30,i*1.047-t*.7);return [a[0],a[1],b[0],b[1],.14];}),...Array.from({length:11},(_,i)=>{const w=i*.571-t*.7,a=R(30,w),b=R(44,w+.1);return [a[0],a[1],b[0],b[1],.14];})],x,z);
    wire(c,Array.from({length:11},(_,i)=>{const w=i*.571-t*.7,a=R(44,w+.1),b=R(42,w+.36);return [a[0],a[1],b[0],b[1],.14];}),x,z,hot(z));
    wire(c,Array.from({length:7},(_,i)=>{const u=(i/7+t*.12)%1,a=(54+u*126)*U,b=(74-u*64)*U;return [a,b,a+.07,b-.035,.3];}),x,z,hot(z));
    lamp(c,x,264*U,z+.3,t%1.6<.8);lamp(c,x+164*U,140*U,z+.2,(t+.7)%1.6<.8);return 262*U;
  }
  const KIND=[[digger,'EXCAVATOR 02'],[derrick,'RIG 07 · 340 M'],[pump,'WELL 11'],[derrick,'RIG 12 · 95 M'],[pump,'WELL 04']];
  function world(c,t,tags){
    const labels=field(c,tags),SPAN=6.4,list=[];
    for(let j=Math.floor((c.cam-5.6)/SPAN);;j++){
      const z=j*SPAN+5.6-c.cam;if(z>17)break;if(z<.95)continue;
      const [draw,name]=KIND[((j-2)%5+5)%5];list.push({z,x:draw===digger?4.7:2.2+groundHash(j,2)*.8,draw,name});
    }
    const far=list.filter(m=>m.z>=2.6).sort((a,b)=>b.z-a.z),near=list.filter(m=>m.z<2.6);
    const put=m=>{const top=m.draw(c,m.x,m.z,t);if(tags&&m.z>1.6&&m.z<11){const p=c.at(m.x+.2,top*.82,m.z);tag(p[0],p[1],Math.max(2.2,m.z*.5),m.name);}};
    far.forEach(put);pipeline(c,-.62,t,.04,.1);pipeline(c,.44,t,.05,.12);near.forEach(put);
    for(const [x,y,z,k] of labels)tag(x,y,z,TAGS[k%TAGS.length]);
  }
  return {
    desk(W,H,t){
      const y0=Math.round(H*.4);ctx.lineJoin='round';ctx.lineCap='butt';
      ctx.clearRect(0,0,W,H);
      world(camera(W,H,t,y0),t,true);
      // the mark is ruled across the sky now and then, in lines like everything else: bar, legs, shut
      const c=(t+8)%24;
      if(c<3.4){
        const s=Math.min(2.5,W/470),open=groundOut(c/.5),legs=groundOut((c-.35)/.5),shut=groundEase((c-2.9)/.5);
        ctx.save();ctx.translate(W*.74,H*.16);ctx.scale(s,s*(1-shut));
        ctx.save();ctx.beginPath();ctx.rect(-70*open,-21,140*open,12.5+32*legs);ctx.clip();ctx.translate(-64,-64);
        ctx.strokeStyle=O;ctx.lineWidth=.9;ctx.stroke(mark);ctx.clip(mark);ctx.fillStyle=O;for(let y=42;y<87;y+=2)ctx.fillRect(0,y+(t*3)%2,128,1.25);ctx.restore();
        ctx.fillStyle='#DCDFE0';for(let i=0;i<5;i++)for(const d of [-1,1])if(legs>i/5)ctx.fillRect(d*76-1,-20+i*10,2,2);
        ctx.restore();
      }
    },
    talk(W,H,t){
      ctx.clearRect(0,0,W,H);ctx.save();const edge=groundMargins(ctx,W,H);world(camera(W,H,t*.6,Math.round(H*.6)),t*.6,false);
      ctx.globalCompositeOperation='destination-out';for(const d of [0,1]){const x0=d?W-edge:edge,x1=d?W-edge*.35:edge*.35,g=ctx.createLinearGradient(x0,0,x1,0);g.addColorStop(0,'#000');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(d?W-edge:0,0,edge,H);}
      ctx.restore();
    }
  };
}

function createPirateScene(ctx){
  const rnd=groundRandom(66),mark=new Path2D(FACTIONS.mida.logo),Y='#D8DC5A',P='#7B68C8',K='#0D0A18';
  const grain=[0,1,2].map(()=>ctx.createPattern(groundTile(240,240,q=>{for(let i=0;i<5200;i++){q.fillStyle=`rgba(${rnd()<.7?'146,126,214':'8,6,16'},${(.1+rnd()*.5).toFixed(2)})`;q.fillRect((rnd()*120|0)*2,(rnd()*120|0)*2,2,2);}}),'repeat'));
  const COLS=124,ROWS=32,cache=new Map();
  const dots=word=>{
    if(!cache.has(word)){
      const list=[];groundTile(COLS,ROWS,q=>{q.font=`900 ${word.length>5?28:32}px Impact,"Microsoft YaHei UI","Microsoft YaHei",sans-serif`;q.textAlign='center';q.textBaseline='middle';q.fillText(word,COLS/2,ROWS/2+1,COLS-4);const d=q.getImageData(0,0,COLS,ROWS).data;for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++)if(d[(y*COLS+x)*4+3]>110)list.push([x,y]);});
      cache.set(word,list);
    }
    return cache.get(word);
  };
  const WORDS=['NOPE','不服从','UNPLUG','换台'];
  const notes=Array.from({length:15},(_,i)=>({x:(i*.37+rnd()*.3)%1,y:rnd(),w:90+rnd()*90,h:34+rnd()*40,lines:Array.from({length:4},()=>.35+rnd()*.6),alt:rnd()<.22}));
  const shards=Array.from({length:70},()=>({a:rnd()*6.28,d:.1+rnd()*.9,l:8+rnd()*26,w:3+rnd()*7,spin:rnd()*6,c:rnd()<.25?'#B7A4E8':P}));
  const lashes=Array.from({length:19},(_,i)=>({u:(i+.5)/19,l:.5+rnd()*.7,j:rnd()}));
  function slogan(x,y,w,word,c,tq,flip){
    const g=w/COLS,h=ROWS*g,into=groundClamp(c/.35),out=groundClamp((c-3.6)/.4),n=groundRandom(Math.floor(tq*12)+7),path=new Path2D();
    ctx.save();ctx.translate(x-w/2,y-h/2);
    if(flip){ctx.fillStyle=Y;ctx.globalAlpha=.92;for(let i=0;i<ROWS;i+=2){const k=n()*.06;ctx.fillRect(-g*6-k*w,i*g,(w+g*12)*into*(1-out)+k*w,g*2+.5);}}
    for(const [a,b] of dots(word)){
      const r=n();if(a/COLS>into*1.1-r*.1||r<out)continue;
      const slip=c<.5||out>0?(groundHash(b,Math.floor(tq*12))-.5)*14:0,q=g*(.78+.14*Math.sin(a*.5+b*.8+tq*3));path.rect((a+slip)*g+(g-q)/2,b*g+(g-q)/2,q,q);
    }
    ctx.globalAlpha=1;ctx.fillStyle=flip?K:Y;ctx.fill(path);ctx.restore();
  }
  function pile(x,y,w,h,c,tq){
    const shown=c<9?Math.floor(c/.24):99;
    notes.forEach((m,i)=>{
      if(i>=shown)return;const gone=c>9?(c-9)*(2+m.y*3):0,X=x+m.x*(w-m.w),Y0=y+m.y*(h-m.h)+gone*gone*160;if(Y0>y+h+80)return;
      const fresh=i===shown-1&&c<4;ctx.fillStyle='rgba(13,10,24,.6)';ctx.fillRect(X+4,Y0+4,m.w,m.h);ctx.fillStyle=m.alt?P:Y;ctx.fillRect(X,Y0,m.w,m.h);ctx.fillStyle=fresh?'#EFEAF6':K;ctx.fillRect(X,Y0,m.w,9);
      ctx.fillStyle=m.alt?'#EFEAF6':Y;ctx.fillRect(X+m.w-8,Y0+2,5,5);ctx.fillStyle=K;m.lines.forEach((l,j)=>{const ly=Y0+15+j*8;if(ly<Y0+m.h-4)ctx.fillRect(X+6,ly,(m.w-12)*l,3);});
    });
  }
  function eye(x,y,s,c,tq){
    const n=groundRandom(Math.floor(tq*6)+31),j=()=>(n()-.5)*7,p=groundClamp(c/1.6);
    ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.strokeStyle=Y;ctx.lineWidth=3;ctx.lineCap='round';ctx.lineJoin='round';
    for(let pass=0;pass<2;pass++)for(const d of [-1,1]){ctx.beginPath();for(let i=0;i<=14*p;i++){const u=i/14*2-1;ctx.lineTo(u*110+j(),d*-46*Math.cos(u*1.5)+j());}ctx.stroke();}
    ctx.beginPath();for(const l of lashes){if(l.u>p)continue;const u=l.u*2-1,yy=-46*Math.cos(u*1.5);ctx.moveTo(u*110+j(),yy+j());ctx.lineTo(u*(150+l.j*40)+j(),yy-26-40*l.l+j());}ctx.stroke();
    if(p>=1){const look=Math.sin(tq*.9)*26;ctx.lineWidth=2.4;ctx.beginPath();for(let i=0;i<46;i++){const a=i*.72,r=26-i*.36;ctx.lineTo(look+Math.cos(a)*r+j()*.5,Math.sin(a)*r+j()*.5);}ctx.stroke();ctx.fillStyle='#EFEAF6';ctx.fillRect(look-4,-4,8,8);}
    ctx.restore();
  }
  const noise=(W,H,t,a)=>{ctx.save();ctx.globalAlpha=a;ctx.translate(-(Math.floor(t*9)*83%240),-(Math.floor(t*9)*47%240));ctx.fillStyle=grain[Math.floor(t*9)%3];ctx.fillRect(0,0,W+240,H+240);ctx.restore();};
  return {
    desk(W,H,t){
      ctx.clearRect(0,0,W,H);const tq=Math.floor(t*12)/12,sx=W*.78,sy=H*.21,sw=Math.min(W*.34,420),c=tq%18;
      noise(W,H,t,.26+.08*Math.sin(Math.floor(t*4)*2.1));
      if(c<4)slogan(sx,sy,sw,WORDS[Math.floor(tq/18)*2%4],c,tq,false);
      else if(c<8.4||c>=16.4){
        // the mark as a smear on the copier glass; at the end it bursts and pulls itself together
        const burst=c>=16.4?Math.sin((c-16.4)/1.6*Math.PI):0,a=(.3+.22*(groundHash(5,Math.floor(tq*8))))*(1-burst);
        ctx.save();ctx.translate(sx,sy);ctx.globalAlpha=a;ctx.fillStyle='#B7A4E8';ctx.scale(2.2,2.2);ctx.translate(-64,-64);ctx.fill(mark);ctx.restore();
        if(c>=16.4)for(const s of shards){const r=burst*s.d*sw*.62;ctx.save();ctx.globalAlpha=.9*Math.min(1,burst*2);ctx.translate(sx+Math.cos(s.a)*r,sy+Math.sin(s.a)*r*.55);ctx.rotate(s.spin+burst*2);ctx.fillStyle=s.c;ctx.beginPath();ctx.moveTo(-s.l/2,0);ctx.lineTo(0,-s.w/2);ctx.lineTo(s.l/2,0);ctx.lineTo(0,s.w/2);ctx.fill();ctx.restore();}
      }
      else if(c<12)eye(sx,sy+16,Math.min(1,sw/400),c-8.4,tq);
      else if(c<16)slogan(sx,sy,sw,WORDS[(Math.floor(tq/18)*2+1)%4],c-12,tq,true);
      // a tear across the signal each time the picture changes
      for(const at of [0,4,8.4,12,16])if(c>=at&&c<at+.34){const n=groundRandom(Math.floor(tq*12));for(let i=0;i<7;i++){ctx.fillStyle=n()<.5?'rgba(216,220,90,.55)':'rgba(123,104,200,.6)';ctx.fillRect(W*.56+n()*80,H*.04+n()*H*.34,W*(.1+n()*.4),2+n()*9);}}
      pile(W*.02,H*.79,W*.5,H*.2,tq%12.5,tq);
    },
    talk(W,H,t){
      ctx.clearRect(0,0,W,H);ctx.save();const edge=groundMargins(ctx,W,H),tq=Math.floor(t*12)/12;noise(W,H,t*.5,.16);
      ctx.globalAlpha=.75;pile(W-edge+8,H*.72,edge-14,H*.26,tq%16,tq);ctx.globalAlpha=.16+.12*groundHash(3,Math.floor(tq*5));ctx.fillStyle='#B7A4E8';ctx.translate(edge/2-50,H*.8);ctx.scale(.78,.78);ctx.fill(mark);ctx.restore();
    }
  };
}

function createRiteScene(ctx){
  const R='#FF1A1F',fang=new Path2D(factionFang(0));
  // Lines of grain, the right half the mirror of the left.
  function contours(W,H,t,inner,outer,reach){
    const mid=W/2,g=ctx.createRadialGradient(mid,H*.42,0,mid,H*.42,reach);g.addColorStop(0,`rgba(255,26,31,${inner})`);g.addColorStop(.45,`rgba(255,26,31,${inner})`);g.addColorStop(1,`rgba(255,26,31,${outer})`);
    ctx.strokeStyle=g;
    for(let i=-3;i*34<H+90;i++){
      const p=new Path2D();
      for(const d of [-1,1])for(let x=0;x<=mid+30;x+=24){
        const y=i*34+34*Math.sin(x*.0075+i*.31-t*.32)+15*Math.sin(x*.021+i*.83+t*.23)+46*Math.sin(x*.0034-t*.14);
        if(x)p.lineTo(mid+d*x,y);else p.moveTo(mid,y);
      }
      ctx.lineWidth=4+3.4*Math.sin(i*1.35+t*.4);ctx.stroke(p);
    }
  }
  return {
    desk(W,H,t){
      ctx.clearRect(0,0,W,H);
      const floor=innerHeight<=780?66:144,mid=W/2,c=(t+6)%16;
      ctx.save();ctx.beginPath();ctx.rect(0,0,W,H-floor);ctx.clip();
      contours(W,H,t,.035,.34,W*.6);
      // hooks let down from the top, the middle pair first
      const n=Math.ceil(mid/46);
      for(let i=0;i<n;i++)for(const d of [-1,1]){
        const down=groundOut((c-.4-i*.11)/.7)*(1-groundEase((c-10-i*.07)/.6));if(down<=0)continue;
        const lit=groundClamp(1-(c-1-i*.11)/1.2)*groundClamp((c-.4-i*.11)/.3);
        ctx.save();ctx.translate(mid+d*(23+i*46)-14*d,-104+down*74);ctx.scale(d*.82,.82);ctx.fillStyle=lit>.02?`rgba(255,26,31,${.32+.68*lit})`:'rgba(255,26,31,.32)';ctx.fill(fang);ctx.restore();
      }
      // rows of points widen until the brackets stop them
      const wide=groundEase((c-2.4)/1.4)*(1-groundEase((c-9.4)/.9)),y0=H*.135;
      if(wide>0){
        const end=190+(mid-240)*wide;ctx.fillStyle=R;
        for(const d of [-1,1]){
          for(let x=210;x<end-16;x+=26)for(let r=-2;r<=2;r++){ctx.globalAlpha=r===0?.95:.5;const s=r===0&&((x/26|0)+Math.floor(t*4))%6===0?5:2.4;ctx.fillRect(mid+d*x-s/2,y0+r*19-s/2,s,s);}
          ctx.globalAlpha=1;const x=mid+d*end;ctx.fillRect(x-1.5,y0-48,3,96);ctx.fillRect(d>0?x-13:x,y0-48,13,3);ctx.fillRect(d>0?x-13:x,y0+45,13,3);
        }
      }
      ctx.restore();ctx.globalAlpha=1;
    },
    talk(W,H,t){
      ctx.clearRect(0,0,W,H);ctx.save();const edge=groundMargins(ctx,W,H);contours(W,H,t*.7,.03,.2,W*.52);
      for(const d of [0,1])for(let i=0,y=H*.2;y<H-70;y+=74,i++){
        const lit=groundClamp(1-Math.abs((t*1.4-i)%14-1));ctx.save();ctx.translate(d?W-edge*.42:edge*.42,y);ctx.scale(d?-.42:.42,.42);ctx.globalAlpha=.18+.7*lit;ctx.fillStyle=R;ctx.fill(fang);ctx.restore();
      }
      ctx.restore();ctx.globalAlpha=1;
    }
  };
}

// Sekiguchi: one thread stitches the edge of the chat box, runs up, and embroiders a flower.
// Nothing here is ever redrawn: a stitch, once made, stays on the canvas, so a frame costs only
// the few stitches it adds, and once the work is done it costs nothing.
function createBloomScene(ctx){
  const props=ctx.canvas.nextElementSibling,cloth=props?.querySelector('.g-flower'),fx=cloth?.getContext('2d'),needle=props?.querySelector('.g-needle'),silk=props?.querySelector('.g-silk');
  const blocks=FACTIONS.seki.logo.split(/(?=M)/).map(d=>new Path2D(d.trim())),BLOCK=['#7CF0CB','#FFFFFF','#130E2A','#FFFFFF','#130E2A','#7CF0CB','#FFFFFF','#130E2A'];
  const CLOTH=[['#4B3C9C','#8F80DC','#E2DAFF'],['#3A2C86','#7D6DD2','#D0C5FC'],['#2A2068','#6656BE','#B9ACF2'],['#1E1650','#5040A6','#9C8DE2'],['#150E3C','#3A2C86','#7D6DD2']],THREAD=['#F4F0FF','#E2DAFF','#CFC4FF','#B3A5F0','#98E6CC'];
  // [petals, length, half width, turn]
  const RINGS=[[12,1,.19,0],[12,.82,.175,.262],[10,.63,.15,.1],[8,.45,.125,.3],[6,.28,.09,0]];
  const EVERY=48,WINDOWS=[[0,8],[7.4,9],[8.6,21]];
  let sign='',round=-1,groups=[[],[],[]],made=[0,0,0],shown=true,place=null;
  const seg=(list,x0,y0,x1,y1,color,width,under)=>list.push([x0,y0,x1,y1,color,width,under]);
  function edging(b,k){
    const list=[],d=3,x0=b.x-d,y0=b.y-d,x1=b.x+b.w+d,y1=b.y+b.h+d,step=8*k;
    // the loom's own threads, crossing past each corner
    for(const [x,y,sx,sy] of [[x0,y0,-1,-1],[x1,y0,1,-1],[x1,y1,1,1],[x0,y1,-1,1]])for(let i=0;i<5;i++){const o=(1.5+i*2.6)*k,l=(20+groundHash(i,x|0)*30)*k,m=(16+groundHash(i,y|0)*26)*k,c=i===2?'#4FC7A0':'rgba(74,55,168,.55)';seg(list,x-sx*14*k,y+sy*o,x+sx*l,y+sy*o,c,1);seg(list,x+sx*o,y-sy*14*k,x+sx*o,y+sy*m,c,1);}
    for(const [ax,ay,bx,by,nx,ny] of [[x0,y0,x1,y0,0,-1],[x1,y0,x1,y1,1,0],[x1,y1,x0,y1,0,1],[x0,y1,x0,y0,-1,0]]){
      const len=Math.hypot(bx-ax,by-ay),ux=(bx-ax)/len,uy=(by-ay)/len,n=Math.max(1,Math.round(len/step)),s=len/n,at=(a,o)=>[ax+ux*a+nx*o*k,ay+uy*a+ny*o*k];
      for(let i=0;i<n;i++){
        const a=i*s,tip=at(a+s*.95,5.5),l=at(a,1.2),r=at(a,9.8),m=i%14===7;
        seg(list,...l,...tip,m?'#4FC7A0':'#5B4AB8',2.1*k,-1);seg(list,...r,...tip,m?'#7CE3C0':'#A898E8',2.1*k,-1);
        seg(list,...at(a,12.5),...at(a+s*.62,12.5),'rgba(74,55,168,.5)',1);
      }
    }
    return list;
  }
  function strands(b,p,talk){
    const list=[],n=talk?7:13;
    for(let i=0;i<n;i++){
      const x=b.x+b.w-(talk?6:60)-i*(talk?4:13),y=b.y-8,tx=p.x+(i-n/2)*p.r*.05,ty=p.y,mx=(x+tx)/2+(talk?40:70),my=Math.min(y,ty)+Math.abs(y-ty)*.75,c=i%5===2?'#4FC7A0':i%2?'rgba(108,90,208,.5)':'rgba(74,55,168,.4)';
      let q=[x,y];for(let k=1;k<=14;k++){const u=k/14,v=1-u,e=[v*v*x+2*v*u*mx+u*u*tx,v*v*y+2*v*u*my+u*u*ty];seg(list,...q,...e,c,1.1);q=e;}
    }
    return list;
  }
  function flower(r,talk){
    const list=[];
    RINGS.forEach(([n,len,wide,turn],ring)=>{
      for(let i=0;i<n;i++){
        const a=turn+i*Math.PI*2/n,L=r*len*(.94+.12*groundHash(i,ring)),w=r*wide,ca=Math.cos(a),sa=Math.sin(a),at=(x,y)=>[x*ca+y*sa,x*sa-y*ca],half=f=>w*Math.max(0,Math.sin(Math.PI*f**1.12))**.9*(1-.25*f**4);
        // the petal is laid down as cloth first, then worked over in silk
        list.push([a,L,w,ring]);
        const m=Math.round(L/Math.max(3.4,r*.016)),ink=ring===4?(i%2?4:3):ring;
        for(let j=0;j<=m;j++)for(const side of [-1,1]){
          const f=.04+.9*j/m,e=f+.34*(1-f),bend=half((f+e)/2)*side*.34;let q=at(0,f*L);
          for(let k=1;k<=3;k++){const u=k/3,y=(f+(e-f)*u)*L,x=side*half(e)*u*u*.97+bend*u*(1-u)*1.2,n=at(x,y);seg(list,...q,...n,THREAD[ink],.55+.5*groundHash(j,i+k),side>0?.34:.62);q=n;}
        }
      }
    });
    for(let i=0;i<34;i++){const a=i*2.39996,d=r*.013*Math.sqrt(i)*1.4,x=Math.cos(a)*d,y=Math.sin(a)*d;seg(list,x,y,x+.1,y,i%3?'#F4F0FF':'#7CF0CB',r*.014,1);}
    if(!talk)blocks.forEach((b,i)=>list.push([i]));
    return list;
  }
  function stitch(c,o,r){
    if(o.length===1){const s=Math.min(1.25,r/170);c.save();c.scale(s,s);c.translate(-64,-64);c.fillStyle=BLOCK[o[0]%8];c.fill(blocks[o[0]]);c.restore();return;}
    if(o.length===4){
      const [a,L,w,ring]=o,t=CLOTH[ring];c.save();c.rotate(a);const g=c.createLinearGradient(0,0,0,-L);t.forEach((q,n)=>g.addColorStop(n*.5,q));
      const p=new Path2D();for(let side=-1;side<2;side+=2)for(let n=0;n<=24;n++){const f=side<0?n/24:1-n/24;p.lineTo(side*w*Math.max(0,Math.sin(Math.PI*f**1.12))**.9*(1-.25*f**4),-f*L);}
      c.shadowColor='rgba(19,14,42,.55)';c.shadowBlur=r*.06;c.fillStyle=g;c.fill(p);c.shadowBlur=0;c.lineWidth=1;c.strokeStyle='rgba(244,240,255,.4)';c.stroke(p);c.restore();return;
    }
    c.lineCap='round';if(o[6]===-1){c.strokeStyle='rgba(22,14,62,.62)';c.lineWidth=o[5]+.5;c.beginPath();c.moveTo(o[0],o[1]);c.lineTo(o[2],o[3]);c.stroke();}
    c.globalAlpha=o[6]>0?o[6]:1;c.strokeStyle=o[4];c.lineWidth=o[6]===-1?Math.max(.8,o[5]-.7):o[5];c.beginPath();c.moveTo(o[0],o[1]);c.lineTo(o[2],o[3]);c.stroke();c.globalAlpha=1;
  }
  function fibres(W,y,h){
    for(let i=0;i<13;i++)for(const d of [-1,1]){ctx.strokeStyle=`rgba(${['108,90,208','62,154,122','150,52,92'][i%3]},.2)`;ctx.lineWidth=1;ctx.beginPath();for(let x=0;x<=W;x+=28)ctx.lineTo(x,y+d*h*(.08+.9*Math.abs(Math.sin(x*.0042+i*.11+1.5))*(i+2)/15*(.75+.25*Math.sin(x*.011-15+i))));ctx.stroke();}
  }
  const glow=on=>{if(shown===on)return;shown=on;for(const c of [ctx.canvas,cloth])if(c)c.style.opacity=on?'':'0';};
  function weave(talk,W,H,t,box){
    if(!fx)return;
    const scale=ctx.getTransform().a||1,now=t+8,turn=Math.floor(now/EVERY),c=now-turn*EVERY,key=[talk,W,H,scale,...(box?[box.x,box.y,box.w,box.h].map(Math.round):[])].join();
    if(key!==sign||turn!==round){
      sign=key;round=turn;made=[0,0,0];
      const edge=Math.min(150,W*.13),r=talk?Math.min(190,edge*1.25):Math.min(H*.36,W*.23),size=Math.ceil(r*2.16);
      place=talk?{x:W-8,y:H-8,r,size}:{x:W*.8,y:H*.26,r,size};
      ctx.clearRect(0,0,W,H);if(!talk)fibres(W,H*.79,H*.13);
      cloth.width=cloth.height=Math.round(size*scale);cloth.style.width=cloth.style.height=size+'px';cloth.style.left=place.x-size/2+'px';cloth.style.top=place.y-size/2+'px';
      groups=[box?edging(box,talk?.7:1):[],box?strands(box,place,talk):[],flower(r,talk)];
    }
    fx.setTransform(scale,0,0,scale,place.size/2*scale,place.size/2*scale);
    let point=null;
    WINDOWS.forEach(([a,b],g)=>{
      const list=groups[g],goal=Math.floor(list.length*groundClamp((c-a)/(b-a)));
      while(made[g]<goal)stitch(g===2?fx:ctx,list[made[g]++],place.r);
      if(goal&&goal<list.length){const o=list[goal-1];point=o.length<6?[place.x,place.y]:g===2?[place.x+o[2],place.y+o[3]]:[o[2],o[3]];}
    });
    glow(c<EVERY-1.7);
    // the needle, and the thread it draws down from above
    const on=point?'1':'0';if(needle.style.opacity!==on)needle.style.opacity=silk.style.opacity=on;
    if(point){const [x,y]=point,ax=x+(W*.62-x)*.35,ay=-10,l=Math.hypot(x-ax,y-ay);needle.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;silk.style.transform=`translate(${ax.toFixed(1)}px,${ay}px) rotate(${Math.atan2(y-ay,x-ax).toFixed(4)}rad) scaleX(${(l/100).toFixed(4)})`;}
  }
  return {box:true,desk:(W,H,t,busy,box)=>weave(false,W,H,t,box),talk:(W,H,t,busy,box)=>weave(true,W,H,t,box)};
}

function createSurveyScene(ctx){
  const rnd=groundRandom(8),INK='27,42,140',RED='#D6202E';
  const page=Array.from({length:40},()=>{const words=[];let x=0;while(x<1){const w=.05+rnd()*.16;words.push([x,Math.min(w,1-x)]);x+=w+.025;}return {words,cut:rnd()<.3,from:rnd()*.4,len:.25+rnd()*.35};});
  const ZONES=[[-.2,.35,.3,.9,false],[.1,.6,2.2,2.8,true],[-.7,-.3,3.6,4.6,false],[.5,.9,5,5.8,false]];
  function globe(x,y,r,t,k){
    const spin=t*.12,tilt=-.36,ct=Math.cos(tilt),st=Math.sin(tilt);
    const at=(lat,lon)=>{const cl=Math.cos(lat),X=cl*Math.sin(lon+spin),Z=cl*Math.cos(lon+spin),Y=Math.sin(lat);return [x+r*X,y-r*(Y*ct-Z*st),Y*st+Z*ct];};
    const line=(pts)=>{let pen=false;for(const p of pts){if(p[2]<-.02){pen=false;continue;}if(pen)ctx.lineTo(p[0],p[1]);else ctx.moveTo(p[0],p[1]);pen=true;}};
    ctx.fillStyle=`rgba(${INK},${.05*k})`;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
    for(const [a,b,c,d,red] of ZONES){
      ctx.fillStyle=red?`rgba(214,32,46,${.3*k})`:`rgba(${INK},${.22*k})`;ctx.beginPath();
      for(let i=0;i<6;i++)for(let j=0;j<6;j++){const p=at(a+(b-a)*(i+.5)/6,c+(d-c)*(j+.5)/6);if(p[2]>.05){const s=r*.028*p[2];ctx.rect(p[0]-s,p[1]-s,s*2,s*2);}}ctx.fill();
    }
    ctx.strokeStyle=`rgba(${INK},${.34*k})`;ctx.lineWidth=1;ctx.beginPath();
    for(let i=-5;i<=5;i++)line(Array.from({length:61},(_,j)=>at(i*.262,j/60*6.2832)));
    for(let i=0;i<18;i++)line(Array.from({length:31},(_,j)=>at(-1.4+j/30*2.8,i*.349)));ctx.stroke();
    ctx.strokeStyle=`rgba(${INK},${.7*k})`;ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.stroke();
    // ticks of the surveyor's ring
    ctx.beginPath();for(let i=0;i<120;i++){const a=i/120*6.2832-spin*.5,o=i%10?8:16;ctx.moveTo(x+Math.cos(a)*(r+8),y+Math.sin(a)*(r+8));ctx.lineTo(x+Math.cos(a)*(r+8+o),y+Math.sin(a)*(r+8+o));}ctx.lineWidth=1;ctx.stroke();
    for(const [i,rot,flat,v] of [[0,-.45,.34,.35],[1,.5,.22,-.26]]){
      const R=r*(1.22+i*.14);ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.setLineDash([6,5]);ctx.strokeStyle=`rgba(${INK},${.45*k})`;ctx.beginPath();ctx.ellipse(0,0,R,R*flat,0,0,7);ctx.stroke();ctx.setLineDash([]);
      for(let s=0;s<2;s++){
        const a=t*v+s*3.14+i,X=Math.cos(a)*R,Y=Math.sin(a)*R*flat;if(Math.sin(a)<0&&Math.hypot(X,Y)<r)continue;
        ctx.globalAlpha=k;ctx.fillStyle=s?RED:'#1B2A8C';ctx.fillRect(X-5,Y-5,10,10);ctx.fillRect(X-15,Y-2,8,4);ctx.fillRect(X+7,Y-2,8,4);
        const ping=(t*.7+s*.5+i*.3)%1;ctx.globalAlpha=k*(1-ping)*.8;ctx.strokeStyle=ctx.fillStyle;ctx.beginPath();ctx.arc(X,Y,8+ping*26,0,7);ctx.stroke();ctx.globalAlpha=1;
      }
      ctx.restore();
    }
  }
  function file(x,y,w,rows,t){
    const speed=1.1,head=t*speed,first=Math.max(0,Math.floor(head)-rows+1);
    ctx.save();ctx.beginPath();ctx.rect(x-8,y-4,w+16,rows*15+4);ctx.clip();
    for(let k=first;k<=Math.floor(head);k++){
      const m=page[k%page.length],age=head-k,yy=y+(k-head+rows-1)*15,typed=groundClamp(age);
      ctx.fillStyle=`rgba(${INK},.42)`;for(const [a,l] of m.words){const shown=Math.min(l,typed-a);if(shown>0)ctx.fillRect(x+a*w,yy,shown*w,5);}
      if(m.cut&&age>2){ctx.fillStyle='#0B1440';ctx.fillRect(x+m.from*w,yy-3,m.len*w*groundOut((age-2)/.5),11);}
    }
    ctx.restore();ctx.fillStyle=RED;if(t%1<.6)ctx.fillRect(x+groundClamp(head%1)*w,y+(rows-1-head%1)*15-3,7,11);
  }
  return {
    desk(W,H,t){
      ctx.clearRect(0,0,W,H);globe(W*.86,H*.27,Math.min(H*.25,W*.17),t,.8);
      const rows=Math.max(4,Math.min(9,Math.floor(H*.17/15)));file(36,H-rows*15-24,Math.min(360,W*.3),rows,t);
    },
    talk(W,H,t){ctx.clearRect(0,0,W,H);ctx.save();const edge=groundMargins(ctx,W,H);globe(W-10,H-10,edge*.86,t,.75);file(18,H*.6,edge-44,Math.floor(H*.3/15),t*.6);ctx.restore();}
  };
}
