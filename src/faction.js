// Contract mode (合约): the six employers of the game, each one a complete look, and a hidden
// seventh (UESC) that only shows up with clearance. It is the other
// way to dress the skin, never combined with the custom one: a contract replaces the day/night
// palettes and fixes its own canvas, and the workspace colours stop leading the chrome.
// Spot colours are the handler name plates of the game's "establish link" cinematics, sampled from
// the footage; the marks are vector traces of the faction icons. Handler lines are our own, written in each liaison's manner from the link films (ONI's gentle
// service voice, VULCAN's terse investor, GAIUS's polite deflection, _GANTRY's broken transmission,
// CHARTER's sermon, NONA's bench-side fascination with the shell, the council's form letter).
const factionFang=dx=>`M${18+dx} 35H${29+dx}V68C${36+dx} 69 ${39+dx} 75 ${39+dx} 82C${39+dx} 90 ${30+dx} 95 ${24+dx} 98L${18+dx} 106V86H${29+dx}V76H${18+dx}Z`;
const FACTION_ORDER=['cyac','traxus','nucal','mida','arachne','seki'];
const FACTIONS={
  cyac:{name:'CyberAcme',short:'CyAc',handler:'ONI',mode:'night',
    palette:{accent:'#3BEB4B',signal:'#4A68FF',surface:'#03060A',text:'#E6F8E6'},
    ramp:['#4FE05A','#1F36E8','#B4F5AE','#2B49F2','#7DB4FF','#1FA84A','#5B7BFF','#8FF09A','#0F23C4','#4F9BF5'],
    // The small shape is a circle of the quadrant's half width with only its outer corner squared.
    logo:'M122 64A58 58 0 1 0 64 122V64Z M64 93A29 29 0 0 1 122 93V122H93A29 29 0 0 1 64 93Z',
    stage:'repeating-linear-gradient(0deg,rgba(3,6,40,.28) 0 2px,transparent 2px 9px),linear-gradient(125deg,#060D78,#1528DE 48%,#2E63EA 78%,#4FE05A 130%)',
    slogan:{zh:'每一次连接，都有人守候',en:'Every link, looked after.'},
    line:{zh:'链路已建立，欢迎。你不会再独自工作了——我会一直在你的壳里，安静地，替你把风险算清楚。',en:'Link established. Welcome. You will never work alone again; I will stay in your shell, quietly, counting the risks for you.'}},
  traxus:{name:'Traxus',short:'Traxus',handler:'VULCAN',mode:'night',
    palette:{accent:'#F4840C',signal:'#A4A8AB',surface:'#0E0F10',text:'#DCDFE0'},
    ramp:['#F4840C','#A4A8AB','#FFB040','#6F767A','#D9650A','#D7DADB','#FFCB80','#8E9599','#C45A10','#4E5457'],
    logo:'M9 43H119V55H71L99 73H119V85H96L70 69V85H58V69L32 85H9V73H29L57 55H9Z',
    stage:'linear-gradient(180deg,#2a2d2f,#0d0e0f 70%)',
    slogan:{zh:'前沿所需，皆由我们打造',en:'Everything the frontier runs on.'},
    line:{zh:'坐。你的报酬已经入账，你的时间也是。别让 Traxus 的投资落空。',en:'Sit. Your fee is booked, and so is your time. Do not let a Traxus investment fail.'}},
  nucal:{name:'NuCaloric',short:'NuCal',handler:'GAIUS',mode:'day',
    palette:{accent:'#FF0A5A',signal:'#B8003E',surface:'#FFFFFF',text:'#120C0F'},
    ramp:['#FF0A5A','#120C0F','#FF6B9A','#E6E0E3','#C20845','#FF9DBD','#3A3236','#FF3D7C','#BDB5B9','#8A0A35'],
    logo:'M10 38H44V50L49 55H61V89H47V55L44 52H24V89H10Z M67 38H81V75H100L104 71V38H118V72H106L101 77V89H67Z',
    stage:'linear-gradient(#FF0A5A,#FF0A5A)',
    slogan:{zh:'直到每一个人都吃饱',en:'Until everyone is fed.'},
    line:{zh:'感谢您选择 NuCaloric。我们只想确保每个人都吃得饱——至于殖民地当年发生了什么，您不必担心。',en:'Thank you for choosing NuCaloric. We only want everyone fed. What happened to the colony is nothing you need to worry about.'}},
  mida:{name:'MIDA',short:'MIDA',handler:'_GANTRY',mode:'night',
    palette:{accent:'#D8DC5A',signal:'#CC8CEC',surface:'#120E20',text:'#EFEAF6'},
    ramp:['#D8DC5A','#CC8CEC','#FF8A3D','#7B68C8','#F2F28A','#E0479A','#9C8CD8','#C9B23A','#B7A4E8','#FFB86B'],
    // The V closes in a round foot, not a flat cut.
    logo:'M24 36L36 24L64 52L92 24L104 36L93.2 45Q80.6 55.5 64 55.5Q47.4 55.5 34.8 45Z M16 55H43L64 76L36 104L24 92L42 73H16Z M112 55H85L64 76L92 104L104 92L86 73H112Z',
    stage:'radial-gradient(circle,rgba(0,0,0,.45) 1px,transparent 1.6px) 0 0/5px 5px,radial-gradient(ellipse at 50% 40%,#6E5C92,#3B2E58 70%)',
    slogan:{zh:'把信号还给每一个人',en:'Give the signal back to everyone.'},
    line:{zh:'——信号不稳，长话短说。他们在听。你已经上名单了。欢迎……加入。',en:'—signal\'s bad, keep it short. They\'re listening. You\'re on the list now. Welcome… in.'}},
  arachne:{name:'Arachne',short:'Arachne',handler:'CHARTER',mode:'night',
    palette:{accent:'#FF1A1F',signal:'#B3121A',surface:'#100D0D',text:'#F3E9E6'},
    ramp:['#FF1A1F','#C4141A','#FF5A55','#8C1014','#FF3A38','#A3161B','#FF8A82','#D9171C','#E64A42','#7A1A1C'],
    logo:'M0 24H128V35H0Z '+factionFang(0)+' '+factionFang(39)+' '+factionFang(78),
    stage:'linear-gradient(#100D0D,#100D0D)',
    slogan:{zh:'每一次归来，都离完整更近',en:'Each return brings you closer to whole.'},
    line:{zh:'孩子，你已死过许多次，每一次都回到我们身边。去吧——把你的下一次死亡，当作献礼。',en:'Child, you have died many times, and each time you came back to us. Go. Offer your next death as a gift.'}},
  seki:{name:'Sekiguchi Genetics',short:'Sekiguchi',handler:'NONA',mode:'day',
    palette:{accent:'#98D8C4',signal:'#6C5AD0',surface:'#E6E1F7',text:'#1C1830'},
    ramp:['#98D8C4','#A898E8','#5FC09A','#7E6CD8','#C8F0E2','#C4B8F4','#3E9A7A','#5B4AB8','#B4E8D6','#8F80DC'],
    logo:'M43 34H68V51H43Z M68 51H85V68H68Z M85 34H119V51H85Z M98 56L110 68L85 93L73 81Z M102 77H119V94H102Z M43 52L67 76L55 88L31 64Z M26 77H68V94H26Z M9 60H26V77H9Z',
    stage:'linear-gradient(#A898E8,#A898E8)',
    slogan:{zh:'为生命设计更好的形态',en:'Better forms for life.'},
    line:{zh:'别动，让我看看这具壳……神经同步良好，耐受度还能再高一点。我们一起把它变得更好吧。',en:'Hold still. Let me look at this shell... neural sync is good, tolerance could go higher. Let us make it better, together.'}},
  // Hidden: not an employer but the authority over all six. Off the board until clearance is
  // granted (listenForClearance, or the redacted line on the board). The mark is its wordmark.
  uesc:{name:'UESC',short:'UESC',handler:'COUNCIL',mode:'day',hidden:true,view:'0 40 128 48',
    palette:{accent:'#1B2A8C',signal:'#D6202E',surface:'#D3DAF7',text:'#0B1440'},
    ramp:['#1B2A8C','#D6202E','#5468C8','#0B1440','#8E9BD8','#3A4FA8','#B8C2EE','#6A1A24','#2E3E9E','#A0A8C0'],
    logo:'M6 49H13V68Q13 72 17 72H21Q25 72 25 68V49H32V68Q32 79 21 79H17Q6 79 6 68Z M38 53Q38 49 42 49H61V55H45V61H59V67H45V73H61V79H42Q38 79 38 75Z M92 49V55H74Q73 55 73 56V58Q73 59 74 59H85Q92 59 92 66V72Q92 79 85 79H67V73H85Q86 73 86 72V70Q86 69 85 69H74Q67 69 67 62V56Q67 49 74 49Z M122 49V55H105Q104 55 104 56V72Q104 73 105 73H122V79H105Q98 79 98 72V56Q98 49 105 49Z',
    stage:'repeating-radial-gradient(circle at 50% 44%,#C3CCF3 0 1px,#D3DAF7 1px 9px)',
    slogan:{zh:'为了全人类的秩序与安全',en:'Order and safety, for all humankind.'},
    line:{zh:'本终端已依地球统一太空委员会令列入管辖。请保持连线，配合审查。感谢您的合作。',en:'By order of the Unified Earth Space Council, this terminal is now under jurisdiction. Stay connected and comply with review. Thank you for your cooperation.'}}
};
const FACTION_HIDDEN=['uesc'],FACTION_ALL=[...FACTION_ORDER,...FACTION_HIDDEN];
// Clearance for the hidden file is remembered per machine; typing the council's initials on the
// contract board grants it.
const CLEARANCE_PREF='acid-skin:clearance';
function hasClearance(){try{return localStorage.getItem(CLEARANCE_PREF)==='1';}catch{return false;}}
function grantClearance(){try{localStorage.setItem(CLEARANCE_PREF,'1');}catch{}}
function listenForClearance(onGrant){
  if(typeof addEventListener!=='function')return()=>{};
  let typed='';
  const onKey=event=>{if(event.ctrlKey||event.metaKey||event.altKey||event.isComposing||String(event.key).length!==1)return;
    typed=(typed+event.key.toUpperCase()).slice(-4);if(typed==='UESC'){typed='';grantClearance();onGrant();}};
  addEventListener('keydown',onKey,true);return()=>removeEventListener('keydown',onKey,true);
}
function normalizeFaction(value){return Object.prototype.hasOwnProperty.call(FACTIONS,value)?value:null;}
// One frozen object per faction, so the appearance store only notices a real change.
const FACTION_PALETTES=Object.fromEntries(FACTION_ALL.map(key=>[key,Object.freeze({day:FACTIONS[key].palette,night:FACTIONS[key].palette})]));
function factionPalettes(key){return FACTION_PALETTES[key]||null;}
function factionMode(key){return FACTIONS[key]?.mode||null;}
// The hero headline under contract: one dictionary entry per faction and language (our own lines).
const FACTION_SLOGANS={zh:Object.fromEntries(FACTION_ALL.map(key=>[`slogan.${key}`,FACTIONS[key].slogan.zh])),en:Object.fromEntries(FACTION_ALL.map(key=>[`slogan.${key}`,FACTIONS[key].slogan.en]))};
// Under contract every workspace is dealt from the faction's own ten tones, custom colours paused.
const FACTION_RAMPS=Object.fromEntries(FACTION_ALL.map(key=>[key,Object.freeze([...FACTIONS[key].ramp])]));
function factionRamp(key){return FACTION_RAMPS[key]||null;}
function factionLogoSvg(key,className=''){const f=FACTIONS[key];return f?`<svg class="${className}" viewBox="${f.view||'0 0 128 128'}" aria-hidden="true"><path d="${f.logo}"/></svg>`:'';}
function FactionLogo({id,className=''}){const f=FACTIONS[id];return f?h('svg',{className:`acid-faction-logo ${className}`.trim(),viewBox:f.view||'0 0 128 128','aria-hidden':true},h('path',{d:f.logo})):null;}

