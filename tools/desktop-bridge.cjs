// Version-bound, reversible caption adapter. The Cordis skin owns all application UI.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const {execFileSync} = require('node:child_process');
const root = path.resolve(__dirname, '..');
const appRoot = process.env.DSH_DESKTOP_DIR || path.resolve(root, '..');
const archive = path.join(appRoot, 'resources/app.asar');
const stateFile = path.join(root, 'validation/desktop-bridge.json');
const SUPPORTED_DESKTOPS = Object.freeze({
  '983ca71114e6dfd353fc79af5a1f9481a250ee64c2a3c757673029b811b23bc2': '0.2.0-rc.2',
  '47874618bf5b3011fcaac10cd4c85f69da333e70d4f99b921207c78d0999512a': '0.2.1-rc.2',
  '04b32e3a872826ba15cfb2081c6a929a8d4ecaa65e09a2543e5a6b30e2eff1f0': '0.2.1-rc.3',
  'e1b6f25fa937da98086c3e77af77aa14791105963c4d337a1c42179d232c6915': '0.2.1-rc.5',
  '5fa8a6b21bceb8f3e99e30efa2270efd0cc773a11e42aa0488f804a64b34e637': '0.2.2-rc.1',
  '49fd1b087190d594b15c44fe6394c6ffd591200aba76e209b5769498f83076ae': '0.2.2-rc.2',
  '14cfd81c9135bf0afb89417543c94f9ecfe09266574452a9b106890c698725ae': '0.2.2-rc.3',
  '5ec8acd9e72b93b6680c953c1be44a729fd3a5170e472e8025690a1713d20f69': '0.2.2-rc.5',
  'a9d03513bcd6028132cb9e8061715a0ffb42267d027aff42a4a87f4d1b38ced1': '0.3.0-rc.1',
  'b2797da5153a08e465f13b1735590a516f289c6b6cebfa4422679bb3290e92c4': '0.3.0-rc.2',
  '027428d8f64dee22170ab782af96322358345a7fec0e1b81430fc730b3bf9e02': '0.3.0-rc.4',
  'a04e4340e28146a6c893922849457fd9122cc4ca430cdff356de010cfadc2f0b': '0.4.0-alpha.1',
  '70b1a19993b7e88595710c83748ce4d870ef8fb4e3b0158fde3a39110796fd9a': '0.4.0-rc.1',
  '8bd391308eea31d55c4d23011861421bae1144265f793ee38b7b1974b03cccb4': '0.4.1-alpha.1',
  '032a76dbbd74a8a862b786178ad9a024342cd41e1446a880a5dcf4c6417d2d02': '0.4.1-alpha.2'
});
const CHANNEL = 'dsh-desktop:industrial-window-controls';
const sha = data => crypto.createHash('sha256').update(data).digest('hex');

const MAIN_IPC = `
        // Industrial caption: main app frame only; preserve native close policy.
        ipcMain.handle("${CHANNEL}", (event, action) => {
            assertDesktopSender(event, ["app"]);
            if (!mainWindow || mainWindow.isDestroyed() || event.sender !== mainWindow.webContents || event.senderFrame !== mainWindow.webContents.mainFrame) throw new Error("industrial caption: rejected sender");
            if (!["state", "minimize", "maximize", "restore", "close"].includes(action)) throw new Error("industrial caption: invalid action");
            const window = mainWindow;
            if (action === "minimize") window.minimize();
            else if (action === "maximize") { if (window.isMaximized()) window.unmaximize(); else window.maximize(); }
            else if (action === "restore") { if (window.isMinimized()) window.restore(); else if (window.isMaximized()) window.unmaximize(); window.show(); }
            else if (action === "close") window.close();
            return window.isDestroyed() ? {closed:true} : {maximized:window.isMaximized(), minimized:window.isMinimized()};
        });
`;

