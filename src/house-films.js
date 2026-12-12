// The seven films themselves; house-link.js holds what they are drawn with and how they are cut.
// `arrive` and `seal` have the whole screen; `cards` and `stage` the picture between the margins.
// `m` is milliseconds into a card. Every word is our own.

// One jaw: everything above `edge`, then a comb of the mark's own hooks hanging under it.
function linkJaw(c,S,W,H,edge,n,color,tooth,flip){
  const w=W/n,s=w/34;c.save();if(flip){c.translate(0,H);c.scale(1,-1);}
  c.fillStyle=color;c.fillRect(0,-2,W,Math.max(0,edge)+2);c.fillStyle=tooth;
  for(let i=-1;i<=n;i++){c.save();c.translate((i+(flip?.5:0))*w,edge-1);c.scale(s,s);c.translate(-14,-35);c.fill(S.fang);c.restore();}
  c.restore();
}
// The outline of a flower.
function linkRose(c,x,y,r,n,turn,deep=.36){c.beginPath();for(let i=0;i<=160;i++){const a=i/160*Math.PI*2,d=r*(1-deep+deep*Math.abs(Math.cos(a*n/2)));c.lineTo(x+Math.cos(a+turn)*d,y+Math.sin(a+turn)*d);}c.closePath();}
// The same flower counted out in cells, one colour to each ring of petals.
function linkStitched(c,x,y,R,cell,colors,k=1,n=8){
  const m=Math.ceil(R/cell);
  for(let j=-m;j<=m;j++)for(let i=-m;i<=m;i++){
    const d=Math.hypot(i,j)*cell/R,reach=.64+.36*Math.abs(Math.cos(Math.atan2(j,i)*n/2));if(d>reach||linkHash(i+99,j+99)>k*1.02)continue;
    c.fillStyle=colors[Math.min(colors.length-1,Math.floor(d/reach*colors.length))];c.fillRect(x+i*cell-cell/2+1,y+j*cell-cell/2+1,cell-2,cell-2);
  }
}
// Hooks turned about a point, each with its mirror.
function linkOrnament(c,S,x,y,size,color,n=4,turn=0){c.save();c.translate(x,y);c.rotate(turn);c.fillStyle=color;for(let i=0;i<n;i++)for(const m of[1,-1]){c.save();c.rotate(i/n*Math.PI*2);c.scale(m*size/172,size/172);c.translate(-18,-20);c.fill(S.fang);c.restore();}c.restore();}
function linkPill(c,x,y,l,r,turn,a,b,line=0){c.save();c.translate(x,y);c.rotate(turn);for(const d of[-1,1]){c.beginPath();c.moveTo(0,-r);c.lineTo(d*(l/2-r),-r);c.arc(d*(l/2-r),0,r,-Math.PI/2,Math.PI/2,d<0);c.lineTo(0,r);c.closePath();if(line){c.strokeStyle=d<0?a:b;c.lineWidth=line;c.stroke();}else{c.fillStyle=d<0?a:b;c.fill();}}c.restore();}
function linkSprout(c,x,base,s,k,color){
  if(k<=0)return;const top=base-s*k;c.fillStyle=color;c.fillRect(x-s*.025,top,s*.05,base-top);
  const n=Math.floor(k*5.2);for(let i=0;i<n;i++){const y=base-s*(.2+i*.17),l=s*(.34-i*.045),d=i%2?1:-1;c.beginPath();c.moveTo(x,y);c.lineTo(x+d*l*.42,y-l*.72);c.lineTo(x+d*l,y-l*.6);c.lineTo(x+d*l*.62,y-l*.02);c.closePath();c.fill();}
  if(k>.9){c.beginPath();c.moveTo(x,top-s*.16);c.lineTo(x+s*.07,top);c.lineTo(x,top+s*.1);c.lineTo(x-s*.07,top);c.closePath();c.fill();}
}

