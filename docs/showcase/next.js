/* Fictional documentation host. Production CSS, placement, identity colors,
   digit renderer and mask controller are loaded from the built plugin. */
(() => {
  const core=window.showcaseCore,html=document.documentElement,$=s=>document.querySelector(s);
  const names=['Design Studio','Motion Lab','Prototype','Type Archive','Signal Notes','Release Kit'];
  const conversations=['界面结构草图','颜色与排版实验','本地预览记录'];
  const palettes={acid:core.PALETTE_PRESETS.acid,orange:core.PALETTE_PRESETS.orange,polar:core.PALETTE_PRESETS.polar};
  let faction=null,contractPick=null,mode='night',palette='acid',style='next',active=2,flyout,dialog,menu,drawerTransition,preview=null,thin;
  const controller=core.createAcceptedMotionController(()=>html.dataset.industrialMotion);
  $('[data-wordmark]').innerHTML=core.MASTHEAD;
  document.querySelectorAll('[data-symbol]').forEach(n=>n.innerHTML=core.SYMBOL);
  document.querySelectorAll('[data-hud-icon]').forEach(n=>n.innerHTML=core.HUD_ICONS[n.dataset.hudIcon]);
  function setPalette(next=palette,nextMode=mode){
    palette=next;mode=nextMode;
    // Mirrors client.js: the current workspace (or the hovered one) takes over the acid accent;
    // under contract the faction owns the palette and its own day or night.
    const accent=preview??core.IDENTITY_COLORS[active];
    if(faction)mode=core.factionMode(faction);
    const scheme=faction?core.makeScheme(mode,core.factionPalettes(faction)[mode]):core.makeScheme(mode,{...palettes[palette][mode],accent});
    if(faction)html.dataset.acidFaction=faction;else delete html.dataset.acidFaction;
    syncContractUi();
    for(const [key,value] of Object.entries({...scheme.tokens,...scheme.variables}))html.style.setProperty(key,value);
    html.dataset.industrialMode=mode;html.style.colorScheme=mode==='night'?'dark':'light';
    document.querySelectorAll('[data-mode]').forEach(n=>n.setAttribute('aria-pressed',String(n.dataset.mode===mode)));
  }
  function setWorkspace(index){
    active=index;const color=slabColor(index);
    html.style.setProperty('--acid-ws-context',color);html.style.setProperty('--acid-ws-context-fore',core.foreground(color));
    $('.acid-context').dataset.acidIdentity=color;
    core.paintDigits($('#workspace-index'),String(index+1).padStart(3,'0'));
    $('#workspace-name').textContent=names[index];$('[data-workspace-name]').textContent=names[index];
    $('.demo-session-heading>span').textContent='WORKSPACE / '+String(index+1).padStart(3,'0');
    document.querySelectorAll('.GAkraW_groupSection').forEach((group,i)=>group.toggleAttribute('data-acid-ws-active',i===active));
    setPalette();renderThin();renderHud();
  }
  let previewIndex=null;
  // Mirrors Masthead: under contract the faction colour takes the slab; strips keep their own.
  const wsColor=index=>faction?core.factionRamp(faction)[index%10]:core.IDENTITY_COLORS[index];
  const slabColor=index=>faction?core.FACTIONS[faction].palette.accent:core.IDENTITY_COLORS[index];
  // Mirrors Masthead: 01 is 配色盘 or 选择合约, and the faction mark takes the corner symbol's place.
  function syncContractUi(){
    $('[data-palette-icon]').innerHTML=faction?core.factionLogoSvg(faction,'acid-faction-logo'):core.HUD_ICONS.palette;$('[data-palette-key]').textContent=faction?'选择合约':'配色盘';
    $('[data-palette]').toggleAttribute('data-acid-contract',!!faction);
    document.querySelectorAll('[data-contract]').forEach(n=>n.setAttribute('aria-pressed',String(!!faction)));
    document.querySelectorAll('[data-mode]').forEach(n=>n.setAttribute('aria-pressed',String(!faction&&n.dataset.mode===mode)));
    const brand=$('.acid-brand-symbol');brand.classList.toggle('acid-brand-faction',!!faction);
    const hero=$('.demo-center h1>svg'),headline=$('.demo-center h1>span');hero.classList.toggle('acid-hero-faction',!!faction);
    if(faction){hero.setAttribute('viewBox',core.FACTIONS[faction].view||'0 0 128 128');hero.innerHTML=`<path d="${core.FACTIONS[faction].logo}"/>`;headline.textContent=core.FACTIONS[faction].slogan.zh;}else{hero.setAttribute('viewBox','0 0 96 96');hero.innerHTML=core.SYMBOL;headline.textContent='探索未至之境';}
    if(faction){brand.setAttribute('viewBox',core.FACTIONS[faction].view||'0 0 128 128');brand.innerHTML=`<path d="${core.FACTIONS[faction].logo}"/>`;}else{brand.setAttribute('viewBox','0 0 96 96');brand.innerHTML=core.SYMBOL;}
  }
  // Mirrors the identity lock: strips are re-dealt from the faction ramp (or back to the custom set).
  // Mirrors HouseLayer: the contract's fixed overlay; the demo always has an agent at work.
  function syncHouse(){
    document.querySelector('.acid-house')?.remove();if(!faction)return;
    const house=element('div',{className:'acid-house','data-faction':faction,'data-name':core.FACTIONS[faction].name,'aria-hidden':'true'});house.innerHTML=core.houseMarkup(faction);document.body.append(house);
  }
  core.createFactionGround({getMotion:()=>html.dataset.industrialMotion||'full'});
  const houseLine=core.createHouseLine({getMotion:()=>html.dataset.industrialMotion||'full'});
  html.setAttribute('data-acid-busy','');
  document.addEventListener('click',event=>{if(faction&&event.target.closest('.GRgSLq_primary'))core.factionPulse({getMotion:()=>html.dataset.industrialMotion||'full'});},true);
  function setFaction(key){faction=key&&core.FACTIONS[key]?key:null;syncHouse();document.querySelectorAll('.GAkraW_groupSection[data-demo-index]').forEach(g=>g.style.setProperty('--acid-ws-id',wsColor(+g.dataset.demoIndex)));setWorkspace(active);renderList();}
  // Mirrors ContractPanel (src/faction.js) with the documentation DOM adapter.
  // Mirrors the hidden seventh contract: clearance typed on the board, or pressed out of the redacted line.
  let clearance=core.hasClearance(),stopClearance=null;
  const grant=()=>{clearance=true;stopClearance?.();stopClearance=null;if(dialog?.querySelector('.acid-contract'))renderContract();};
  function renderContract(){
    const body=dialog.querySelector('.acid-contract');if(contractPick==null)contractPick=faction;const pick=contractPick&&core.FACTIONS[contractPick];
    const dossier=()=>`<button type="button" role="option" class="acid-contract-card is-dossier" data-faction="uesc" aria-selected="${contractPick==='uesc'}" ${faction==='uesc'?'data-current':''} style="--fl:${core.FACTIONS.uesc.palette.accent};--fl-ink:#FFFFFF"><canvas class="acid-contract-fx" aria-hidden="true"></canvas>${core.factionLogoSvg('uesc','acid-faction-logo acid-contract-logo')}<span class="acid-contract-name">UNIFIED EARTH SPACE COUNCIL</span><span class="acid-contract-meta"><span>LIAISON · COUNCIL · CLEARANCE GRANTED</span><span>白天</span></span>${faction==='uesc'?'<span class="acid-contract-current">当前合约</span>':''}</button>`;
    const card=key=>{const f=core.FACTIONS[key],ink=core.foreground(f.palette.accent);return `<button type="button" role="option" class="acid-contract-card" data-faction="${key}" aria-selected="${contractPick===key}" ${faction===key?'data-current':''} style="--fl:${f.palette.accent};--fl-ink:${ink}"><canvas class="acid-contract-fx" aria-hidden="true"></canvas>${core.factionLogoSvg(key,'acid-faction-logo acid-contract-logo')}<span class="acid-contract-name">${f.name}</span><span class="acid-contract-meta"><span>LIAISON · ${f.handler}</span><span>${f.mode==='day'?'白天':'黑天'}</span></span>${faction===key?'<span class="acid-contract-current">当前合约</span>':''}</button>`;};
    body.innerHTML=`<p class="acid-contract-note">与「自订」二选一：签下合约后由公司决定整套外观与明暗，白天／黑天和工作区配色暂停；解约回到自订。</p><div class="acid-contract-grid" role="listbox">${core.FACTION_ORDER.map(card).join('')}${clearance||faction==='uesc'?dossier():''}</div>${clearance||faction==='uesc'?'':'<button type="button" class="acid-contract-redacted" tabindex="-1" aria-label="redacted"><span>TAU CETI IV · JURISDICTION</span><s></s></button>'}<div class="acid-contract-actions"><button type="button" class="acid-contract-release" ${faction?'':'disabled'}>解约 · 回到自订</button><button type="button" class="acid-contract-link" ${!pick||contractPick===faction?'disabled':''} ${pick?`style="--fl:${pick.palette.accent};--fl-ink:${core.foreground(pick.palette.accent)}"`:''}><canvas class="acid-contract-fx" aria-hidden="true"></canvas>${pick?core.factionLogoSvg(contractPick,'acid-faction-logo'):''}<span>ESTABLISH LINK${pick?' · '+pick.short.toUpperCase():''}</span></button></div>`;
    core.contractBoard(body);
    const red=body.querySelector('.acid-contract-redacted');red?.addEventListener('click',()=>{const n=(+red.dataset.n||0)+1;red.dataset.n=n;red.style.animation='none';void red.offsetWidth;red.style.animation='';if(n>=5){core.grantClearance();grant();}});
    if(!clearance&&!stopClearance)stopClearance=core.listenForClearance(grant);
    body.querySelectorAll('.acid-contract-card').forEach(b=>{b.addEventListener('click',()=>{contractPick=b.dataset.faction;renderContract();});b.addEventListener('dblclick',()=>link(b.dataset.faction));});
    body.querySelector('.acid-contract-release').addEventListener('click',()=>{contractPick=null;setFaction(null);showTab('custom');});
    body.querySelector('.acid-contract-link').addEventListener('click',()=>pick&&link(contractPick));
  }
  function link(key){closeDialog();contractPick=null;core.playFactionLink(key,{getMotion:()=>html.dataset.industrialMotion||'full',onSwap:()=>setFaction(key)});}
  function openContract(){openPalette('contract');}
  const paths=['D:\\demo\\design-studio','D:\\demo\\motion-lab','D:\\demo\\prototype','D:\\demo\\type-archive','D:\\demo\\signal-notes','D:\\demo\\release-kit'];
  // Mirrors Masthead: one colour slab for the current (or previewed) workspace, HUD counts and the ops wall.
  function renderHud(){
    const shown=previewIndex??active,color=slabColor(shown);
    html.dataset.acidMasthead='hud';
    html.style.setProperty('--acid-ws-context',color);html.style.setProperty('--acid-ws-context-fore',core.foreground(color));
    $('.acid-context').dataset.acidIdentity=color;
    core.paintDigits($('#workspace-index'),String(shown+1).padStart(3,'0'));$('#workspace-name').textContent=names[shown];
    $('[data-hud-meta]').textContent=previewIndex!=null?'PREVIEW / WS':'ACTIVE WORKSPACE';$('[data-hud-path]').textContent=paths[shown];
    $('[data-hud-mark]').innerHTML=`<span class="acid-ws-mark-host">${core.markHtml(core.markFamily(shown),core.markSeed('demo-'+shown),DEMO_STATUS[shown])}</span><span>${core.HUD_REGISTRATION}</span>`;
    const statuses=Object.values(DEMO_STATUS);
    $('[data-hud-fields]').innerHTML=[['SESSIONS','0'+(shown%3+1)],['RUNNING','0'+statuses.filter(s=>s==='working').length],['WAITING','0'+statuses.filter(s=>s==='attention').length],['TOKENS · TODAY','2.4M']].map(([label,value])=>`<span class="acid-hud-field"><span>${label}</span><b>${value}</b></span>`).join('');
    const ids=names.map((_,i)=>String(i)),activity=Object.fromEntries(Object.entries(DEMO_STATUS).map(([i,s])=>[String(i),s]));
    const ops=core.hudOps(ids,activity,String(shown),Object.fromEntries(ids.map(i=>[i,Number(i)+1])));
    $('[data-hud-ops]').innerHTML='<span class="acid-hud-label">OPS</span>'+(ops.length?ops.slice(0,4).map(i=>{const state=activity[i];return `<button type="button" class="acid-hud-op" data-state="${state}" style="--acid-ws-id:${wsColor(i)}" data-op="${i}"><span class="acid-hud-op-mark">${core.markHtml(core.markFamily(Number(i)),core.markSeed('demo-'+i),state)}</span><span class="acid-hud-op-text"><b>${String(Number(i)+1).padStart(3,'0')}</b><span>${core.hudOpLabel(state,faction)}</span></span></button>`;}).join(''):`<span class="acid-hud-quiet">${core.hudOpLabel('quiet',faction)}</span>`);
    document.querySelectorAll('[data-op]').forEach(button=>button.addEventListener('click',()=>setWorkspace(Number(button.dataset.op))));
  }
  // v3: the current workspace alone colours the skin; hovering only lights that strip or line.
  function setPreview(){}
  function setCollapsed(on){
    closeFlyout();const frame=$('.mP3x-q_frame');core.railMorph.capture();
    if(on){html.dataset.acidSidebar='thin';frame.setAttribute('data-sidebar-collapsed','');}
    else{html.dataset.acidSidebar=style==='next'?'next':'';if(style!=='next')html.removeAttribute('data-acid-sidebar');frame.removeAttribute('data-sidebar-collapsed');}
    renderThin();core.railMorph.play(on?'thin':'next');
  }
  // Demo session states: 002 running, 004 waiting for you, 005 finished unread.
  const DEMO_STATUS={1:'working',3:'attention',4:'done'};
  function renderThin(){
    thin?.remove();thin=undefined;setTip(null);
    if(html.dataset.acidSidebar!=='thin')return;
    thin=element('nav',{className:'acid-thin-rail','aria-label':'工作区'},element('button',{className:'acid-thin-expand','aria-label':'展开工作区',title:'展开工作区',onClick:()=>{setPreview(null);setCollapsed(false);}},'»'));
    names.forEach((name,i)=>{
      const number=String(i+1).padStart(3,'0');
      const line=element('button',{className:'acid-thin-line','data-ws':'demo-'+i,'data-active':i===active?'':undefined,'data-status':DEMO_STATUS[i],style:{'--acid-ws-id':wsColor(i)},'aria-label':number+' '+name,
        onPointerenter:event=>{setTip(event.currentTarget,i);setPreview(i);},onPointerleave:()=>{setTip(null);setPreview(null);},onClick:()=>{setPreview(null);setWorkspace(i);}});
      thin.append(line);
    });
    $('.mP3x-q_sidebarCol').append(thin);
  }
  let tip;
  function setTip(line,index){
    tip?.remove();tip=undefined;if(!line)return;const rect=line.getBoundingClientRect();
    const mark=document.createElement('span');mark.className='acid-thin-tip-mark';mark.innerHTML=core.markHtml(core.markFamily(index),core.markSeed('demo-'+index),DEMO_STATUS[index]);
    tip=element('div',{className:'acid-thin-tip',role:'tooltip',style:{top:rect.top+rect.height/2+'px',left:rect.right+8+'px','--acid-ws-id':wsColor(index)}},mark,element('span',{className:'acid-thin-tip-text'},element('b',{},String(index+1).padStart(3,'0')),element('span',{},names[index]),DEMO_STATUS[index]?element('span',{className:'acid-thin-tip-state'},{working:'工作中',attention:'等待确认',done:'完成未读'}[DEMO_STATUS[index]]):null));
    document.body.append(tip);
  }
  function renderList(){
    const list=$('#workspace-list');list.replaceChildren();
    if(style==='next'){
      list.setAttribute('data-acid-ws-grid','');
      const commands=element('div',{className:'acid-ws-commands',role:'group','aria-label':'commands'});
      Object.entries(core.COMMAND_ICONS).forEach(([kind,d],i)=>{
        const button=element('button',{className:'acid-ws-command','data-command':kind,'aria-label':['新会话','插件','自动化任务','收起为色线'][i]});
        if(kind==='rail')button.addEventListener('click',()=>setCollapsed(true));
        button.innerHTML=`<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><path d="${d}"/></svg>`;commands.append(button);
      });list.append(commands);
    }else list.removeAttribute('data-acid-ws-grid');
    names.forEach((name,i)=>{
      const group=element('section',{className:'GAkraW_groupSection','data-demo-index':i});
      const row=element('div',{className:'wnFoaW_projectRow',role:'treeitem',tabindex:0,'data-row-key':'workspace:demo-'+i,'data-acid-ordinal':String(i+1).padStart(3,'0'),'aria-label':name},element('span',{className:'wnFoaW_folder'},'▱'),element('span',{className:'wnFoaW_projectText'},element('span',{className:'wnFoaW_title'},name)));
      group.append(element('div',{},row));
      conversations.slice(0,i%3+1).forEach((title,j)=>group.append(element('div',{className:'demo-native-session'},element('span',{},title),element('small',{},j?'昨天':'刚刚'))));
      if(style==='next'){
        const place=core.stripPlacement(i);group.style.gridColumn=place.column;group.style.gridRow=`${place.row} / span ${place.span}`;
        group.style.setProperty('--acid-ws-id',wsColor(i));group.dataset.acidWsStrip=place.lead?'lead':'strip';
        if(DEMO_STATUS[i])group.dataset.acidWsStatus=DEMO_STATUS[i];
        const mark=document.createElement('span');mark.className='acid-ws-mark-host';mark.setAttribute('aria-hidden','true');mark.innerHTML=core.markHtml(core.markFamily(i),core.markSeed('demo-'+i),DEMO_STATUS[i]);group.append(mark);
        row.addEventListener('pointerenter',()=>showFlyout(i));row.addEventListener('focus',()=>showFlyout(i));
      }
      row.addEventListener('click',()=>{setWorkspace(i);closeFlyout();});
      row.addEventListener('keydown',event=>{if(event.key==='Enter'){setWorkspace(i);closeFlyout();}});
      list.append(group);
    });setWorkspace(active);
  }
  function closeFlyout(){if(flyout&&preview){preview=null;setPalette();}flyout?.remove();flyout=undefined;document.querySelectorAll('[data-acid-ws-open]').forEach(n=>n.removeAttribute('data-acid-ws-open'));}
  function showFlyout(index){
    if(style!=='next'||flyout?.dataset.demoIndex===String(index))return;closeFlyout();
    const group=$(`[data-demo-index="${index}"]`),rect=group.getBoundingClientRect(),number=String(index+1).padStart(3,'0');
    group.setAttribute('data-acid-ws-open','');setPreview(index);
    flyout=element('aside',{className:'acid-ws-flyout',role:'dialog','aria-label':number+' '+names[index],'data-demo-index':index,'data-acid-motion-owned':'flyout',style:{left:'115px',top:Math.max(132,Math.min(innerHeight-260,rect.top))+'px','--acid-ws-id':wsColor(index)}});
    flyout.append(element('header',{className:'acid-ws-fly-head'},element('span',{className:'acid-ws-fly-number'},number),element('span',{className:'acid-ws-fly-title'},element('strong',{},names[index]),element('em',{},'DEMO / '+names[index]))),element('div',{className:'acid-ws-fly-meta'},element('span',{},'CONVERSATIONS 03'),element('button',{className:'acid-ws-fly-new'},'+ NEW CHAT HERE')));
    const list=element('div',{className:'acid-ws-fly-list',role:'list'});
    conversations.forEach((name,i)=>list.append(element('button',{className:'acid-ws-fly-row',role:'listitem','aria-current':i===0?'true':undefined,onClick:()=>{setWorkspace(index);closeFlyout();}},element('span',{className:'acid-ws-fly-name'},name),element('span',{className:'acid-ws-fly-time'},i?'昨天':'刚刚'))));
    flyout.append(list);document.body.append(flyout);controller.mask(flyout,{kind:'hover',direction:'left-right'});
  }
  function setStyle(value){
    closeFlyout();drawerTransition?.finish(false);style=value;
    if(style==='next')html.dataset.acidSidebar='next';else html.removeAttribute('data-acid-sidebar');
    $('.wtg9ga_footArea').dataset.acidDrawer='closed';$('.acid-drawer-handle').setAttribute('aria-expanded','false');setHandle(false);
    renderList();
  }
  // Mirrors AppearanceFooter: quiet SYS handle, workspace colour + CLOSE while open.
  function setHandle(open){const handle=$('.acid-drawer-handle');handle.dataset.state=open?'open':'idle';handle.querySelector('.acid-drawer-meter').hidden=open;handle.querySelector('.acid-drawer-chevron').textContent=open?'⌄ CLOSE':'⌃';}
  function toggleDrawer(){
    closeFlyout();const area=$('.wtg9ga_footArea'),handle=$('.acid-drawer-handle');
    if(area.dataset.acidClosing){drawerTransition=controller.reopenSurface(area);return;}
    if(area.dataset.acidDrawer==='open')drawerTransition=controller.closeSurface(area,()=>{area.dataset.acidDrawer='closed';handle.setAttribute('aria-expanded','false');setHandle(false);},'menu');
    else{area.dataset.acidDrawer='open';handle.setAttribute('aria-expanded','true');setHandle(true);drawerTransition=controller.mask(area,{kind:'menu'});}
  }
  // Mirrors the 01 dialog: custom (the demo palette) | contract (the board).
  function showTab(tab){
    if(!dialog)return;dialog.dataset.tab=tab;dialog.classList.toggle('acid-cs-contract',tab==='contract');
    const title=tab==='contract'?'选择合约':'配色盘';dialog.querySelector('.acid-dialog-heading h2').textContent=title;dialog.setAttribute('aria-label',title);
    dialog.querySelector('.acid-cs-tabs').innerHTML=`<button type="button" role="tab" data-tab="custom" aria-selected="${tab==='custom'}" ${faction?'':'data-on'}><span class="acid-hud-icon">${core.HUD_ICONS.palette}</span><b>自订</b><small>配色盘</small></button><button type="button" role="tab" data-tab="contract" aria-selected="${tab==='contract'}" ${faction?'data-on':''}><span class="acid-hud-icon">${faction?core.factionLogoSvg(faction,'acid-faction-logo'):core.HUD_ICONS.workspace}</span><b>合约</b><small>${faction?core.FACTIONS[faction].name:'选择合约'}</small></button>`;
    dialog.querySelectorAll('.acid-cs-tabs button').forEach(b=>b.addEventListener('click',()=>showTab(b.dataset.tab)));
    core.contractBoard(null);
    const body=dialog.querySelector('.acid-cs-body');body.replaceChildren();
    if(tab==='contract'){body.append(element('div',{className:'acid-contract'}));renderContract();return;}
    if(faction){const paused=element('div',{className:'acid-cs-paused',role:'status'});paused.innerHTML=`${core.factionLogoSvg(faction,'acid-faction-logo')}<span>合约生效中：自订配色已暂停，解约后恢复。</span><button type="button">解约 · 回到自订</button>`;paused.querySelector('button').addEventListener('click',()=>{setFaction(null);showTab('custom');});body.append(paused);}
    const custom=element('div',{className:'acid-color-system demo-custom'});
    const select=element('select',{'aria-label':'工作区样式',onChange:event=>setStyle(event.target.value)},element('option',{value:'next'},'新版色条'),element('option',{value:'classic'},'经典工作区'));select.value=style;
    custom.append(element('label',{className:'demo-setting'},element('span',{},'工作区样式'),select));
    const row=element('div',{className:'demo-presets'});
    for(const [key,label] of [['acid','经典酸性'],['orange','工业橙'],['polar','极地信号']])row.append(element('button',{onClick:()=>setPalette(key)},label));
    custom.append(row,element('p',{},'两种工作区布局即时切换；正式插件会在本机保存偏好。'));body.append(custom);
  }
  function openPalette(tab=faction?'contract':'custom'){
    closeFlyout();if(dialog)return;contractPick=null;
    dialog=element('dialog',{className:'acid-dialog acid-cs-dialog','data-acid-dialog-surface':''});
    dialog.append(element('div',{className:'acid-dialog-heading'},element('h2',{},'配色盘'),element('button',{'aria-label':'关闭',onClick:closeDialog},'×')),element('div',{className:'acid-cs-tabs',role:'tablist'}),element('div',{className:'acid-cs-body'}));
    dialog.addEventListener('cancel',event=>{event.preventDefault();closeDialog();});document.body.append(dialog);showTab(tab);dialog.showModal();
  }
  function closeDialog(){core.contractBoard(null);stopClearance?.();stopClearance=null;if(!dialog)return;const node=dialog;controller.closeSurface(node,()=>{node.close();node.remove();if(dialog===node)dialog=undefined;},'dialog');}
  function openMore(){
    if(menu){menu.remove();menu=undefined;return;}
    menu=element('section',{className:'demo-more-menu','data-menu-material':'','data-acid-motion-owned':'menu',role:'menu'});
    ['设置','工作区','帮助'].forEach(title=>menu.append(element('button',{role:'menuitem',onClick:()=>{menu.remove();menu=undefined;}},title)));
    document.body.append(menu);controller.mask(menu,{kind:'menu'});
  }
  document.addEventListener('click',event=>{
    const button=event.target.closest('button');if(!button)return;
    if(button.matches('.acid-drawer-handle'))toggleDrawer();
    if(button.matches('[data-palette]'))openPalette();
    if(button.id==='style-toggle')setStyle(style==='next'?'classic':'next');
    if(button.hasAttribute('data-contract'))openContract();
    if(button.dataset.mode){faction=null;setWorkspace(active);}
    if(button.dataset.mode)setPalette(palette,button.dataset.mode==='adaptive'?'night':button.dataset.mode);
    if(button.hasAttribute('data-native-more'))openMore();
  });
  document.addEventListener('keydown',event=>{if(event.key==='Escape'){closeFlyout();if(menu){menu.remove();menu=undefined;}else if(!dialog&&$('.wtg9ga_footArea').dataset.acidDrawer==='open')toggleDrawer();}});
  $('.mP3x-q_centerCol').addEventListener('pointerenter',closeFlyout);
  setPalette();renderList();
  if(new URL(location.href).searchParams.get('scene')==='deliverables'){$('#deliverables').hidden=false;setPalette('acid','day');}
  window.showcase={setFaction,setStatus:(i,state)=>{if(state)DEMO_STATUS[i]=state;else delete DEMO_STATUS[i];renderList();},line:houseLine,openContract,setPalette,setWorkspace,setStyle,showFlyout,closeFlyout,toggleDrawer,openPalette,closeDialog,setCollapsed,setPreview,
    setDeliverables(visible){$('#deliverables').hidden=!visible;},
    inspect(){return{faction,mode,palette,style,active,overflow:html.scrollWidth>innerWidth,fonts:document.fonts.check('20px "Industrial GRID"')&&document.fonts.check('12px "Industrial SIGNAL"')};}};
  document.fonts.ready.then(()=>window.showcaseReady=true);
  window.addEventListener('pagehide',()=>controller.dispose(),{once:true});
})();