const PRELOAD_API = `
        windowControls: process.platform === "win32" ? Object.freeze({
            invoke: (action) => electron.ipcRenderer.invoke("${CHANNEL}", action),
            menu: (name, x, y) => electron.ipcRenderer.invoke(DESKTOP_IPC.windowsMenu, name, x, y)
        }) : void 0,
`;

const PRELOAD_FALLBACK = `
// The fallback survives disabling/uninstalling the skin; never leave a captionless window.
function installIndustrialCaptionFallback() {
    if (process.platform !== "win32" || !process.isMainFrame) return;
    const install = () => {
        const host = document.createElement("div");
        host.dataset.industrialCaptionFallback = "";
        const shadow = host.attachShadow({mode:"open"});
        const style = document.createElement("style");
        style.textContent = ":host{position:fixed;right:0;top:0;height:40px;z-index:1101;display:flex;background:var(--dsw-specific-sidebar-fill,#1b1b1c);color:var(--dsw-alias-label-primary,#fafafa);-webkit-app-region:no-drag}:host([hidden]){display:none}button{width:46px;height:40px;border:0;background:transparent;color:inherit;font:18px sans-serif;cursor:pointer;-webkit-app-region:no-drag}button:hover{background:#80808033}button:last-child:hover{background:#c5352d;color:white}";
        shadow.append(style);
        const labels = document.documentElement.lang.startsWith("zh") ? ["最小化","最大化／还原","关闭"] : ["Minimize","Maximize / restore","Close"];
        ["minimize","maximize","close"].forEach((action,index) => {
            const button = document.createElement("button"); button.type="button";
            button.textContent=["−","□","×"][index]; button.title=labels[index]; button.setAttribute("aria-label",labels[index]);
            button.addEventListener("click", () => electron.ipcRenderer.invoke("${CHANNEL}",action).catch(error => console.error("Caption action failed",error)));
            shadow.append(button);
        });
        const sync = () => {host.hidden=document.documentElement.dataset.industrialShell === "planar-v2";};
        const observer = new MutationObserver(sync);
        observer.observe(document.documentElement,{attributes:true,attributeFilter:["data-industrial-shell"]});
        sync(); document.body.append(host);
        window.addEventListener("pagehide",()=>{observer.disconnect();host.remove();},{once:true});
    };
    if(document.readyState === "loading") document.addEventListener("DOMContentLoaded",install,{once:true}); else install();
}
`;

function replaceOnce(source, before, after) {
  const count = before instanceof RegExp ? [...source.matchAll(new RegExp(before.source, before.flags.replace('g', '') + 'g'))].length : source.split(before).length - 1;
  if (count !== 1) throw new Error('Unsupported desktop source; expected one caption anchor. No archive written.');
  return source.replace(before, typeof after === 'function' ? after : () => after);
}