const HOUSE_FILMS={
  // Rows of data feed in from both sides; the mark resolves out of cells; two plugs meet.
  cyac:{
    ground:'#03060A',flat:['#4FE05A','#1528DE','#060D78','#F1FFEF'],voc:['LINK','PORT','SYNC','NODE','ACK','SHELL','UPLINK','TRACE'],
    arrive(c,W,H,t,S){
      const N=16,h=H/N;
      for(let i=0;i<N;i++){
        const r=linkHash(i,3),k=linkStep(linkOut(linkK(t,r*380,r*380+280)),8);if(!k)continue;
        const w=W*k,x=i%2?W-w:0,fs=h*.34;c.fillStyle=r<.46?'#1528DE':r<.68?'#060D78':r<.88?'#4FE05A':'#03060A';c.fillRect(x,i*h,w,h+1);
        c.font=`700 ${fs}px ${S.mono}`;c.textBaseline='middle';c.textAlign='left';c.fillStyle=r>=.68&&r<.88?'#060D78':'#4FE05A';c.fillText(linkRow(S,i,linkHash(i,1)<.5?Math.floor(t/60)+1:0,Math.max(0,Math.floor(w/fs/.66)-2)),x+12,i*h+h/2);
      }
      linkTorn(c,S,String(Math.floor(linkStep(linkK(t,0,LINK.cards-40),40)*100)).padStart(3,'0'),W*.03,H*.82,H*.42,'#F1FFEF',{t,e:.4,ghost:['#060D78','#4FE05A'],align:'left'});
    },
    cards:[
      (c,W,H,m,S)=>{
        const s=H*.26;
        if(m<150)for(const x of[.09,.23,.77,.91])for(const y of[.29,.71]){if(m<45)linkBox(c,W*x-s*.46,H*y-s*.46,s*.92,s*.92,s*.2,'#4FE05A',1.5);else if(m<95)linkLogoLine(c,S,W*x,H*y,s,'#4FE05A',1.5);else linkLogo(c,S,W*x,H*y,s,'#17501D');}
        if(m>=95)for(const x of[.16,.84])linkLogo(c,S,W*x,H*.5,s*1.5,'#4FE05A');
        linkTag(c,S,'[ HANDSHAKE 07 / 07 ]',W/2,H/2,'#F1FFEF',{size:15,align:'center'});linkTag(c,S,linkRow(S,5,Math.floor(m/50)+1,30),W/2,H*.56,'#4A68FF',{align:'center'});
        for(let i=0;i<26;i++)if(linkHash(i,Math.floor(m/60))>.4){c.fillStyle=i%3?'#1528DE':'#4FE05A';c.fillRect(linkSnap(W*(.3+.4*linkHash(i,7)),6),linkSnap(H*linkHash(i,8),6),4,4);}
      },
      (c,W,H,m,S)=>{
        c.fillStyle='#05082E';c.fillRect(0,0,W,H);
        for(let i=0;i<4;i++)for(let j=-1;j<9;j++){
          const r=linkHash(i+2,j+3);if(r<.2)continue;
          const w=linkSnap(W*(.045+.05*linkHash(i+3,j+5)),9),h=linkSnap(H*.2*(.5+.5*linkHash(j+9,i+4)),9),x=linkSnap(j*W*.125+i*W*.04+m*.16*(i%2?1:-1),3),y=H*.25*(i+1)-h-4;
          c.fillStyle='#0A1270';c.fillRect(x,y,w,h);c.fillStyle='#2E49F2';for(let yy=4;yy<h-3;yy+=9)for(let xx=4;xx<w-3;xx+=9)if(linkHash(xx+i*71,yy+j*37)>.42)c.fillRect(x+xx,y+yy,4,4);
          c.fillStyle='#1528DE';c.fillRect(x+w,y,11,h);if(r>.45)linkLabel(c,S,linkCode(i*9+j+1,2),x+w-6,y-14,'#F1FFEF','#060D78',9);
        }
        linkBox(c,W*.39,H*.28,W*.22,H*.44,22,'#4FE05A',3);linkLabel(c,S,'CARRIER FOUND',W*.39,H*.28-24,'#4FE05A','#03060A',12);
      },
      (c,W,H,m,S)=>{
        c.fillStyle='#4FE05A';c.fillRect(0,0,W,H);linkTorn(c,S,String(4071+Math.floor(m/40)*137),W/2,H*.47,H,'#060D78',{t:m,e:.16,wide:W*.99});
        linkBars(c,W*.05,H*.86,W*.4,H*.08,'#060D78',8);linkWall(c,S,W*.5,H*.85,W*.45,H*.1,{size:9,color:'#060D78',t:m,busy:.8});
      },
      (c,W,H,m,S)=>{
        c.fillStyle='#05082E';c.fillRect(0,0,W,H);c.lineJoin='miter';
        for(let i=0;i<11;i++){
          const x=W*(i+.5)/11,jog=(linkHash(i,4)-.5)*W*.12,y=H*(.2+.4*linkHash(i,5)),run=()=>{c.beginPath();c.moveTo(x,-10);c.lineTo(x,y);c.lineTo(x+jog,y+Math.abs(jog));c.lineTo(x+jog,H+10);};
          run();c.strokeStyle=i%3?'#0F1EB4':'#1528DE';c.lineWidth=i%3?30:44;c.stroke();run();c.strokeStyle='#4FE05A';c.lineWidth=1.5;c.stroke();
          if(i%2){run();c.strokeStyle='#F1FFEF';c.lineWidth=3;c.setLineDash([10,40]);c.lineDashOffset=-m*.9;c.stroke();c.setLineDash([]);}
        }
        c.fillStyle='#03060A';c.fillRect(W*.44,H*.38,W*.12,H*.24);c.strokeStyle='#F1FFEF';c.lineWidth=3;c.strokeRect(W*.44,H*.38,W*.12,H*.24);linkLogo(c,S,W*.5,H*.5,H*.16,'#4FE05A');linkLabel(c,S,'ROUTE 07 OPEN',W*.44,H*.63,'#F1FFEF','#03060A',12);
        linkWord(c,S,'B7',W*.83,H*.3,H*.2,'#4FE05A');linkWord(c,S,'0E',W*.14,H*.74,H*.2,'#4FE05A');
      }
    ],
    stage(c,W,H,t,S){
      const green='#4FE05A',blue='#1528DE',deep='#060D78',pale='#F1FFEF',at=LINK.stage;
      c.fillStyle=blue;c.fillRect(0,0,W,H);linkGrain(c,S,0,0,W,H,'#1122BE',{density:.45,t,rate:170});
      for(let i=0;i<13;i++){const r=linkHash(i,9),w=linkSnap(40+linkHash(i,4)*W*.16,8),row=Math.floor(linkHash(i,6)*14),x=linkSnap(((linkHash(i,2)*W*1.3+t*(r<.5?-.1:.14)*(1+r))%(W*1.3)+W*1.3)%(W*1.3)-W*.15,8);c.fillStyle=r<.72?deep:r<.9?'#2E49F2':green;c.fillRect(x,row*H/14,w,H/14*.6);}
      const cx=W*.27,cy=H*.5,size=Math.min(H*.98,W*.46),cell=128/16,p=linkStep(linkK(t,at,at+560),12);
      if(p<1)for(let i=0;i<16;i++)for(let j=0;j<16;j++){const r=linkHash(i*19+j,5);if(r<p||linkHash(i*7+j,Math.floor(t/60))<.8)continue;c.fillStyle=r>.6?pale:green;c.fillRect(cx+(i*cell-64)*size/128+linkSnap((r-.5)*W*.2*(1-p),8),cy+(j*cell-64)*size/128,cell*size/128,cell*size/128*.5);}
      linkInLogo(c,S,cx,cy,size,()=>{c.fillStyle=green;if(p>=1)c.fillRect(0,0,128,128);else for(let i=0;i<16;i++)for(let j=0;j<16;j++)if(linkHash(i*19+j,5)<p)c.fillRect(i*cell,j*cell,cell+.3,cell+.3);c.fillStyle=blue;for(let y=74;y<124;y+=6)c.fillRect(0,y,128,1.8);});
      // the plugs
      const k=linkStep(linkIn(linkK(t,at+120,at+440)),9),xm=W*.535,from=cx+size*.4,y=H*.5,lx=linkMix(from,xm,k),rx=linkMix(W+60,xm,k);
      c.fillStyle=pale;c.fillRect(from,y-3,Math.max(0,lx-from),6);c.fillRect(rx,y-3,W-rx+60,6);c.fillStyle=green;c.fillRect(from,y-13,Math.max(0,lx-from),2);c.fillRect(rx,y+11,W-rx+60,2);
      c.fillStyle=pale;c.fillRect(lx-34,y-22,34,44);c.fillRect(rx,y-22,34,44);c.fillStyle=deep;for(const d of[-12,-2,8]){c.fillRect(lx-12,y+d,12,4);c.fillRect(rx,y+d,12,4);}
      const x=W*.58,on=t>at+440;
      if(on){
        const u=linkK(t,at+440,at+620);if(u<1){c.fillStyle=pale;for(let i=0;i<9;i++)c.fillRect(0,linkSnap(H*linkHash(i,Math.floor(t/42)),6),W,linkSnap(4+linkHash(i,2)*14*(1-u),2));}
        linkWall(c,S,x,H*.1,W*.36,H*.16,{size:9,color:'#5B7BFF',hot:green,t,seed:60});
        linkTorn(c,S,'CYBERACME',x,y-H*.09,Math.min(H*.1,W*.062),pale,{t,e:t<at+620?.8:0,ghost:[green,deep],align:'left',max:W*.385});linkTag(c,S,'LINK 100  /  LIAISON CHANNEL  /  ENCRYPTED',x,y-H*.175,green);
      }
      linkSay(c,S,t,{x,y:y+H*.06,w:W*.36,size:H*.026,ink:pale,plate:green,on:'#03060A'});
      linkBars(c,x,H*.9,W*.18,H*.045,green,8,linkK(t,at+500,at+1100));
    },
    seal(c,W,H,t,S){
      const N=18,h=H/N;c.beginPath();
      for(let i=0;i<N;i++){const r=linkHash(i,11),inn=linkStep(linkK(t,LINK.seal+r*140,LINK.seal+r*140+190),6),out=linkStep(linkIn(linkK(t,LINK.swap+r*230,LINK.swap+r*230+330)),8),a=i%2?1-inn:out,b=i%2?1-out:inn;if(b>a)c.rect(W*a,i*h,W*(b-a),h+.6);}
      c.clip();c.fillStyle='#4FE05A';c.fillRect(0,0,W,H);linkLogo(c,S,W*.5,H*.5,H*1.5,'#5FEA69');
      linkTorn(c,S,'LINKED',W/2,H/2,H*.3,'#060D78',{t,e:t<LINK.seal+420?.8:t>LINK.swap?.6:0,ghost:['#1528DE','#F1FFEF'],wide:W*1.06});
      linkWall(c,S,W*.03,H*.84,W*.3,H*.1,{size:9,color:'#060D78',t});linkBars(c,W*.7,H*.85,W*.27,H*.07,'#060D78',8);linkTag(c,S,'CONTRACT 07 / CYBERACME / SIGNED',W*.03,H*.07,'#060D78',{size:11});
    }
  },
  // Two doors with half a mark each slam into one; it is stamped and filled; hazard shutters part.
  traxus:{
    ground:'#0B0C0D',flat:['#F4840C','#DCDFE0','#3A3F42','#0B0C0D'],voc:['ORE','LOT','LINE','VALVE','YIELD','CRUDE','ASSET','DEBT'],
    arrive(c,W,H,t,S){
      const orange='#F4840C',black='#0B0C0D',k=linkIn(linkK(t,0,480)),shake=linkSnap(linkKnock(t,480,20),2),x=W/2*k,size=H*1.15;
      c.save();c.translate(0,shake);
      for(const d of[0,1]){
        c.save();c.beginPath();c.rect(d?W-x:-1,-40,x+1,H+80);c.clip();c.fillStyle=d?orange:black;c.fillRect(0,-40,W,H+80);c.translate(d?W/2-x:x-W/2,0);
        linkLogo(c,S,W/2,H/2,size,d?black:orange);linkWall(c,S,d?W*.78:W*.03,H*.06,W*.2,H*.12,{size:9,color:d?black:orange,t,seed:d*40});linkTag(c,S,d?'GATE B / 07':'GATE A / 07',d?W*.97:W*.03,H*.94,d?black:orange,{size:13,align:d?'right':'left'});
        c.restore();
      }
      if(t>480&&t<760)for(let i=0;i<30;i++){const u=linkK(t,480,600+linkHash(i,2)*160);if(u>=1)continue;const d=i%2?1:-1;c.fillStyle=i%3?orange:'#DCDFE0';c.fillRect(linkSnap(W/2+d*u*W*.3*(.2+linkHash(i,4)),8),linkSnap(linkHash(i,3)*H,8),linkSnap(60*(1-u)+8,8),4);}
      c.restore();
    },
    cards:[
      (c,W,H,m,S)=>{
        for(let j=0;j<6;j++){
          c.save();c.beginPath();c.moveTo(0,H);for(let x=0;x<=W+24;x+=24)c.lineTo(x,linkSnap(H*(.16+j*.15)+Math.sin(x*.006+j*2.1+m*.003)*H*.07+Math.sin(x*.021+j*5)*H*.025,6));c.lineTo(W+24,H);c.closePath();c.fillStyle='#0B0C0D';c.fill();c.clip();
          linkGrain(c,S,0,0,W,H,j%2?'#DCDFE0':'#8E9599',{density:.1+j*.1,t:j*900+m*.3,rate:90});c.restore();
        }
        for(const [x,y,s]of[[.2,.36,'ORE 41.07'],[.55,.6,'VEIN C / 88%'],[.74,.28,'CLAIMED']]){linkLabel(c,S,s,W*x,H*y,'#F4840C','#0B0C0D',13);linkCross(c,W*x-16,H*y+10,12,'#F4840C',2);}
      },
      (c,W,H,m,S)=>{
        const bg='#F4840C',ink='#0B0C0D',hot=Math.floor(m/55)*3%8;
        for(let i=0;i<8;i++){
          const x=W/4*(i%4),y=H/2*Math.floor(i/4),w=W/4,h=H/2,s=Math.min(w,h)*.3,on=i===hot,a=on?ink:bg,b=on?bg:ink;c.fillStyle=a;c.fillRect(x,y,w+1,h+1);c.save();c.translate(x+w/2,y+h/2);c.fillStyle=b;
          const hole=(px,py,r)=>{c.fillStyle=a;c.beginPath();c.arc(px,py,r,0,7);c.fill();c.fillStyle=b;};
          if(i===0){c.beginPath();c.arc(0,0,s,0,7);c.fill();hole(0,0,s*.55);}
          if(i===1){c.fillRect(-s*1.5,-s*.3,s*3,s*.6);for(const q of[-1,0,1])hole(q*s,0,s*.16);}
          if(i===2){c.fillRect(-s,-s,s*.55,s*2);c.fillRect(-s,s*.45,s*2,s*.55);}
          if(i===3){c.beginPath();for(let q=0;q<6;q++)c.lineTo(Math.cos(q*Math.PI/3)*s,Math.sin(q*Math.PI/3)*s);c.closePath();c.fill();hole(0,0,s*.4);}
          if(i===4){c.fillRect(-s*1.3,-s*.9,s*2.6,s*.4);for(let q=0;q<5;q++)c.fillRect(-s*1.3+q*s*.54,-s*.9,s*.28,s*1.9);}
          if(i===5){for(let q=0;q<8;q++){c.save();c.rotate(q*Math.PI/4);c.fillRect(-s*.2,-s*1.15,s*.4,s*.5);c.restore();}c.beginPath();c.arc(0,0,s*.82,0,7);c.fill();hole(0,0,s*.36);}
          if(i===6){for(const q of[-.7,0,.7]){c.beginPath();c.moveTo(-s,q*s+s*.5);c.lineTo(0,q*s);c.lineTo(s,q*s+s*.5);c.lineTo(s,q*s+s*.2);c.lineTo(0,q*s-s*.3);c.lineTo(-s,q*s+s*.2);c.closePath();c.fill();}}
          if(i===7){c.fillRect(-s*.25,-s*1.1,s*.5,s*2.2);c.fillRect(-s*.8,-s*1.1,s*1.6,s*.45);c.fillRect(-s*.8,s*.65,s*1.6,s*.45);}
          c.restore();c.strokeStyle=ink;c.lineWidth=2;c.strokeRect(x,y,w,h);linkTag(c,S,'P-0'+(i+1),x+14,y+22,b,{size:12});linkTag(c,S,linkCode(i,4),x+w-14,y+h-18,b,{size:10,align:'right'});
        }
      },
      (c,W,H,m,S)=>{
        const k=linkOut(linkK(m,0,180));for(let i=0;i<34;i++){const h=linkSnap(H*(.2+.75*linkHash(i,Math.floor(m/80)))*k*(.35+.65*i/34),10);c.fillStyle=i>25?'#F4840C':'#3A3F42';c.fillRect(W*i/34,H-h,W/34-4,h);}
        linkTorn(c,S,String(Math.round(41*k)).padStart(2,'0'),W*.04,H*.42,H*.66,'#DCDFE0',{t:m,e:.2,align:'left'});linkLabel(c,S,'BAR / LINE 07 / RISING',W*.05,H*.82,'#F4840C','#0B0C0D',16);
      },
      (c,W,H,m,S)=>{linkTape(c,0,0,W,H,H*.16,'#F4840C','#0B0C0D',m*.5);c.fillStyle='#0B0C0D';c.fillRect(W*.14,H*.27,W*.72,H*.46);linkTorn(c,S,'OPEN VALVE',W/2,H*.5,H*.3,'#F4840C',{t:m,e:m<120?.8:.1,ghost:['#DCDFE0'],wide:W*.66});}
    ],
    stage(c,W,H,t,S){
      const orange='#F4840C',black='#0B0C0D',bone='#DCDFE0',at=LINK.stage,shake=linkSnap(linkKnock(t,at+150,16),2);
      c.fillStyle=black;c.fillRect(0,0,W,H);const bar41=Math.round(41*linkStep(linkK(t,at+260,at+1250),22));linkGrain(c,S,0,H*.58,W,H*.42,'#1B1F21',{density:.4,t:0});if(t>at+150)linkTorn(c,S,String(bar41).padStart(3,'0'),W/2,H*.78,H*.4,'#212527',{t,e:t<at+1250?.22:0,wide:W*.98});
      c.save();c.translate(0,shake);
      const cy=H*.33,size=Math.min(W*.6,H*1.3),hit=linkIn(linkK(t,at,at+150)),s=linkMix(2.6,1,hit),fill=linkStep(linkK(t,at+260,at+1250),22);
      c.fillStyle='#3A3F42';c.fillRect(W/2-9,-30,18,cy-size*.13+30);if(fill>0&&fill<1){c.fillStyle=orange;c.fillRect(W/2-5,-30,10,cy-size*.13+30);c.fillStyle=black;for(let y=(t*.5)%26-26;y<cy-size*.13;y+=26)c.fillRect(W/2-5,y,10,6);}
      if(t<at+150)linkLogoLine(c,S,W/2,cy,size*s,bone,3);else linkLogo(c,S,W/2,cy,size,bone);
      if(fill>0)linkInLogo(c,S,W/2,cy,size,()=>{const top=linkMix(88,41,fill);c.fillStyle=orange;if(fill>=1)c.fillRect(0,0,128,128);else for(let x=0;x<128;x+=4)c.fillRect(x,top+(fill<1?Math.floor(linkHash(x,Math.floor(t/70))*3)*1.4:0),4.1,100);});
      if(t>at+150&&t<at+420)for(let i=0;i<22;i++){const u=linkK(t,at+150,at+260+linkHash(i,1)*160);if(u>=1)continue;const d=i%2?1:-1;c.fillStyle=i%3?orange:bone;c.fillRect(linkSnap(W/2+d*(size*.44+u*W*.2*linkHash(i,2)),6),linkSnap(cy+(linkHash(i,3)-.5)*size*.42,6),linkSnap(50*(1-u)+6,6),4);}
      c.restore();
      // pressure
      for(let i=0;i<16;i++){const on=i/16<fill;c.fillStyle=on?(i>11?'#FF3B1F':orange):'#25292B';c.fillRect(W*.915,H*.54-i*H*.0285,W*.045,H*.021);}linkTag(c,S,Math.round(41*fill)+' BAR',W*.96,H*.6,bone,{size:13,align:'right'});
      [['LOT','TC-07'],['YIELD',Math.round(fill*88)+'%'],['OWNER','TRAXUS'],['DEBT','YES']].forEach(([a,b],i)=>{if(t<at+250+i*110)return;const y=H*(.1+i*.062);linkTag(c,S,a,W*.04,y,'#8E9599',{size:11});linkTag(c,S,b,W*.19,y,bone,{size:11,align:'right'});c.fillStyle='#3A3F42';c.fillRect(W*.04,y+H*.03,W*.15,1);});
      linkTape(c,0,H-14,W,14,14,orange,black,t*.05);
      linkSay(c,S,t,{x:W*.22,y:H*.67,w:W*.56,size:H*.027,ink:bone,plate:orange,on:black,align:'center'});
    },
    seal(c,W,H,t,S){
      const orange='#F4840C',black='#0B0C0D',k=linkIn(linkK(t,LINK.seal,LINK.seal+260)),q=linkStep(linkBoth(linkK(t,LINK.swap+40,LINK.end)),22),shake=linkSnap(linkKnock(t,LINK.seal+260,18),2);
      if(k>=1&&q<=0){c.fillStyle=orange;c.fillRect(0,0,W,H);}
      const face=()=>{c.fillStyle=orange;c.fillRect(0,-30,W,H+60);linkTape(c,0,H/2-34,W,68,30,orange,black);const size=Math.min(H*.22,W*.13);c.fillStyle=black;c.fillRect(0,H/2-size*.72,W,size*1.44);linkTorn(c,S,'DELIVERED',W/2,H/2+size*.04,size,orange,{t,e:t<LINK.seal+420?.7:0,ghost:['#DCDFE0'],wide:W*.94});linkWall(c,S,W*.03,H*.05,W*.28,H*.13,{size:9,color:black,t});linkTag(c,S,'CONTRACT 07 / TRAXUS / NON-REFUNDABLE',W*.97,H*.94,black,{size:11,align:'right'});};
      for(const top of[true,false]){const edge=H/2*k*(1-q);if(edge<=0)continue;c.save();c.beginPath();c.rect(0,top?0:H-edge,W,edge);c.clip();c.translate(0,(top?edge-H/2:H/2-edge)+shake*(top?1:-1));face();c.restore();}
    }
  },
  // A capsule rolls in and is swallowed whole; the mark grows out of the floor; the dose is opened.
  nucal:{
    ground:'#FFFFFF',flat:['#FF0A5A','#120C0F','#FFFFFF','#B8003E'],voc:['KCAL','SEED','DOSE','CROP','HEAD','BATCH','TRUST','MEAL'],
    arrive(c,W,H,t,S){
      const k=linkOut(linkK(t,0,520)),zoom=linkStep(linkIn(linkK(t,500,820)),10),l=H*.6,r=H*.15,turnAt=u=>linkMix(-Math.PI*2.75,-Math.PI/4,u),xAt=u=>linkMix(-l,W/2,u);
      for(let i=4;i>0;i--){const u=Math.max(0,k-i*.07);if(u>0&&u<.98)linkPill(c,xAt(u),H/2,l,r,turnAt(u),'#FF0A5A','#FF0A5A',2);}
      const x=xAt(k),turn=turnAt(k),ox=Math.cos(turn)*-l*.26,oy=Math.sin(turn)*-l*.26,s=1+zoom*24;
      c.save();c.translate(x+ox,H/2+oy);c.scale(s,s);c.translate(-x-ox,-H/2-oy);linkPill(c,x,H/2,l,r,turn,'#FF0A5A','#fff');c.restore();
      if(zoom<.3){if(t>160)linkTag(c,S,'ONE, WITH WATER',W*.5,H*.9,'#FF0A5A',{size:13,align:'center'});return;}
      const gulp=linkStep(linkOut(linkK(t,680,800)),4);linkTorn(c,S,'SWALLOW',W/2,linkMix(H*1.3,H*.54,gulp),H*.3,'#120C0F',{t,e:.5,ghost:['#fff','#B8003E'],wide:W*1.08});linkWall(c,S,W*.03,H*.05,W*.4,H*.12,{size:9,color:'#fff',t,busy:.8});linkBars(c,W*.7,H*.88,W*.27,H*.07,'#fff',6);
    },
    cards:[
      (c,W,H,m,S)=>{
        const pink='#FF0A5A',ink='#120C0F',hot=Math.floor(m/50)*3%10;
        for(let i=0;i<10;i++){const x=W*(.1+.2*(i%5)),y=H*(i<5?.28:.74),r=H*.17,on=i===hot;linkBox(c,x-r*1.1,y-r*1.1,r*2.2,r*2.2,r*.3,ink,1.5);c.strokeStyle=c.fillStyle=pink;c.lineWidth=2;c.beginPath();c.arc(x,y,r,0,7);on?c.fill():c.stroke();linkSprout(c,x,y+r*.62,r*1.05,linkK(m,-60+i*8,120+i*8),on?'#fff':pink);linkTag(c,S,'SEED '+String(i+31),x-r*1.1,y+r*1.28,ink,{size:9});}
        linkCross(c,W/2,H*.51,10,ink,2);
      },
      (c,W,H,m,S)=>{
        c.fillStyle='#FF0A5A';c.fillRect(0,0,W,H);linkTape(c,W*.86,0,W*.14,H,30,'#120C0F','#fff',m*.2);linkTorn(c,S,String(Math.min(2400,Math.round(linkStep(m/170,9)*2400))),W*.03,H*.46,H*.62,'#120C0F',{t:m,e:.14,wide:W*.8,align:'left'});
        linkWord(c,S,'KCAL',W*.03,H*.85,H*.16,'#fff',{align:'left'});linkTag(c,S,'PER HEAD / PER DAY / FOREVER',W*.3,H*.85,'#fff',{size:14});
      },
      (c,W,H,m,S)=>{
        c.strokeStyle='#120C0F';c.lineWidth=8;const z=(m*.14)%1e4;for(let i=0;i<9;i++){const s=H*.14+i*H*.17+z%(H*.17);c.strokeRect(W/2-s*1.05,H/2-s*.62,s*2.1,s*1.24);}
        for(const d of[-1,1])for(const u of[-1,1]){c.beginPath();c.moveTo(W/2+d*H*.2,H/2+u*H*.12);c.lineTo(W/2+d*W*.7,H/2+u*W*.4);c.stroke();}
        c.fillStyle='#fff';c.fillRect(W/2-H*.18,H/2-H*.13,H*.36,H*.26);c.strokeRect(W/2-H*.18,H/2-H*.13,H*.36,H*.26);linkPill(c,W/2,H/2,H*.24,H*.06,-.6+linkStep(m/240,4)*.8,'#FF0A5A','#120C0F');
      },
      (c,W,H,m,S)=>{
        c.fillStyle='#FF0A5A';c.fillRect(0,0,W,H);c.fillStyle='#120C0F';c.fillRect(W*.32,0,W*.36,H);
        for(let i=0;i<5;i++)for(let j=0;j<6;j++){const on=linkHash(i*7+j,Math.floor(m/60))>.82;linkPill(c,W*(.356+i*.072),H*(.09+j*.164),W*.058,H*.036,0,on?'#FF0A5A':'#fff',on?'#fff':'#FF0A5A');}
        linkWord(c,S,'EAT',W*.16,H/2,H*.24,'#120C0F',{max:W*.28});linkWord(c,S,'WELL',W*.84,H/2,H*.24,'#120C0F',{max:W*.28});
      }
    ],
    stage(c,W,H,t,S){
      const pink='#FF0A5A',ink='#120C0F',at=LINK.stage,rise=linkStep(linkOut(linkK(t,at,at+240)),6),floor=H*(1-.16*rise);
      c.fillStyle=pink;c.fillRect(0,0,W,H);linkGrain(c,S,0,0,W,floor,'#F0004F',{density:.35,t,rate:260});
      for(let i=0;i<22;i++){const x=W*(i+.5+(linkHash(i)-.5)*.7)/22,s=H*(.15+linkHash(i,1)*.18);linkSprout(c,x,floor+4,s,linkStep(linkOut(linkK(t,at+60+linkHash(i,2)*380,at+620+linkHash(i,2)*380)),10),i%3?'#B8003E':'#7E0630');}
      c.fillStyle='#fff';c.fillRect(0,floor,W,H-floor);c.fillStyle=ink;c.fillRect(0,floor,W,5);linkBars(c,W*.05,floor+H*.05,W*.3,H*.05,ink,6,linkK(t,at+300,at+900));linkTag(c,S,linkRow(S,9,Math.floor(t/120)+1,40),W*.38,floor+H*.078,ink,{size:10});
      // the mark grows like everything else here
      const cx=W*.28,size=Math.min(H*1.1,W*.52),grow=linkStep(linkBack(linkK(t,at+80,at+560)),12);
      if(grow>0){c.save();c.beginPath();c.rect(0,0,W,floor);c.clip();c.translate(cx,floor);c.scale(1,Math.max(.001,grow));linkLogo(c,S,0,-size*.195,size,ink);c.restore();}
      linkTape(c,0,0,18,floor,14,ink,'#fff',t*.04);
      const named=t>at+260,big=Math.min(H*.12,W*.066);if(named){linkTorn(c,S,'NUCALORIC',W*.055,H*.14,big,'#fff',{t,e:t<at+400?.8:0,ghost:[ink],align:'left'});linkTag(c,S,'MEMBERSHIP  /  DAY 001  /  ONE CAPSULE, WITH WATER',W*.057,H*.14+big*.95,'#fff');}
      // what is in it
      const k=linkStep(linkOut(linkK(t,at+200,at+430)),6),w=Math.min(W*.4,560),x=linkMix(W+20,W*.94-w,k),y=H*.1,hh=H*.64,pad=24;
      c.fillStyle='#fff';c.fillRect(x,y,w,hh);linkBox(c,x-10,y-10,w+20,hh+20,26,'#fff',3);
      const fs=Math.min(H*.07,w*.088);linkWord(c,S,'CONTRACT FACTS',x+pad,y+pad+fs*.5,fs,ink,{align:'left',max:w-pad*2});c.fillStyle=ink;c.fillRect(x+pad,y+pad+fs*1.25,w-pad*2,7);
      [['HUNGER',0],['TRUST',1],['QUESTIONS',0]].forEach(([name,v],i)=>{const yy=y+pad+fs*1.25+26+i*H*.058,u=linkStep(linkK(t,at+500+i*130,at+880+i*130),12),val=Math.round(100*(v?u:1-u));linkTag(c,S,name,x+pad,yy,ink,{size:11});linkTag(c,S,val+'%',x+w-pad,yy,ink,{size:11,align:'right'});for(let j=0;j<16;j++){c.fillStyle=j/16*100<val?(v?pink:ink):'#EFDCE3';c.fillRect(x+w*.4+j*w*.0215,yy-6,w*.016,11);}c.fillStyle=ink;c.fillRect(x+pad,yy+H*.028,w-pad*2,1);});
      linkSay(c,S,t,{x:x+pad,y:y+hh*.53,w:w-pad*2,size:H*.024,ink,plate:pink,on:'#fff'});
    },
    seal(c,W,H,t,S){
      const pink='#FF0A5A',ink='#120C0F',R=Math.hypot(W,H),n=12,band=R/n,q=linkStep(linkIn(linkK(t,LINK.swap+30,LINK.end-30)),18),l=Math.min(W*.4,H*.72),r=l*.22;
      if(t>LINK.seal+380&&q<=0){c.fillStyle=ink;c.fillRect(0,0,W,H);}
      for(const d of[-1,1]){
        c.save();c.translate(W/2,H/2);c.rotate(-Math.PI/4);c.translate(0,d*q*R*.56);c.beginPath();c.rect(-R,d<0?-R:0,R*2,R);c.clip();
        for(let i=0;i<n;i++){const from=LINK.seal+Math.abs(i-n/2)*18,u=linkStep(linkOut(linkK(t,from,from+230)),8),w=R*2*u;c.fillStyle=i%2?ink:'#fff';c.fillRect(i%2?-R:R-w,-R/2+i*band,w,band+1);}
        c.restore();
      }
      if(t>LINK.seal+300)for(const d of[-1,1]){const o=d*q*R*.56*Math.SQRT1_2;c.save();c.translate(W/2+o,H/2+o);c.rotate(Math.PI/4);c.beginPath();c.rect(d<0?-l:0,-l,l,l*2);c.clip();linkPill(c,0,0,l+18,r+9,0,ink,ink);linkPill(c,0,0,l,r,0,pink,'#fff');linkTorn(c,S,'SERVED',0,r*.06,r*.66,ink,{t,e:t<LINK.seal+420?.8:0,ghost:[pink]});c.restore();}
    }
  },
  // Somebody else's connection screen, cut into; sprayed over; a poster ripped off the wall.
  mida:{
    ground:'#0D0A18',flat:['#D8DC5A','#CC8CEC','#0D0A18','#7B68C8'],voc:['NOPE','CH07','LISTEN','LOUD','LEAK','DENIED','HELLO','UNPLUG'],
    arrive(c,W,H,t,S){
      c.fillStyle='#ECEEF0';c.fillRect(0,0,W,H);c.strokeStyle='#C9CDD3';c.lineWidth=4;c.beginPath();c.arc(W/2,H*.44,22,0,7);c.stroke();c.strokeStyle='#4A6FE0';c.beginPath();c.arc(W/2,H*.44,22,t*.008,t*.008+1.6);c.stroke();linkWord(c,S,S.lang==='en'?'Establishing a secure connection…':'正在建立安全连接…',W/2,H*.52,16,'#5A6068',{face:'system-ui,sans-serif',weight:400});
      const k=linkK(t,360,LINK.cards);if(!k)return;
      const f=Math.floor(t/45),n=18;for(let i=0;i<n;i++){const r=linkHash(i,f);if(r>.25+k*.75)continue;const y=H*i/n,h=H/n+1;c.fillStyle=r<.3*k+.06?'#0D0A18':r<.5*k+.1?'#D8DC5A':'#CC8CEC';const x=linkSnap(linkHash(i,f+7)*W*.6*(1-k),8);c.fillRect(x,y,linkSnap(W*(.2+linkHash(i,f+2)*.5+k*.5),8),h*(r<.2?1:.4));if(r<.3*k)linkTag(c,S,linkRow(S,i,f,60),x+10,y+h*.5,'#D8DC5A',{size:11});}
      for(let i=0;i<Math.floor(k*7);i++)HOUSE_FILMS.mida.window(c,S,W*(.06+linkHash(i,21)*.6),H*(.06+linkHash(i,22)*.6),W*.28,H*.24,i);
    },
    window(c,S,x,y,w,h,i){
      x=linkSnap(x,8);y=linkSnap(y,8);c.fillStyle='#0D0A18';c.fillRect(x-4,y-4,w+8,h+8);c.fillStyle='#D8DC5A';c.fillRect(x,y,w,h);c.fillStyle='#0D0A18';c.fillRect(x,y+20,w,3);c.fillStyle='#ECEEF0';c.fillRect(x+w-17,y+4,13,13);linkTag(c,S,['HELLO','DO NOT CLOSE','WHO IS ASKING','READ THIS','LOUDER','THEY HEAR YOU','AGAIN'][i%7],x+8,y+11,'#0D0A18',{size:10,space:1});
      linkWall(c,S,x+10,y+32,w-20,h*.4,{size:9,color:'#0D0A18',seed:i*20,busy:0});c.fillStyle='#0D0A18';c.fillRect(x+10,y+h-28,w*.4,16);c.fillRect(x+w*.5,y+h-28,w*.4,16);linkTag(c,S,'YES',x+18,y+h-20,'#D8DC5A',{size:9});linkTag(c,S,'ALSO YES',x+w*.5+8,y+h-20,'#D8DC5A',{size:9,space:1});
    },
    cards:[
      (c,W,H,m,S)=>{linkGrain(c,S,0,0,W,H,'#5C5E22',{density:.62,t:m,rate:45});linkTorn(c,S,'LOUDER',W/2,H*.52,H*.5,'#D8DC5A',{t:m,e:m<90?.9:.22,ghost:['#7C7F2E','#D8DC5A'],wide:W*.92,rows:13});c.fillStyle='#D8DC5A';for(let i=0;i<8;i++)c.fillRect(linkSnap(linkHash(i,Math.floor(m/45))*W,16),H-linkSnap(8+linkHash(i,3)*26,8),linkSnap(40+linkHash(i,4)*150,16),40);},
      (c,W,H,m,S)=>{c.fillStyle='#1E1840';c.fillRect(0,0,W,H);for(let i=0;i<Math.min(9,1+Math.floor(m/24));i++)HOUSE_FILMS.mida.window(c,S,W*(.02+.094*(i*4%9)+linkHash(i,3)*.04),H*(.06+linkHash(i,4)*.5),W*(.2+linkHash(i,5)*.12),H*(.28+linkHash(i,6)*.12),i);linkLabel(c,S,'NO ONE IS DRIVING',W*.74,H*.06,'#CC8CEC','#0D0A18',12);},
      (c,W,H,m,S)=>{
        for(const x of[.2,.8]){linkInLogo(c,S,W*x,H/2,H*.86,()=>{c.fillStyle='#7B68C8';c.fillRect(0,0,128,128);c.fillStyle='#0D0A18';for(let i=0;i<26;i++)for(let j=0;j<26;j++)if((i+j+Math.floor(m/60))%2)c.fillRect(i*5,j*5,2,2);});}
        c.strokeStyle='#D8DC5A';c.lineWidth=4;c.lineJoin='bevel';const f=Math.floor(m/60);c.beginPath();for(let i=0;i<46;i++){const a=i*1.9+f;c.lineTo(W/2+Math.cos(a)*W*.11*(.5+linkHash(i,f)*.7),H/2+Math.sin(a*1.3)*H*.2*(.4+linkHash(i,f+1)*.7));}c.stroke();
        c.fillStyle='#0D0A18';c.beginPath();c.arc(W/2,H/2,H*.085,0,7);c.fill();c.fillStyle='#D8DC5A';c.beginPath();c.arc(W/2,H/2,H*.05,0,7);c.fill();linkTag(c,S,'CH 07',W/2,H*.9,'#CC8CEC',{size:14,align:'center'});
      },
      (c,W,H,m,S)=>{c.fillStyle='#D8DC5A';c.fillRect(0,0,W,H);linkGrain(c,S,0,0,W,H,'#0D0A18',{density:.42,t:m,rate:45});c.fillStyle='#D8DC5A';c.fillRect(W*.04,H*.24,W*.92,H*.54);linkTorn(c,S,'UNPLUG IT',W/2,H*.52,H*.4,'#0D0A18',{t:m,e:m<90?.9:.3,ghost:['#7B68C8'],wide:W*.86,rows:13});}
    ],
    stage(c,W,H,t,S){
      const yellow='#D8DC5A',lilac='#CC8CEC',ink='#0D0A18',at=LINK.stage,size=Math.min(H*1.04,W*.5),cx=W*.29,cy=H*.47,u=size/128;
      c.fillStyle='#19133A';c.fillRect(0,0,W,H);linkGrain(c,S,0,0,W,H,'#231B4C',{density:.6,t,rate:110});
      const strokes=[[[26,30],[40,44],[64,54],[88,44],[102,30]],[[12,64],[46,65],[40,84],[26,102]],[[116,64],[82,65],[88,84],[102,102]]];
      c.save();c.translate(cx,cy);c.rotate(-.06);c.translate(-cx,-cy);
      strokes.forEach((pts,i)=>{const p=linkStep(linkK(t,at+i*170,at+150+i*170),7);if(!p)return;linkInLogo(c,S,cx,cy,size,()=>{c.strokeStyle=yellow;c.lineWidth=34;c.lineCap='butt';c.setLineDash([140*p,999]);c.beginPath();pts.forEach(([x,y],j)=>j?c.lineTo(x,y):c.moveTo(x,y));c.stroke();});});
      c.fillStyle=yellow;[[30,96,30],[42,74,16],[98,96,38],[87,74,14],[64,54,52],[36,102,12]].forEach(([x,y,l],i)=>{const p=linkStep(linkOut(linkK(t,at+420+i*80,at+1900+i*80)),16);if(p)c.fillRect(cx+(x-64)*u,cy+(y-64)*u,u*1.9,l*p*u);});
      c.restore();
      const slap=(from,text,x,y,s,turn,bg,fg)=>{if(t<from)return;c.save();c.translate(x,y);c.rotate(turn);if(t<from+50)c.scale(1.7,1.7);c.font=`900 ${s}px ${S.display}`;const w=c.measureText(text).width+s*.7;c.fillStyle=bg;c.fillRect(-w/2,-s*.7,w,s*1.4);linkWord(c,S,text,0,s*.05,s,fg);c.restore();};
      // the sheet they pasted over it
      if(t>at+160){c.save();c.fillStyle='#2B2160';c.beginPath();for(let i=0;i<=26;i++)c.lineTo(linkSnap(W*(.52+.5*i/26),8),linkSnap(H*(.1+(linkHash(i,61)-.5)*.05),8)),c.lineTo(linkSnap(W*(.52+.5*(i+1)/26),8),linkSnap(H*(.1+(linkHash(i,61)-.5)*.05),8));for(let i=26;i>=0;i--)c.lineTo(linkSnap(W*(.52+.5*(i+1)/26),8),linkSnap(H*(.8+(linkHash(i,62)-.5)*.05),8)),c.lineTo(linkSnap(W*(.52+.5*i/26),8),linkSnap(H*(.8+(linkHash(i,62)-.5)*.05),8));c.closePath();c.fill();c.clip();linkWord(c,S,'07',W*.85,H*.5,H*.7,'#3A2D7C');c.restore();}
      const x=W*.56;linkTag(c,S,'CH 07  /  YOU ARE NOT SUPPOSED TO SEE THIS',x,H*.18,lilac);if(Math.floor(t/400)%2){c.fillStyle='#FF3B4E';c.fillRect(W*.955,H*.055,12,12);}linkTag(c,S,'REC',W*.945,H*.064,'#EFEAF6',{align:'right'});
      if(t>at+220)linkTorn(c,S,'MIDA',x,H*.33,Math.min(H*.24,W*.12),yellow,{t,e:t<at+420||linkHash(Math.floor(t/130),3)>.86?.6:0,ghost:[lilac,'#7B68C8'],align:'left'});
      c.fillStyle=lilac;c.fillRect(x,H*.47,W*.36*linkStep(linkK(t,at+300,at+560),5),5);
      const slip=linkHash(Math.floor(t/90),1)>.78;linkSay(c,S,t,{x,y:H*.52,w:W*.37,size:H*.027,ink:'#EFEAF6',plate:yellow,on:ink,ghost:slip?[[-6,lilac],[6,'#7B68C8']]:null});
      slap(at+380,'NOPE',W*.43,H*.18,H*.085,.13,lilac,ink);slap(at+620,'> : )',W*.12,H*.82,H*.06,-.16,'#FF8A3D',ink);slap(at+1500,S.lang==='en'?'YOU ARE ON THE LIST':'名单 +1',W*.82,H*.88,H*.05,-.07,yellow,ink);
      if(t>at+1150)HOUSE_FILMS.mida.window(c,S,W*.04,H*.05,W*.17,H*.2,4);
    },
    seal(c,W,H,t,S){
      const n=5,colors=['#D8DC5A','#CC8CEC','#FF8A3D','#D8DC5A','#7B68C8'],ink='#0D0A18';
      [2,0,4,1,3].forEach((i,order)=>{
        const k=linkStep(linkOut(linkK(t,LINK.seal+order*60,LINK.seal+140+order*60)),6),q=linkStep(linkIn(linkK(t,LINK.swap+30+order*55,LINK.swap+380+order*55)),12);if(!k||q>=1)return;
        const d=i%2?1:-1,y0=H*i/n-H*.03,y1=H*(i+1)/n+H*.03,x=linkSnap(d*W*1.2*((1-k)+q),8),cell=W/26,jag=(y,s)=>linkSnap(y+(linkHash(s,i)-.5)*H*.05,8);
        c.save();c.translate(x,0);c.beginPath();for(let s=0;s<=26;s++){const y=jag(y0,s);c.lineTo(s*cell-cell*.5,y);c.lineTo((s+1)*cell-cell*.5,y);}for(let s=26;s>=0;s--){const y=jag(y1,s+40);c.lineTo((s+1)*cell-cell*.5,y);c.lineTo(s*cell-cell*.5,y);}c.closePath();c.fillStyle=colors[i];c.fill();c.clip();
        if(i===0||i===4)linkGrain(c,S,-W*.1,y0-30,W*1.2,y1-y0+60,ink,{density:.3,t:i*400+(t<LINK.swap?t:0),rate:80});
        c.translate(W/2+linkSnap((linkHash(i,77)-.5)*W*.07,8),H/2);c.scale(1,H*.62/(W*.16));linkWord(c,S,'HIJACKED',0,W*.008,W*.3,ink,{max:W*.92});c.restore();
      });
    }
  },
  // Jaws close on the page; a ring is lit in the dark; they close again in red and an eye opens.
  arachne:{
    ground:'#100D0D',flat:['#FF1A1F','#100D0D','#F3E9E6','#8C1014'],voc:['THREAD','RITE','RETURN','SHELL','VIGIL','OFFER','NAME','HOOK'],
    arrive(c,W,H,t,S){
      const N=18,tooth=W/N/34*71,k=linkStep(linkIn(linkK(t,0,440)),14),edge=linkMix(-tooth,H/2+10,k);
      linkJaw(c,S,W,H,edge,N,'#100D0D','#FF1A1F',false);linkJaw(c,S,W,H,edge,N,'#100D0D','#FF1A1F',true);
      if(t>440){c.fillStyle='#100D0D';c.fillRect(0,0,W,H);const u=linkStep(linkK(t,460,LINK.cards-60),9);c.fillStyle='#FF1A1F';c.fillRect(W/2-W*.5*u,H/2-2,W*u,4);for(let i=0;i<Math.floor(u*13);i++)linkOrnament(c,S,W*(.04+i*.0767),H/2,H*.07,'#FF1A1F',4,Math.PI/4);linkTag(c,S,linkRow(S,3,Math.floor(t/70)+1,44),W/2,H*.6,'#8C1014',{size:11,align:'center'});}
    },
    cards:[
      (c,W,H,m,S)=>{for(let i=0;i<9;i++)for(let j=0;j<5;j++){const on=linkHash(i*5+j,Math.floor(m/60))>.12;linkOrnament(c,S,W*(i+.5)/9,H*(j+.5)/5,H*.17,on?'#FF1A1F':'#F3E9E6',4,(i+j)%2?Math.PI/4:0);}},
      (c,W,H,m,S)=>{
        linkLogo(c,S,W*.2,H*.5,H*1.15,'#FF1A1F');linkOrnament(c,S,W*.56,H*.5,H*.62,'#FF1A1F',8,linkStep(m/240,5)*.4);c.fillStyle='#100D0D';c.beginPath();c.arc(W*.56,H*.5,H*.12,0,7);c.fill();linkOrnament(c,S,W*.56,H*.5,H*.2,'#F3E9E6',4);
        c.fillStyle='#FF1A1F';for(let i=0;i<4;i++)for(let j=0;j<5;j++){const r=linkHash(i,j);c.fillRect(W*(.76+i*.06),H*(.08+j*.18),W*(r<.4?.05:.02),H*(r<.7?.15:.06));if(r<.6)c.fillRect(W*(.76+i*.06),H*(.08+j*.18),W*.05,H*.04);}
      },
      (c,W,H,m,S)=>{
        const blob=(x,y,r,s)=>{c.beginPath();for(let i=0;i<=80;i++){const a=i/80*Math.PI*2,d=r*(1+.2*Math.sin(a*3+s)+.11*Math.sin(a*5-s*2)+.05*Math.sin(a*9+s));c.lineTo(x+Math.cos(a)*d*1.5,y+Math.sin(a)*d);}c.closePath();c.fill();};
        c.fillStyle='#FF1A1F';c.fillRect(0,0,W,H);for(let i=17;i>0;i--){c.fillStyle=i%2?'#100D0D':'#FF1A1F';blob(W*.3,H*.56,(i-linkStep(m/240,6)*.9)*H*.075,1+i*.11);}for(let i=6;i>0;i--){c.fillStyle=i%2?'#100D0D':'#FF1A1F';blob(W*.82,H*.3,i*H*.06,4+i*.2);}
      },
      (c,W,H,m,S)=>{
        c.fillStyle='#FF1A1F';c.fillRect(0,0,W,H);c.fillStyle='#100D0D';for(const y of[.1,.84])c.fillRect(W*.04,H*y,W*.92,H*.06);c.fillStyle='#FF1A1F';for(let i=0;i<24;i++)for(const y of[.13,.87]){c.save();c.translate(W*(.06+i*.0385),H*y);c.rotate(Math.PI/4);c.fillRect(-5,-5,10,10);c.restore();}
        for(const x of[.13,.87])linkOrnament(c,S,W*x,H*.5,H*.4,'#100D0D',4);linkTorn(c,S,'NO ONE IS LOST',W/2,H*.49,H*.2,'#100D0D',{t:m,e:m<110?.6:0,wide:W*.46,face:S.serif,weight:400});linkTag(c,S,linkRow(S,8,Math.floor(m/60)+1,46),W/2,H*.66,'#100D0D',{size:11,align:'center'});
      }
    ],
    stage(c,W,H,t,S){
      const red='#FF1A1F',black='#100D0D',bone='#F3E9E6',cx=W/2,at=LINK.stage,N=18,toothH=W/N/34*71;
      c.fillStyle=black;c.fillRect(0,0,W,H);
      const beats=[at+480,at+1100,at+1720,at+2300],beat=beats.reduce((v,b)=>v+(t>b?Math.exp((b-t)/150):0),0),cy=H*.35,rad=H*.2,lit=linkStep(linkK(t,at,at+430),26);
      // what is hung up in the dark
      for(let i=0;i<40;i++){const x=linkSnap(W*(i+.5)/40,4),l=linkSnap(H*(.1+Math.pow(Math.abs(x/W-.5)*2,1.4)*.7)*(.7+linkHash(i,1)*.5),6),k=linkStep(linkOut(linkK(t,at+linkHash(i,2)*300,at+600+linkHash(i,2)*500)),12);if(!k)continue;c.fillStyle=linkHash(i,3)>.5?red:'#8C1014';c.fillRect(x,0,linkHash(i,4)>.8?2:1,l*k);c.save();c.translate(x+.5,l*k);c.rotate(Math.PI/4);c.fillRect(-3.5,-3.5,7,7);c.restore();}
      for(const d of[-1,1])for(let i=0;i<5;i++)for(let j=0;j<6;j++){if(linkHash(i*6+j,d+3)>linkK(t,at+200,at+900))continue;c.fillStyle=linkHash(i+j*7,Math.floor(t/160)+d)>.9?bone:red;const x=cx+d*(W*.19+i*W*.028),y=H*(.14+j*.075);c.beginPath();c.moveTo(x-6,y);c.lineTo(x,y-3.5);c.lineTo(x+6,y);c.lineTo(x,y+3.5);c.closePath();c.fill();}
      // rings off the beat
      for(const b of beats){const u=linkStep(linkK(t,b,b+420),9);if(u>0&&u<1){c.strokeStyle=u<.5?red:'#8C1014';c.lineWidth=linkMix(7,1,u);c.beginPath();c.arc(cx,cy,rad*(1.35+u*1.5),0,7);c.stroke();}}
      c.fillStyle=black;c.beginPath();c.arc(cx,cy,rad*1.34,0,7);c.fill();
      const teeth=26,turn=linkStep(t/5000,120)*Math.PI*2*.2;c.fillStyle=bone;for(let i=0;i<teeth;i++){if(i/teeth>lit)break;c.save();c.translate(cx,cy);c.rotate(i/teeth*Math.PI*2+turn);c.translate(0,-rad*.97);c.scale(1,-1);const s=rad*.0052;c.scale(s,s);c.translate(-26,-35);c.fill(S.fang);c.restore();}
      c.strokeStyle=bone;c.lineWidth=rad*.07;c.beginPath();c.arc(cx,cy,rad*.9,-Math.PI/2,-Math.PI/2+Math.PI*2*lit);c.stroke();
      if(t>at+430)linkLogo(c,S,cx,cy,rad*(beat>.4?1.25:1.15),beat>.75?bone:red);
      const peek=linkMix(-toothH,-toothH*.55,linkStep(linkOut(linkK(t,at+200,at+500)),5))+linkSnap(beat*6,2);linkJaw(c,S,W,H,peek,N,red,red,false);linkJaw(c,S,W,H,peek,N,red,red,true);
      if(t>at+500)linkTorn(c,S,'ARACHNE',cx,H*.675,Math.min(H*.05,W*.03),bone,{t,e:t<at+640?.7:0,ghost:[red],face:S.serif,weight:400,space:Math.min(W*.016,18)});
      linkSay(c,S,t,{x:W*.18,y:H*.725,w:W*.64,size:H*.028,ink:bone,plate:red,on:black,face:S.serif,align:'center'});
    },
    seal(c,W,H,t,S){
      const red='#FF1A1F',black='#100D0D',N=18,toothH=W/N/34*71,k=linkStep(linkIn(linkK(t,LINK.seal,LINK.seal+300)),12),q=linkStep(linkIn(linkK(t,LINK.swap+30,LINK.end)),20),edge=linkMix(-toothH*.5,H/2+10,k);
      if(t<LINK.seal+300){linkJaw(c,S,W,H,edge,N,red,red,false);linkJaw(c,S,W,H,edge,N,red,red,true);return;}
      c.fillStyle=red;c.fillRect(0,0,W,H);c.fillStyle='#E3151A';const w=W/22,s=w/34;for(let r=0;r<Math.ceil(H/(71*s))+1;r++)for(let i=0;i<23;i++){c.save();c.translate((i+(r%2?.5:0))*w,r*76*s-10);c.scale(s,s);c.translate(-14,-35);c.fill(S.fang);c.restore();}
      linkTorn(c,S,'REBORN',W/2,H/2,H*.3,black,{t,e:t<LINK.seal+430?.8:0,ghost:['#F3E9E6'],wide:W*.98,face:S.serif,weight:700});
      linkTag(c,S,'CONTRACT 07 / ARACHNE / IN THIS LIFE AND THE NEXT',W/2,H*.93,black,{size:11,align:'center'});
      if(q>0){const a=linkMix(W*.12,W*1.5,q),b=linkMix(0,H*2.4,q),eye=(x,y)=>{c.beginPath();c.moveTo(W/2-x,H/2);c.quadraticCurveTo(W/2,H/2-y,W/2+x,H/2);c.quadraticCurveTo(W/2,H/2+y,W/2-x,H/2);c.closePath();};c.fillStyle=black;eye(a*1.12+14,b*1.12+30);c.fill();c.save();c.globalCompositeOperation='destination-out';eye(a,b);c.fill();c.restore();}
    }
  },
  // The page is woven over; a flower is embroidered; the cloth parts in the shape of one.
  seki:{
    ground:'#A898E8',flat:['#98D8C4','#6C5AD0','#E6E1F7','#1C1830'],voc:['SHELL','GRAFT','THREAD','SYNC','TENSION','BLOOM','FIT','SKIN'],
    arrive(c,W,H,t,S){
      const n=64,w=W/n;for(let i=0;i<n;i++){const far=Math.abs(i/n-.5)*2,k=linkStep(linkBoth(linkK(t,far*280,far*280+340)),10);if(!k)continue;const h=H*k;c.fillStyle=i%7===3?'#6C5AD0':i%7===5?'#98D8C4':i%2?'#E6E1F7':'#A898E8';c.fillRect(i*w,i%2?H-h:0,w+.6,h);}
      const m=22;for(let i=0;i<m;i++){const k=linkStep(linkOut(linkK(t,470+i*8,680+i*8)),8);if(!k)continue;c.fillStyle=i%4===1?'#98D8C4':'#E6E1F7';c.fillRect(i%2?W-W*k:0,H*(i+.3)/m,W*k,H/m*.4);}
      if(t>520)linkTag(c,S,'TENSION '+(linkK(t,520,LINK.cards)*98.2).toFixed(1),W/2,H/2,'#1C1830',{size:14,align:'center'});
    },
    cards:[
      (c,W,H,m,S)=>{const f=Math.floor(m/34);const z=W*.86,n=14,b=z/n;for(let i=0;i<n;i++)for(let j=4;j<10;j++){if(linkHash(i*8+j,5)>m/130)continue;const x=W/2-z/2+i*b,y=H/2-z/2+j*b;c.save();c.beginPath();c.rect(x,y,b+.5,b+.5);c.clip();if(linkHash(i*8+j,f)>.93){c.fillStyle='#6C5AD0';c.fillRect(x,y,b,b);}linkLogo(c,S,W/2,H/2,z,linkHash(i*8+j,f)>.85?'#E6E1F7':'#98D8C4');c.restore();}linkWall(c,S,W*.03,H*.06,W*.2,H*.2,{size:9,color:'#6C5AD0',t:m});linkWall(c,S,W*.77,H*.76,W*.2,H*.18,{size:9,color:'#6C5AD0',t:m,seed:50});},
      (c,W,H,m,S)=>{c.fillStyle='#98D8C4';c.fillRect(0,0,W,H);linkStitched(c,W*.82,H*.52,H*.62,16,['#E6E1F7','#A898E8','#6C5AD0'],linkK(m,0,150));linkTorn(c,S,'MK.04',W*.03,H*.64,H*.5,'#6C5AD0',{t:m,e:m<100?.8:.1,ghost:['#E6E1F7'],wide:W*.62,align:'left'});linkTag(c,S,'SECOND SKIN  /  FIRST FITTING',W*.035,H*.14,'#1C1830',{size:14});linkCross(c,W*.62,H*.16,12,'#6C5AD0',2);},
      (c,W,H,m,S)=>{
        c.fillStyle='#E9E7EE';c.fillRect(0,0,W,H);const on=Math.floor(m/48)%5;
        for(let i=0;i<5;i++){const x=W*(.41+i*.123),y=H*.42,s=W*.05;if(i===on){c.fillStyle='#98D8C4';c.fillRect(x-s*1.1,y-s*1.5,s*2.2,s*3);}linkBox(c,x-s*1.1,y-s*1.5,s*2.2,s*3,12,'#1C1830',1.5);linkRose(c,x,y,s*(.2+.2*i),8,i*.2,.08*i);c.fillStyle=i===on?'#6C5AD0':'#A898E8';c.fill();linkTag(c,S,'DAY '+String(i*7+1).padStart(2,'0'),x-s*1.1,y+s*1.9,'#1C1830',{size:10});}
        c.fillStyle='#A898E8';c.fillRect(W*.04,H*.1,W*.26,H*.2);linkLogo(c,S,W*.1,H*.2,H*.17,'#1C1830');linkWall(c,S,W*.16,H*.13,W*.13,H*.15,{size:8,color:'#1C1830',t:m});c.fillStyle='#98D8C4';c.fillRect(W*.04,H*.3,W*.26,H*.07);linkTag(c,S,'SPECIMEN / SHELL_04',W*.05,H*.336,'#1C1830',{size:12});linkWall(c,S,W*.04,H*.42,W*.26,H*.46,{size:9,color:'#6C5AD0',hot:'#98D8C4',t:m,seed:30});linkBars(c,W*.36,H*.85,W*.58,H*.06,'#1C1830',4);
      },
      (c,W,H,m,S)=>{c.fillStyle='#6C5AD0';c.fillRect(0,0,W,H);linkStitched(c,W/2,H/2,W*.62,22,['#98D8C4','#E6E1F7','#A898E8','#8F80DC'],.25+linkK(m,0,170)*.75,12);linkTag(c,S,linkRow(S,2,Math.floor(m/60)+1,30),W/2,H*.95,'#E6E1F7',{size:11,align:'center'});}
    ],
    stage(c,W,H,t,S){
      const paper='#E6E1F7',violet='#6C5AD0',mint='#98D8C4',ink='#1C1830',at=LINK.stage,cx=W*.71,cy=H*.5,R=Math.min(H*.49,W*.3);let tip=null;
      c.fillStyle=paper;c.fillRect(0,0,W,H);c.fillStyle='#D9D2F1';for(let x=0;x<W;x+=24)for(let y=0;y<H;y+=24)c.fillRect(x-3,y,7,1),c.fillRect(x,y-3,1,7);
      // counted out from the middle, cell by cell; some of them will not settle
      const grow=linkK(t,at+20,at+980),cell=Math.max(9,Math.round(R/25)),m=Math.ceil(R/cell),f=Math.floor(t/90),bands=[paper,mint,mint,'#A898E8','#A898E8',violet,violet];
      for(let y=-m;y<=m;y++)for(let x=-m;x<=m;x++){
        const a=Math.atan2(y,x),d=Math.hypot(x,y)*cell/R,reach=.66+.34*Math.abs(Math.cos(a*4)),u=d/reach,n=(y+m)*101+x+m;
        if(u>1||u<.3||u*.72+linkHash(n,7)*.28>grow)continue;
        const inner=.7+.3*Math.abs(Math.sin(a*4)),band=Math.min(6,Math.floor(u/(u<.8?inner:1)*7)),fresh=grow<1&&u*.72+linkHash(n,7)*.28>grow-.07;
        c.fillStyle=fresh?ink:grow>=1&&linkHash(n,f)>.994?mint:bands[Math.min(band,6)];c.fillRect(cx+x*cell-cell/2+1,cy+y*cell-cell/2+1,cell-2,cell-2);
      }
      if(grow<1){const a=grow*Math.PI*9,r=R*grow*.9;tip=[cx+Math.cos(a)*r,cy+Math.sin(a)*r];}
      c.strokeStyle='#A898E8';c.lineWidth=1;for(const r of[.27,.5,.75,1]){c.beginPath();c.arc(cx,cy,R*r,-Math.PI/2,-Math.PI/2+Math.PI*2*linkStep(linkK(t,at,at+420),24));c.stroke();}linkBox(c,cx-R,cy-R,R*2,R*2,18,ink,1.5);
      if(t>at+560)linkLogo(c,S,cx,cy,R*.5,t<at+640?ink:violet);
      if(tip){c.strokeStyle=violet;c.lineWidth=2;c.beginPath();c.moveTo(W+20,H*.06);c.lineTo(tip[0]+60,H*.06);c.lineTo(tip[0],tip[1]);c.stroke();linkCross(c,tip[0],tip[1],14,ink,2);linkTag(c,S,Math.round(tip[0])+' / '+Math.round(tip[1]),tip[0]+20,tip[1]+14,ink,{size:9});}
      const x=W*.07,w=W*.31,y=H*.24;
      linkTorn(c,S,'Sekiguchi Genetics',x,y,Math.min(H*.07,W*.038),ink,{t,e:t<at+160?.7:0,ghost:[mint],face:S.serif,weight:400,align:'left',max:W*.36});
      c.fillStyle=violet;for(let i=0;i<24;i++)if(i/24<linkK(t,at+100,at+600))c.fillRect(x+i*w/24,y+H*.06,w/24*.6,3);
      linkTag(c,S,'SHELL FITTING  /  TENSION '+(98.2*linkK(t,at+100,at+1000)).toFixed(1)+'%',x,y+H*.1,violet);
      linkSay(c,S,t,{x,y:y+H*.16,w,size:H*.028,ink,plate:violet,on:'#fff',face:S.serif});
      linkWall(c,S,x,H*.8,w,H*.1,{size:9,color:'#A898E8',hot:mint,t,seed:70});
    },
    seal(c,W,H,t,S){
      const N=18,h=H/N,q=linkStep(linkIn(linkK(t,LINK.swap+30,LINK.end)),20);
      if(t>LINK.seal+400&&q<=0){c.fillStyle='#6C5AD0';c.fillRect(0,0,W,H);}
      for(let i=0;i<N;i++){const k=linkStep(linkOut(linkK(t,LINK.seal+i/N*230,LINK.seal+i/N*230+150)),8);if(!k)continue;c.save();c.beginPath();c.rect(i%2?W-W*k:0,i*h,W*k,h+1);c.clip();c.fillStyle=S.stitch(c,'#6C5AD0','#7565D6');c.fillRect(0,i*h,W,h+1);c.restore();}
      if(t>LINK.seal+300){linkTorn(c,S,'Grown.',W/2,H/2,H*.34,'#98D8C4',{t,e:t<LINK.seal+430?.8:0,ghost:['#E6E1F7','#1C1830'],wide:W*.9,face:S.serif,weight:400});linkTag(c,S,'CONTRACT 07 / SEKIGUCHI GENETICS / FIRST FITTING',W/2,H*.93,'#E6E1F7',{size:11,align:'center'});}
      if(q>0){const r=Math.hypot(W,H)*.9*q,turn=q*.7;c.fillStyle='#98D8C4';linkRose(c,W/2,H/2,r+12,8,turn);c.fill();c.save();c.globalCompositeOperation='destination-out';linkRose(c,W/2,H/2,r,8,turn);c.fill();c.restore();}
    }
  },
  // A file is put in front of you; you are read; it is stamped and closed.
  uesc:{
    ground:'#D3DAF7',flat:['#1B2A8C','#D6202E','#D3DAF7','#0B1440'],voc:['FILE','ORDER','ZONE','NOTICE','COMPLY','LEVEL','CASE','SEAL'],
    arrive(c,W,H,t,S){
      const k=linkStep(linkOut(linkK(t,0,420)),9),bar=H*.055;c.save();c.translate(0,H*(1-k));c.fillStyle='#D3DAF7';c.fillRect(0,0,W,H);c.fillStyle='#0B1440';c.fillRect(0,0,W,bar);linkTag(c,S,'UNIFIED EARTH SPACE COUNCIL  /  NOTICE OF JURISDICTION',W/2,bar/2+1,'#fff',{align:'center',space:3});
      for(let i=0;i<14;i++){const u=linkStep(linkK(t,260+i*30,420+i*30),6);if(!u)continue;c.fillStyle=i%5===4?'#D6202E':'#0B1440';c.fillRect(W*.08,H*(.16+i*.056),W*(.3+.5*linkHash(i,3))*u,H*.026);}c.restore();
    },
    cards:[
      (c,W,H,m,S)=>{c.fillStyle='#1B2A8C';c.fillRect(0,0,W,H);linkLogo(c,S,W*.27,H*.2,W*.5,'#D3DAF7');linkWall(c,S,W*.03,H*.42,W*.6,H*.54,{size:13,color:'#D3DAF7',t:m,busy:.1,seed:Math.floor(m/60)});c.fillStyle='#D3DAF7';c.fillRect(W*.7,H*.42,W*.26,H*.5);linkBars(c,W*.72,H*.78,W*.22,H*.1,'#0B1440',3);linkWord(c,S,'07',W*.83,H*.58,H*.24,'#0B1440');},
      (c,W,H,m,S)=>{c.strokeStyle='#1B2A8C';c.lineWidth=1.5;const f=Math.floor(m/60);for(let i=0;i<10;i++)for(let j=0;j<7;j++){const x=W*i/10,y=H*j/7,hot=linkHash(i*7+j,f)>.9;c.fillStyle=hot?'#D6202E':linkHash(i*7+j,2)>.86?'#0B1440':'#D3DAF7';c.fillRect(x,y,W/10,H/7);c.strokeRect(x,y,W/10,H/7);linkTag(c,S,linkCode(i*7+j+(hot?f:0),4),x+W*.05,y+H/14,hot||linkHash(i*7+j,2)>.86?'#fff':'#0B1440',{size:15,align:'center'});}},
      (c,W,H,m,S)=>{c.fillStyle='#D6202E';c.fillRect(0,0,W,H);linkTorn(c,S,'NOTICE',W/2,H*.5,H*.6,'#fff',{t:m,e:m<100?.8:.08,ghost:['#0B1440'],wide:W*1.02});linkTag(c,S,'THIS CONVERSATION WAS ALWAYS BEING RECORDED',W/2,H*.9,'#fff',{size:13,align:'center'});},
      (c,W,H,m,S)=>{c.fillStyle='#0B1440';c.fillRect(0,0,W,H);c.strokeStyle='#4A5AC0';c.lineWidth=1.5;for(let i=1;i<9;i++){c.beginPath();c.arc(W*.5,H*.5,H*.13*i,0,7);c.stroke();}c.fillStyle='#4A5AC0';c.fillRect(0,H/2-1,W,2);c.fillRect(W/2-1,0,2,H);const x=W*(.5+.3*Math.cos(Math.floor(m/60)*2.1)),y=H*(.5+.3*Math.sin(Math.floor(m/60)*1.7));linkBox(c,x-60,y-44,120,88,18,'#D6202E',3);linkLabel(c,S,'SUBJECT',x-60,y-70,'#D6202E','#fff',12);linkWall(c,S,W*.03,H*.06,W*.22,H*.3,{size:9,color:'#8E9BEA',t:m});}
    ],
    stage(c,W,H,t,S){
      const navy='#0B1440',blue='#1B2A8C',red='#D6202E',at=LINK.stage;
      c.fillStyle='#D3DAF7';c.fillRect(0,0,W,H);c.fillStyle='#C6CFF3';for(let y=0;y<H;y+=8)c.fillRect(0,y,W,1);
      const cx=W*.29,cy=H*.5,R=Math.min(H*.43,W*.25);
      for(let i=0;i<5;i++){const k=linkStep(linkOut(linkK(t,at+i*60,at+320+i*60)),14);if(!k)continue;c.strokeStyle=i===4?blue:'#8C99DE';c.lineWidth=i===4?3:1;c.beginPath();c.arc(cx,cy,R*(i+1)/5,-Math.PI/2,-Math.PI/2+Math.PI*2*k);c.stroke();}
      c.strokeStyle='#6B79CC';c.lineWidth=1;const tick=Math.round(72*linkK(t,at+200,at+520));for(let i=0;i<tick;i++){const a=i/72*Math.PI*2,l=i%6?6:14;c.beginPath();c.moveTo(cx+Math.cos(a)*(R+6),cy+Math.sin(a)*(R+6));c.lineTo(cx+Math.cos(a)*(R+6+l),cy+Math.sin(a)*(R+6+l));c.stroke();}
      const a=linkSnap(t*.0021,.09);c.fillStyle='#B4BFEF';c.beginPath();c.moveTo(cx,cy);c.arc(cx,cy,R,a-.8,a);c.closePath();c.fill();c.strokeStyle=blue;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R);c.stroke();
      const lg=linkStep(linkK(t,at+200,at+480),6);if(lg){c.save();c.beginPath();c.rect(cx-R*1.4,0,R*2.8*lg,H);c.clip();linkLogo(c,S,cx,cy,R*2.05,navy);c.restore();}
      const lock=t>at+700,snap=linkStep(linkOut(linkK(t,at+700,at+860)),4),hunt=lock?[cx,cy]:[cx+linkSnap(Math.sin(t*.011)*R*.8,12),cy+linkSnap(Math.cos(t*.0083)*R*.7,12)],w0=linkMix(R*.34,R*2.16,snap),h0=linkMix(R*.34,R*.66,snap);linkBox(c,hunt[0]-w0/2,hunt[1]-h0/2,w0,h0,R*.09,red,3);
      const x=W*.57,w=W*.36;
      [['SUBJECT',.62],['ORIGIN',.4],['INTENT',.78],['DEBTS',.3]].forEach(([name,l],i)=>{const y=H*.13+i*H*.066;if(t<at+80+i*90)return;linkTag(c,S,name,x,y,blue,{size:11});c.fillStyle=navy;c.fillRect(x+w*.27,y-H*.016,w*.73*l*linkStep(linkK(t,at+160+i*90,at+460+i*90),7),H*.032);c.fillStyle='#8C99DE';c.fillRect(x,y+H*.033,w,1);});
      const fine=t>at+1500;if(t>at+500&&(fine||Math.floor(t/200)%2)){linkTag(c,S,'STATUS',x,H*.13+4*H*.066,blue,{size:11});linkLabel(c,S,fine?'COOPERATIVE':'UNDER REVIEW',x+w*.27,H*.13+3.85*H*.066,red,'#fff',13);}
      linkSay(c,S,t,{x,y:H*.52,w,size:H*.027,ink:navy,plate:blue,on:'#fff',weight:500});
      linkWall(c,S,x,H*.86,w,H*.07,{size:9,color:'#6B79CC',t});
    },
    seal(c,W,H,t,S){
      const navy='#0B1440',paper='#D3DAF7',red='#D6202E';
      if(t<LINK.seal+500){const s=Math.min(H*.26,W*.15),z=t<LINK.seal+90?1.7:1;c.save();c.translate(W/2,H/2+linkSnap(linkKnock(t,LINK.seal+90,14),2));c.rotate(-.12);c.scale(z,z);c.font=`900 ${s}px ${S.display}`;const w=c.measureText('FILED').width+s*.9;c.fillStyle=paper;c.fillRect(-w/2,-s*.85,w,s*1.7);c.strokeStyle=red;c.lineWidth=s*.08;c.strokeRect(-w/2,-s*.85,w,s*1.7);linkTorn(c,S,'FILED',0,s*.05,s,red,{t,e:t<LINK.seal+200?.6:0,ghost:[navy]});c.restore();}
      const shut=linkStep(linkBoth(linkK(t,LINK.seal+220,LINK.seal+470)),10),open=linkStep(linkBoth(linkK(t,LINK.swap+40,LINK.end)),18),leaf=W/2*(t<LINK.swap+40?shut:1-open);
      if(leaf>0)for(const d of[0,1]){c.save();c.translate(d?W-leaf:leaf-W/2,0);c.beginPath();c.rect(0,0,W/2+1,H);c.clip();c.fillStyle=navy;c.fillRect(0,0,W/2+1,H);c.fillStyle=d?red:paper;c.fillRect(d?0:W/2-8,0,8,H);linkLogo(c,S,d?0:W/2,H/2,W*.9,paper);linkTag(c,S,d?'DO NOT DISCUSS':'CASE CLOSED',d?W/2-34:34,H-40,paper,{align:d?'right':'left'});linkWall(c,S,d?W*.28:W*.03,H*.06,W*.18,H*.12,{size:9,color:'#4A5AC0',t,seed:d*30});c.restore();}
    }
  }
};