// The house layer: one fixed, inert overlay per contract (shell.js HouseLayer renders it; the
// documentation host injects the same string). It carries the black faction tab of the game's
// faction screen and the pieces faction.css animates while an agent works or a message is sent.
// Every word on it is ours; the shapes are drawn from the company's material, not its people.
const HOUSE_PARTS={
  cyac:"<i class=\"h-leds\"><svg viewBox=\"0 0 110 400\"><circle class='l0' cx='85' cy='136' r='2.6' fill='#3BEB4B'/><circle class='l1' cx='65' cy='133' r='1.6' fill='#3BEB4B'/><circle class='l2' cx='20' cy='196' r='3.4' fill='#3BEB4B'/><circle class='l0' cx='54' cy='284' r='1.6' fill='#3BEB4B'/><circle class='l1' cx='7' cy='380' r='2' fill='#5B7BFF'/><circle class='l2' cx='41' cy='99' r='3.4' fill='#3BEB4B'/><circle class='l0' cx='103' cy='42' r='2' fill='#5B7BFF'/><circle class='l1' cx='22' cy='73' r='1.6' fill='#3BEB4B'/><circle class='l2' cx='32' cy='116' r='2' fill='#3BEB4B'/><circle class='l0' cx='43' cy='166' r='2' fill='#3BEB4B'/><circle class='l1' cx='29' cy='359' r='2' fill='#5B7BFF'/><circle class='l2' cx='44' cy='17' r='2.6' fill='#5B7BFF'/><circle class='l0' cx='27' cy='80' r='2.6' fill='#3BEB4B'/><circle class='l1' cx='48' cy='160' r='1.6' fill='#E6FF3A'/><circle class='l2' cx='14' cy='164' r='2.6' fill='#E6FF3A'/><circle class='l0' cx='67' cy='362' r='2.6' fill='#3BEB4B'/><circle class='l1' cx='67' cy='247' r='2' fill='#3BEB4B'/><circle class='l2' cx='38' cy='17' r='2.6' fill='#5B7BFF'/><circle class='l0' cx='8' cy='287' r='3.4' fill='#E6FF3A'/><circle class='l1' cx='54' cy='302' r='1.6' fill='#5B7BFF'/><circle class='l2' cx='11' cy='368' r='2' fill='#3BEB4B'/><circle class='l0' cx='21' cy='392' r='2' fill='#5B7BFF'/><circle class='l1' cx='50' cy='268' r='2.6' fill='#E6FF3A'/><circle class='l2' cx='65' cy='61' r='2.6' fill='#E6FF3A'/><circle class='l0' cx='10' cy='227' r='1.6' fill='#3BEB4B'/><circle class='l1' cx='49' cy='268' r='2.6' fill='#3BEB4B'/><circle class='l2' cx='49' cy='147' r='1.6' fill='#E6FF3A'/><circle class='l0' cx='93' cy='168' r='2.6' fill='#3BEB4B'/><circle class='l1' cx='16' cy='326' r='2' fill='#E6FF3A'/><circle class='l2' cx='67' cy='88' r='1.6' fill='#3BEB4B'/><circle class='l0' cx='82' cy='279' r='3.4' fill='#3BEB4B'/><circle class='l1' cx='36' cy='385' r='2.6' fill='#E6FF3A'/><circle class='l2' cx='64' cy='339' r='3.4' fill='#3BEB4B'/><circle class='l0' cx='13' cy='332' r='1.6' fill='#5B7BFF'/></svg></i><i class=\"h-stack a\"><svg viewBox='-4 0 100 130'><g class='sl' style='--k:7'><path d='M46 8L92 30L46 52L0 30Z' fill='#1528DE' stroke='#8FF09A' stroke-width='1.4'/></g><g class='sl' style='--k:6'><path d='M46 8L92 30L46 52L0 30Z' fill='#1528DE' stroke='#8FF09A' stroke-width='1.4'/></g><g class='sl' style='--k:5'><path d='M46 8L92 30L46 52L0 30Z' fill='#1528DE' stroke='#8FF09A' stroke-width='1.4'/></g><g class='sl' style='--k:4'><path d='M46 8L92 30L46 52L0 30Z' fill='#1528DE' stroke='#8FF09A' stroke-width='1.4'/></g><g class='sl' style='--k:3'><path d='M46 8L92 30L46 52L0 30Z' fill='#1528DE' stroke='#8FF09A' stroke-width='1.4'/></g><g class='sl' style='--k:2'><path d='M46 8L92 30L46 52L0 30Z' fill='#1528DE' stroke='#8FF09A' stroke-width='1.4'/></g><g class='sl' style='--k:1'><path d='M46 8L92 30L46 52L0 30Z' fill='#1528DE' stroke='#8FF09A' stroke-width='1.4'/></g><g class='sl' style='--k:0'><path d='M46 8L92 30L46 52L0 30Z' fill='#4FE05A'/><path d='M40 13L84 34M33 16L77 37M29 18L73 39M18 23L62 44M15 25L59 46M9 28L53 49' stroke='#1528DE' stroke-width='2'/></g></svg></i><i class=\"h-stack b\"><svg viewBox='-4 0 100 130'><g class='sl' style='--k:7'><path d='M46 8L92 30L46 52L0 30Z' fill='#060D78' stroke='#7DB4FF' stroke-width='1.4'/></g><g class='sl' style='--k:6'><path d='M46 8L92 30L46 52L0 30Z' fill='#060D78' stroke='#7DB4FF' stroke-width='1.4'/></g><g class='sl' style='--k:5'><path d='M46 8L92 30L46 52L0 30Z' fill='#060D78' stroke='#7DB4FF' stroke-width='1.4'/></g><g class='sl' style='--k:4'><path d='M46 8L92 30L46 52L0 30Z' fill='#060D78' stroke='#7DB4FF' stroke-width='1.4'/></g><g class='sl' style='--k:3'><path d='M46 8L92 30L46 52L0 30Z' fill='#060D78' stroke='#7DB4FF' stroke-width='1.4'/></g><g class='sl' style='--k:2'><path d='M46 8L92 30L46 52L0 30Z' fill='#060D78' stroke='#7DB4FF' stroke-width='1.4'/></g><g class='sl' style='--k:1'><path d='M46 8L92 30L46 52L0 30Z' fill='#060D78' stroke='#7DB4FF' stroke-width='1.4'/></g><g class='sl' style='--k:0'><path d='M46 8L92 30L46 52L0 30Z' fill='#1528DE'/><path d='M46 18L70 30L46 42L22 30Z' fill='none' stroke='#4FE05A' stroke-width='3'/></g></svg></i><b class=\"h-label h-code\">ONI · LAYER 0418 · 9.6 PB/S</b>",
  traxus:"<i class=\"h-oil\"></i><i class=\"h-flow\"></i><b class=\"h-label h-pin p1\">CRUDE → TC-07</b><b class=\"h-label h-pin p2\">41 BAR</b><b class=\"h-label h-pin p3\">VALVE 3 · OPEN</b>",
  nucal:"<i class=\"h-pill p1\"><svg viewBox='0 0 92 40'><g stroke='#120C0F' stroke-width='1.5'><path d='M46 2H72A18 18 0 0 1 72 38H46Z' fill='#FF0A5A'/><path d='M46 2H20A18 18 0 0 0 20 38H46Z' fill='#fff'/></g><path transform='translate(30 4) scale(.25)' d='M10 38H44V50L49 55H61V89H47V55L44 52H24V89H10Z M67 38H81V75H100L104 71V38H118V72H106L101 77V89H67Z' fill='#120C0F'/><path d='M22 8H70' stroke='#fff' stroke-opacity='.65' stroke-width='3' stroke-linecap='round'/></svg></i><i class=\"h-pill p2\"><svg viewBox='0 0 92 40'><g stroke='#120C0F' stroke-width='1.5'><path d='M46 2H72A18 18 0 0 1 72 38H46Z' fill='#fff'/><path d='M46 2H20A18 18 0 0 0 20 38H46Z' fill='#fff'/></g><path transform='translate(30 4) scale(.25)' d='M10 38H44V50L49 55H61V89H47V55L44 52H24V89H10Z M67 38H81V75H100L104 71V38H118V72H106L101 77V89H67Z' fill='#FF0A5A'/><path d='M22 8H70' stroke='#fff' stroke-opacity='.65' stroke-width='3' stroke-linecap='round'/></svg></i><i class=\"h-pill p3\"><svg viewBox='0 0 92 40'><g stroke='#120C0F' stroke-width='1.5'><path d='M46 2H72A18 18 0 0 1 72 38H46Z' fill='#FF9DBD'/><path d='M46 2H20A18 18 0 0 0 20 38H46Z' fill='#FF0A5A'/></g><path transform='translate(30 4) scale(.25)' d='M10 38H44V50L49 55H61V89H47V55L44 52H24V89H10Z M67 38H81V75H100L104 71V38H118V72H106L101 77V89H67Z' fill='#120C0F'/><path d='M22 8H70' stroke='#fff' stroke-opacity='.65' stroke-width='3' stroke-linecap='round'/></svg></i><i class=\"h-pill p4\"><svg viewBox='0 0 92 40'><g stroke='#120C0F' stroke-width='1.5'><path d='M46 2H72A18 18 0 0 1 72 38H46Z' fill='#fff'/><path d='M46 2H20A18 18 0 0 0 20 38H46Z' fill='#FF0A5A'/></g><path transform='translate(30 4) scale(.25)' d='M10 38H44V50L49 55H61V89H47V55L44 52H24V89H10Z M67 38H81V75H100L104 71V38H118V72H106L101 77V89H67Z' fill='#120C0F'/><path d='M22 8H70' stroke='#fff' stroke-opacity='.65' stroke-width='3' stroke-linecap='round'/></svg></i><i class=\"h-up u1\"></i><i class=\"h-up u2\"></i><i class=\"h-up u3\"></i>",
  mida:"<i class=\"h-frame\"></i><i class=\"h-static\"></i><i class=\"h-heat\"><em>37.2°C</em></i><b class=\"h-poster\">NOPE</b><b class=\"h-poster b\">不服从</b><b class=\"h-label h-cam\">● REC · CAM-07</b>",
  arachne:"<i class=\"h-ring\"><svg viewBox='-96 -96 192 192'><g transform='translate(0 0) scale(1)' fill='#fff'><path fill-rule='evenodd' d='M0 -57A57 57 0 1 1 0 57A57 57 0 1 1 0 -57ZM0 -48A48 48 0 1 0 0 48A48 48 0 1 0 0 -48Z'/><path transform='rotate(0.0) translate(0 -55) rotate(180) scale(.53) translate(-23.5 -35)' d='M18 35H29V68C36 69 39 75 39 82C39 90 30 95 24 98L18 106V86H29V76H18Z'/><path transform='rotate(11.25) translate(0 -55) rotate(180) scale(.53) translate(-23.5 -35)' d='M18 35H29V68C36 69 39 75 39 82C39 90 30 95 24 98L18 106V86H29V76H18Z'/><path transform='rotate(22.5) translate(0 -55) rotate(180) scale(.53) translate(-23.5 -35)' d='M18 35H29V68C36 69 39 75 39 82C39 90 30 95 24 98L18 106V86H29V76H18Z'/><path transform='rotate(33.75) translate(0 -55) rotate(180) scale(.53) translate(-23.5 -35)' d='M18 35H29V68C36 69 39 75 39 82C39 90 30 95 24 98L18 106V86H29V76H18Z'/><path transform='rotate(45.0) translate(0 -55) rotate(180) scale(.53) translate(-23.5 -35)' d='M18 35H29V68C36 69 39 75 39 82C39 90 30 95 24 98L18 106V86H29V76H18Z'/><path transform='rotate(56.25) translate(0 -55) rotate(180) scale(.53) translate(-23.5 -35)' d='M18 35H29V68C36 69 39 75 39 82C39 90 30 95 24 98L18 106V86H29V76H18Z'/><path transform='rotate(67.5) translate(0 -55) rotate(180) scale(.53) translate(-23.5 -35)' d='M18 35H29V68C36 69 39 75 39 82C39 90 30 95 24 98L18 106V86H29V76H18Z'/><path transform='rotate(78.75) translate(0 -55) rotate(180) scale(.53) translate(-23.5 -35)' d='M18 35H29V68C36 69 39 75 39 82C39 90 30 95 24 98L18 106V86H29V76H18Z'/><path transform='rotate(90.0) translate(0 -55) rotate(180) scale(.53) translate(-23.5 -35)' d='M18 35H29V68C36 69 39 75 39 82C39 90 30 95 24 98L18 106V86H29V76H18Z'/><path transform='rotate(101.25) translate(0 -55) rotate(180) scale(.53) translate(-23.5 -35)' d='M18 35H29V68C36 69 39 75 39 82C39 90 30 95 24 98L18 106V86H29V76H18Z'/><path transform='rotate(112.5) translate(0 -55) rotate(180) scale(.53) translate(-23.5 -35)' d='M18 35H29V68C36 69 39 75 39 82C39 90 30 95 24 98L18 106V86H29V76H18Z'/><path transform='rotate(123.75) translate(0 -55) rotate(180) scale(.53) translate(-23.5 -35)' d='M18 35H29V68C36 69 39 75 39 82C39 90 30 95 24 98L18 106V86H29V76H18Z'/><path transform='rotate(135.0) translate(0 -55) rotate(180) scale(.53) translate(-23.5 -35)' d='M18 35H29V68C36 69 39 75 39 82C39 90 30 95 24 98L18 106V86H29V76H18Z'/><path transform='rotate(146.25) translate(0 -55) rotate(180) scale(.53) translate(-23.5 -35)' d='M18 35H29V68C36 69 39 75 39 82C39 90 30 95 24 98L18 106V86H29V76H18Z'/><path transform='rotate(157.5) translate(0 -55) rotate(180) scale(.53) translate(-23.5 -35)' d='M18 35H29V68C36 69 39 75 39 82C39 90 30 95 24 98L18 106V86H29V76H18Z'/><path transform='rotate(168.75) translate(0 -55) rotate(180) scale(.53) translate(-23.5 -35)' d='M18 35H29V68C36 69 39 75 39 82C39 90 30 95 24 98L18 106V86H29V76H18Z'/><path transform='rotate(180.0) translate(0 -55) rotate(180) scale(.53) translate(-23.5 -35)' d='M18 35H29V68C36 69 39 75 39 82C39 90 30 95 24 98L18 106V86H29V76H18Z'/><path transform='rotate(191.25) translate(0 -55) rotate(180) scale(.53) translate(-23.5 -35)' d='M18 35H29V68C36 69 39 75 39 82C39 90 30 95 24 98L18 106V86H29V76H18Z'/><path transform='rotate(202.5) translate(0 -55) rotate(180) scale(.53) translate(-23.5 -35)' d='M18 35H29V68C36 69 39 75 39 82C39 90 30 95 24 98L18 106V86H29V76H18Z'/><path transform='rotate(213.75) translate(0 -55) rotate(180) scale(.53) translate(-23.5 -35)' d='M18 35H29V68C36 69 39 75 39 82C39 90 30 95 24 98L18 106V86H29V76H18Z'/><path transform='rotate(225.0) translate(0 -55) rotate(180) scale(.53) translate(-23.5 -35)' d='M18 35H29V68C36 69 39 75 39 82C39 90 30 95 24 98L18 106V86H29V76H18Z'/><path transform='rotate(236.25) translate(0 -55) rotate(180) scale(.53) translate(-23.5 -35)' d='M18 35H29V68C36 69 39 75 39 82C39 90 30 95 24 98L18 106V86H29V76H18Z'/><path transform='rotate(247.5) translate(0 -55) rotate(180) scale(.53) translate(-23.5 -35)' d='M18 35H29V68C36 69 39 75 39 82C39 90 30 95 24 98L18 106V86H29V76H18Z'/><path transform='rotate(258.75) translate(0 -55) rotate(180) scale(.53) translate(-23.5 -35)' d='M18 35H29V68C36 69 39 75 39 82C39 90 30 95 24 98L18 106V86H29V76H18Z'/><path transform='rotate(270.0) translate(0 -55) rotate(180) scale(.53) translate(-23.5 -35)' d='M18 35H29V68C36 69 39 75 39 82C39 90 30 95 24 98L18 106V86H29V76H18Z'/><path transform='rotate(281.25) translate(0 -55) rotate(180) scale(.53) translate(-23.5 -35)' d='M18 35H29V68C36 69 39 75 39 82C39 90 30 95 24 98L18 106V86H29V76H18Z'/><path transform='rotate(292.5) translate(0 -55) rotate(180) scale(.53) translate(-23.5 -35)' d='M18 35H29V68C36 69 39 75 39 82C39 90 30 95 24 98L18 106V86H29V76H18Z'/><path transform='rotate(303.75) translate(0 -55) rotate(180) scale(.53) translate(-23.5 -35)' d='M18 35H29V68C36 69 39 75 39 82C39 90 30 95 24 98L18 106V86H29V76H18Z'/><path transform='rotate(315.0) translate(0 -55) rotate(180) scale(.53) translate(-23.5 -35)' d='M18 35H29V68C36 69 39 75 39 82C39 90 30 95 24 98L18 106V86H29V76H18Z'/><path transform='rotate(326.25) translate(0 -55) rotate(180) scale(.53) translate(-23.5 -35)' d='M18 35H29V68C36 69 39 75 39 82C39 90 30 95 24 98L18 106V86H29V76H18Z'/><path transform='rotate(337.5) translate(0 -55) rotate(180) scale(.53) translate(-23.5 -35)' d='M18 35H29V68C36 69 39 75 39 82C39 90 30 95 24 98L18 106V86H29V76H18Z'/><path transform='rotate(348.75) translate(0 -55) rotate(180) scale(.53) translate(-23.5 -35)' d='M18 35H29V68C36 69 39 75 39 82C39 90 30 95 24 98L18 106V86H29V76H18Z'/></g></svg></i><i class=\"h-eyes\"><svg viewBox='0 0 72 330'><g transform='translate(0 6)' fill='#FF1A1F'><g class='lid'><path d='M2 15Q18 0 36 0Q54 0 70 15Q54 30 36 30Q18 30 2 15Z'/><path d='M36 3Q48 15 36 27Q24 15 36 3Z' fill='#100D0D'/><circle cx='36' cy='15' r='3.4'/></g></g><g fill='#FF1A1F'><path d='M6 40Q6 52 30 66V264Q6 278 6 290H16Q18 280 36 272Q54 280 56 290H66Q66 278 42 264V66Q66 52 66 40H56Q54 50 36 58Q18 50 16 40Z'/></g><g transform='translate(0 294)' fill='#FF1A1F'><g class='lid'><path d='M2 15Q18 0 36 0Q54 0 70 15Q54 30 36 30Q18 30 2 15Z'/><path d='M36 3Q48 15 36 27Q24 15 36 3Z' fill='#100D0D'/><circle cx='36' cy='15' r='3.4'/></g></g><g fill='#FF1A1F' font-family='Georgia,serif' font-size='10' letter-spacing='1.6'><text transform='translate(22 165) rotate(-90)' text-anchor='middle'>TELA 88 · S</text><text transform='translate(50 165) rotate(90)' text-anchor='middle'>NODUS MANET</text></g></svg></i>",
  seki:"<i class=\"h-helix\"></i><i class=\"h-scan\"></i><b class=\"h-label h-sheet\">BIOMIMETIC SHELL  SG-04\nNEURAL SYNC  98.2%\nBATCH  0611-C</b>",
  uesc:"<b class=\"h-notice\">UNIFIED EARTH SPACE COUNCIL · NOTICE OF JURISDICTION</b><i class=\"h-redact\"><s></s><s></s><s></s><em>REDACTED · LEVEL 4</em></i><i class=\"h-sight\"></i><b class=\"h-stamp\">UNDER REVIEW</b>"
};
function houseMarkup(key){
  const f=FACTIONS[key];if(!f)return '';
  return `<div class="h-tag"><b>${f.short}</b>${factionLogoSvg(key)}</div>${HOUSE_PARTS[key]||''}`;
}
function HouseLayer({faction}){
  const f=FACTIONS[faction];if(!f)return null;
  return h('div',{className:'acid-house','data-faction':faction,'data-name':f.name,'aria-hidden':true,dangerouslySetInnerHTML:{__html:houseMarkup(faction)}});
}
// Sending a message under contract flashes the company's card once (CSS: .acid-house.is-pulse).
function factionPulse({getMotion}={}){
  if(typeof document==='undefined'||(getMotion?.()??'full')==='off')return;
  const house=document.querySelector('.acid-house');if(!house)return;
  house.classList.remove('is-pulse');void house.offsetWidth;house.classList.add('is-pulse');
  clearTimeout(house._pulse);house._pulse=setTimeout(()=>house.classList.remove('is-pulse'),700);
}
function installFactionPulse({getMotion}={}){
  if(typeof document==='undefined'||typeof document.addEventListener!=='function')return()=>{};
  const onClick=event=>{if(event.target?.closest?.('.GRgSLq_primary'))factionPulse({getMotion});};
  const onKey=event=>{if(event.key==='Enter'&&!event.shiftKey&&!event.isComposing&&event.target?.closest?.('.GRgSLq_card'))factionPulse({getMotion});};
  document.addEventListener('click',onClick,true);document.addEventListener('keydown',onKey,true);
  return()=>{document.removeEventListener('click',onClick,true);document.removeEventListener('keydown',onKey,true);};
}