// Anchors match statements, not indentation: 0.4.0 moved them one scope and guards the menu handler by platform.
const OVERLAY = /titleBarOverlay: \{\s*height: 40,\s*color: chromeFallbackFill\(\),\s*symbolColor: nativeTheme\.shouldUseDarkColors \? "#f9fafb" : "#0f1115"\s*\}/;
const MENU_HANDLER = /^[ \t]*(?:if \([^\n]*\) )?ipcMain\.handle\(DESKTOP_IPC\.windowsMenu,/m;
const APPEARANCE = /if \(validColor\(color\) && validColor\(symbolColor\)\) mainWindow\.setTitleBarOverlay\(\{\s*color,\s*symbolColor\s*\}\);/;

function transform(main, preload) {
  main = replaceOnce(main, OVERLAY, 'titleBarOverlay: false,\n\t\t\troundedCorners: false');
  main = replaceOnce(main, MENU_HANDLER, anchor => MAIN_IPC + anchor);
  main = replaceOnce(main, APPEARANCE, '// The HTML caption uses the same theme tokens; native overlay is disabled.');
  preload = replaceOnce(preload, 'function createProductApi() {\n\treturn {', PRELOAD_FALLBACK + '\nfunction createProductApi() {\n\treturn {' + PRELOAD_API);
  preload = replaceOnce(preload, '\tsyncWindowsAppearance();', '\tsyncWindowsAppearance();\n\tinstallIndustrialCaptionFallback();');
  return {'lib/main.js':main, 'lib/preload-app.cjs':preload};
}

function parse(buffer) {
  const tree = JSON.parse(buffer.subarray(16,16+buffer.readUInt32LE(12)).toString('utf8'));
  const payload = buffer.subarray(8+buffer.readUInt32LE(4));
  const entry = name => name.split('/').reduce((node,key)=>node.files[key],tree);
  const read = name => {const item=entry(name); if(item.unpacked||item.link)throw new Error('Caption source must be packed.');return payload.subarray(Number(item.offset),Number(item.offset)+item.size);};
  return {tree,payload,entry,read};
}

function rebuild(original, replacements) {
  const data=parse(original);let offset=data.payload.length;const appended=[];
  for(const [name,text] of Object.entries(replacements)){
    const content=Buffer.from(text);const item=data.entry(name);
    item.offset=String(offset);item.size=content.length;offset+=content.length;appended.push(content);
    if(item.integrity){const blockSize=item.integrity.blockSize||4194304;item.integrity={algorithm:'SHA256',hash:sha(content),blockSize,blocks:[]};for(let i=0;i<content.length;i+=blockSize)item.integrity.blocks.push(sha(content.subarray(i,i+blockSize)));}
  }
  const json=Buffer.from(JSON.stringify(data.tree)),padding=(4-json.length%4)%4;
  const header=Buffer.alloc(8+json.length+padding);header.writeUInt32LE(4+json.length+padding,0);header.writeUInt32LE(json.length,4);json.copy(header,8);
  const size=Buffer.alloc(8);size.writeUInt32LE(4,0);size.writeUInt32LE(header.length,4);
  return Buffer.concat([size,header,data.payload,...appended]);
}

function verify(original, updated, replacements) {
  const before=parse(original),after=parse(updated);let checked=0;
  function walk(tree,prefix=''){
    for(const [name,item] of Object.entries(tree.files)){
      const file=prefix+name;
      if(item.files)walk(item,file+'/');
      else if(!item.unpacked&&!item.link){
        const expected=replacements[file]===undefined?before.read(file):Buffer.from(replacements[file]);
        if(!expected.equals(after.read(file)))throw new Error('Archive verification failed: '+file);checked++;
      }
    }
  }
  walk(before.tree);return checked;
}

function assertStopped(){
  const exe=path.join(appRoot,'DeepSeek Harness.exe');
  const output=execFileSync('powershell.exe',['-NoProfile','-Command',"$ErrorActionPreference='Stop'; Get-Process | Where-Object { $_.ProcessName -eq 'DeepSeek Harness' -and $_.Path -eq $env:INDUSTRIAL_DESKTOP_EXE } | Select-Object -ExpandProperty Id"],{encoding:'utf8',env:{...process.env,INDUSTRIAL_DESKTOP_EXE:exe},windowsHide:true}).trim();
  if(output)throw new Error('Close Harness before changing the desktop archive.');
}

function prepare(original){
  const originalHash=sha(original),supportedDesktop=SUPPORTED_DESKTOPS[originalHash];
  if(!supportedDesktop)throw new Error(`Desktop has changed. This adapter supports only hash-verified archives for ${Object.values(SUPPORTED_DESKTOPS).join(', ')}; no files changed.`);
  const source=parse(original);
  if(JSON.parse(source.read('package.json')).version!==supportedDesktop)throw new Error('Desktop version does not match its verified archive. No files changed.');
  const replacements=transform(source.read('lib/main.js').toString(),source.read('lib/preload-app.cjs').toString());
  const stage=path.join(root,'.validation/native-stage');fs.mkdirSync(stage,{recursive:true});
  for(const [name,text] of Object.entries(replacements)){const file=path.join(stage,path.basename(name));fs.writeFileSync(file,text);execFileSync(process.execPath,['--check',file],{windowsHide:true});}
  const updated=rebuild(original,replacements),verifiedEntries=verify(original,updated,replacements);
  return {originalHash,supportedDesktop,replacements,updated,verifiedEntries};
}

function check(){
  const original=fs.readFileSync(archive);
  if(fs.existsSync(stateFile)){
    const record=JSON.parse(fs.readFileSync(stateFile,'utf8'));
    if(sha(original)===record.patchedSha256){
      if(sha(fs.readFileSync(record.backupArchive))!==record.originalSha256)throw new Error('Original archive backup failed verification.');
      console.log(JSON.stringify({status:'already-installed',...record}));return;
    }
  }
  const prepared=prepare(original);
  console.log(JSON.stringify({status:'verified',supportedDesktop:prepared.supportedDesktop,originalSha256:prepared.originalHash,patchedSha256:sha(prepared.updated),verifiedEntries:prepared.verifiedEntries,changedEntries:Object.keys(prepared.replacements)}));
}

function install(){
  assertStopped();const original=fs.readFileSync(archive),originalHash=sha(original);
  if(fs.existsSync(stateFile)){
    const record=JSON.parse(fs.readFileSync(stateFile,'utf8'));
    if(originalHash===record.patchedSha256){console.log(JSON.stringify({status:'already-installed',...record}));return;}
  }
  const {supportedDesktop,replacements,updated,verifiedEntries}=prepare(original);
  const stamp=new Date().toISOString().replaceAll(/[:.]/g,'-'),backup=path.join(appRoot,'_backups','desktop-caption-'+stamp);
  fs.mkdirSync(backup,{recursive:true});const backupArchive=path.join(backup,'app.asar');fs.writeFileSync(backupArchive,original);
  if(sha(fs.readFileSync(archive))!==originalHash)throw new Error('Archive changed during backup. No files replaced.');
  const record={version:1,supportedDesktop,installedAt:new Date().toISOString(),archive,backupArchive,originalSha256:originalHash,patchedSha256:sha(updated),verifiedEntries,changedEntries:Object.keys(replacements)};
  const temp=archive+'.industrial.tmp';fs.writeFileSync(temp,updated);if(sha(fs.readFileSync(temp))!==record.patchedSha256)throw new Error('Temporary archive verification failed.');
  assertStopped();fs.renameSync(temp,archive);fs.mkdirSync(path.dirname(stateFile),{recursive:true});fs.writeFileSync(stateFile,JSON.stringify(record,null,2));fs.writeFileSync(path.join(backup,'restoration.json'),JSON.stringify(record,null,2));
  console.log(JSON.stringify({status:'installed',...record}));
}

function restore(){
  assertStopped();const record=JSON.parse(fs.readFileSync(stateFile,'utf8'));
  if(sha(fs.readFileSync(archive))!==record.patchedSha256)throw new Error('Current archive is no longer this adapter version. Refusing to overwrite an application update.');
  const original=fs.readFileSync(record.backupArchive);if(sha(original)!==record.originalSha256)throw new Error('Original archive backup failed verification.');
  const temp=archive+'.industrial-restore.tmp';fs.writeFileSync(temp,original);fs.renameSync(temp,archive);
  fs.writeFileSync(stateFile,JSON.stringify({...record,restoredAt:new Date().toISOString()},null,2));console.log(JSON.stringify({status:'restored',sha256:record.originalSha256}));
}
if(require.main===module){const action=process.argv[2];if(action==='check')check();else if(action==='install')install();else if(action==='restore')restore();else throw new Error('Use desktop-bridge.cjs check, install or restore');}
module.exports={transform,parse,rebuild,verify,MAIN_IPC,CHANNEL,SUPPORTED_DESKTOPS};