// The contract board: six cards like the game's, the picked one filled in its company's own way
// (house-board.js), and the link button. Stateless so the documentation host can render it with its DOM adapter too.
function ContractPanel({t,current,selected,onSelect,onLink,onRelease,revealed,onReveal}){
  const open=revealed||current==='uesc';
  const pick=selected&&FACTIONS[selected];
  return h('div',{className:'acid-contract',ref:contractBoard},
    h('p',{className:'acid-contract-note'},t('contract.note')),
    h('div',{className:'acid-contract-grid',role:'listbox','aria-label':t('contract')},...FACTION_ORDER.map(key=>{const f=FACTIONS[key];
      return h('button',{key,type:'button',role:'option',className:'acid-contract-card','data-faction':key,'aria-selected':selected===key,'data-current':current===key?'':undefined,
        style:{'--fl':f.palette.accent,'--fl-ink':foreground(f.palette.accent)},onClick:()=>onSelect(key),onDoubleClick:()=>onLink(key)},
        h('canvas',{className:'acid-contract-fx','aria-hidden':true}),h(FactionLogo,{id:key,className:'acid-contract-logo'}),
        h('span',{className:'acid-contract-name'},f.name),
        h('span',{className:'acid-contract-meta'},h('span',null,`LIAISON · ${f.handler}`),h('span',null,t(f.mode==='day'?'paper':'night'))),
        current===key?h('span',{className:'acid-contract-current'},t('contract.current')):null);
    }),open?h('button',{key:'uesc',type:'button',role:'option',className:'acid-contract-card is-dossier','data-faction':'uesc','aria-selected':selected==='uesc','data-current':current==='uesc'?'':undefined,
        style:{'--fl':FACTIONS.uesc.palette.accent,'--fl-ink':'#FFFFFF'},onClick:()=>onSelect('uesc'),onDoubleClick:()=>onLink('uesc')},
        h('canvas',{className:'acid-contract-fx','aria-hidden':true}),h(FactionLogo,{id:'uesc',className:'acid-contract-logo'}),
        h('span',{className:'acid-contract-name'},'UNIFIED EARTH SPACE COUNCIL'),
        h('span',{className:'acid-contract-meta'},h('span',null,'LIAISON · COUNCIL · CLEARANCE GRANTED'),h('span',null,t('paper'))),
        current==='uesc'?h('span',{className:'acid-contract-current'},t('contract.current')):null):null),
    open?null:h('button',{type:'button',className:'acid-contract-redacted','aria-label':'redacted',tabIndex:-1,
      onClick:event=>{const b=event.currentTarget,n=(+b.dataset.n||0)+1;b.dataset.n=String(n);b.style.animation='none';void b.offsetWidth;b.style.animation='';if(n>=5){grantClearance();onReveal?.();}}},
      h('span',null,'TAU CETI IV · JURISDICTION'),h('s',null)),
    h('div',{className:'acid-contract-actions'},
      h('button',{type:'button',className:'acid-contract-release',disabled:!current,onClick:onRelease},t('contract.release')),
      h('button',{type:'button',className:'acid-contract-link',disabled:!pick||selected===current,
        style:pick?{'--fl':pick.palette.accent,'--fl-ink':foreground(pick.palette.accent)}:undefined,onClick:()=>pick&&onLink(selected)},
        h('canvas',{className:'acid-contract-fx','aria-hidden':true}),pick?h(FactionLogo,{id:selected}):null,h('span',null,pick?`ESTABLISH LINK · ${pick.short.toUpperCase()}`:'ESTABLISH LINK'))));
}
