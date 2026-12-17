window.__ModuleLoader__.load({
  id: 'dsh-industrial-acid-skin',
  factory: (require) => {
    const React = require('react');
    const { createPortal, flushSync } = require('react-dom');
    const h = React.createElement;
    const ID = 'dsh-industrial-acid-skin';
    const CSS = "__SKIN_CSS__";
    const MASTHEAD = "__MASTHEAD_SVG__";
    const SYMBOL = "__SYMBOL_SVG__";
    /*__MODULE_MAP__*/
    // The skin's stylesheet is authored against one build's module hashes. They differ between
    // DSH builds, so every token is rewritten to the hashes of the running build. Resolution
    // reads the live DOM: a selector can only match something already mounted, so the real class
    // names are guaranteed to be present by the time a query runs. When a module cannot be
    // identified the token is left alone, which looks exactly like the unpatched skin.
    // Only these decide the first paint. Every other module the skin touches belongs to a panel
    // that loads on demand (settings, plugin manager, deliverables), so waiting for it would
    // delay the skin indefinitely. Resolution is atomic per module, so a module that has not
    // loaded yet simply stays at its authored name and cannot half-apply.
    const authored = __AUTHORED_MODULES__;
    const structural = __STRUCTURAL_MODULES__;
    let cssCache = null;
    // A partial mapping is the dangerous state, not an empty one: the grid could reflow around
    // components that are not yet styled. Painting waits for the structural modules, which is
    // the point where the layout is finally coherent. The wait is bounded: if one of them is
    // never published (a build that does not use that module at all), the skin would otherwise
    // never appear, so after a short grace period the best mapping available is used instead.
    let started = Date.now();
    const resolveStyles = () => {
      let mapping = new Map();
      let complete = false;
      try {
        const inventory = modulesFromDocument(document, ID);
        mapping = mapModules(CSS, inventory);
        complete = structural.every(prefix => mapping.has(prefix));
        if (!complete && mapping.size && Date.now() - started > 4000) complete = true;
      } catch { mapping = new Map(); }
      // Only reached after an invalidation, which itself only happens when a class name that was
      // never seen before appears. The rewrite cost is therefore paid a handful of times per
      // session instead of on every render.
      cssCache = { css: complete ? rewrite(CSS, mapping) : '', mapping, complete };
      return cssCache;
    };
    // Empty is a legitimate intermediate answer: the tree may not be mounted yet. It is cached
    // like any other result and refreshed once new class names appear (see the observer below).
    const currentMapping = () => cssCache ?? resolveStyles();
    const resolvedCss = () => currentMapping().css;
    // Inline query selectors such as `.wnFoaW_projectRow` use the same resolution. Rewriting a
    // selector with a partial mapping would point it at the wrong module, so it waits for the
    // complete set and otherwise falls back to the authored name.
    const moduleSelector = selector => {
      const { mapping, complete } = currentMapping();
      return complete && mapping.size ? rewrite(selector, mapping) : selector;
    };
    // classList checks take a bare class name rather than a selector, so they need their own
    // resolution. Without it the sidebar state machine never sees the classes it looks for, the
    // colour-strip layout never activates, and only the classic layout survives.
    const moduleClass = name => {
      const { mapping, complete } = currentMapping();
      const split = name.lastIndexOf('_');
      if (!complete || !mapping.size || split < 1) return name;
      const next = mapping.get(name.slice(0, split));
      return next ? next + name.slice(split) : name;
    };
    // Discard the cached resolution; the next read recomputes it from the current DOM.
    const invalidateModules = () => { cssCache = null; };
    const paintStyle = (style, palette) => {
      if (!style) return;
      const css = currentMapping().css + '\n' + palette;
      if (style.textContent === css) return;
      style.textContent = css;
    };

    /*__WORKSPACE_CORE__*/
    /*__MOTION_CORE__*/
    /*__SHELL_CORE__*/
    /*__SIDEBAR_CORE__*/
    /*__MODEL_CORE__*/
    const PREF = `${ID}:canvas`;
    const PALETTE_PREF = `${ID}:palettes`;
    const MOTION_PREF = `${ID}:motion`;
    const SOUND_PREF = `${ID}:sound`;
    const SIDEBAR_PREF = `${ID}:sidebar-style`;
    const WORKSPACE_ACCENT_PREF = `${ID}:workspace-accent`;
    const COLOR_SET_PREF = `${ID}:workspace-color-set`;
    // Contract mode: one of the six factions, or null for the custom day/night skin.
    const FACTION_PREF = `${ID}:faction`;
    // Model catalogue ordering: group by provider (default), or keep the host's flat order.
    const MODEL_LIST_PREF = `${ID}:model-list`;
    // Provider stripe: a stable hue on the left of each model row, or none.
    const PROVIDER_STRIPE_PREF = `${ID}:provider-stripe`;
    // Per-provider stripe colours chosen in the settings panel; an absent id falls back to the hue.
    const PROVIDER_COLORS_PREF = `${ID}:provider-colors`;
    const normalizeWorkspaceAccent = value => value === 'off' ? 'off' : 'on';
    const normalizeSidebar = value => value === 'classic' ? 'classic' : 'next';
    const NS = 'industrial.acid';
    /*__PALETTE_CORE__*/
    /*__TOKEN_ACTIVITY_CORE__*/
    /*__MARATHON_CORE__*/
    const dictionaries = {
      zh: { 'workspace': '工作区', 'none': '未选择工作区', 'plugins': '插件', 'settings': '设置', 'canvas': '皮肤外观', 'canvas.description': '白天与黑天切换整套皮肤；跟随应用使用原有外观设置。', 'paper': '白天', 'night': '黑天', 'adaptive': '跟随应用', 'local': '本地工作区', 'palette': '调色盘', 'palette.description': '调整即生效，白天与黑天分别保存。', 'accent': '待机色', 'signal': '交互色', 'surface': '阅读背景', 'text': '正文色', 'acid': '经典酸性', 'orange': '工业橙', 'polar': '极地信号', 'reset': '恢复默认', 'contrast': '正文对比度', 'adjusted': '已增强正文对比度，实际颜色', 'hex': 'HEX 色值', 'motion': '动效', 'sound': '音效', 'sound.full': '开启', 'sound.quiet': '轻声', 'sound.off': '关闭', 'full': '完整', 'quiet': '克制', 'off': '停止' },
      en: { 'workspace': 'WORKSPACE', 'none': 'No workspace selected', 'plugins': 'Plugins', 'settings': 'Settings', 'canvas': 'Skin appearance', 'canvas.description': 'Day and night switch the entire skin. Follow app uses the existing appearance setting.', 'paper': 'Day', 'night': 'Night', 'adaptive': 'Follow app', 'local': 'LOCAL WORKSPACE', 'palette': 'Palette', 'palette.description': 'Updates immediately. Day and night palettes are saved separately.', 'accent': 'Standby color', 'signal': 'Interaction', 'surface': 'Reading canvas', 'text': 'Text', 'acid': 'Classic acid', 'orange': 'Industrial orange', 'polar': 'Polar signal', 'reset': 'Reset palette', 'contrast': 'Text contrast', 'adjusted': 'Text contrast enhanced; effective color', 'hex': 'HEX color', 'motion': 'Motion', 'sound': 'Sound', 'sound.full': 'On', 'sound.quiet': 'Quiet', 'sound.off': 'Off', 'full': 'Full', 'quiet': 'Quiet', 'off': 'Off' }
    };

    Object.assign(dictionaries.zh, { 'wsAccent': '工作区配色', 'wsAccent.description': '整套皮肤跟随当前工作区的颜色；悬停其他色条时只点亮那一条。关闭后固定使用待机色。', 'wsAccent.on': '跟随工作区', 'wsAccent.off': '固定调色盘', 'ws.collapse': '收起为色线', 'ws.expand': '展开工作区' });
    Object.assign(dictionaries.en, { 'wsAccent': 'Workspace colors', 'wsAccent.description': 'The whole skin follows the current workspace color; hovering another strip lights only that strip. Off keeps the standby color.', 'wsAccent.on': 'Follow workspace', 'wsAccent.off': 'Fixed palette', 'ws.collapse': 'Collapse to lines', 'ws.expand': 'Expand workspaces' });
    Object.assign(dictionaries.zh, { 'cs.title': '配色盘', 'cs.key': '配色盘', 'cs.workspaces': '工作区色票', 'cs.sets': '色票组 · 新工作区自动分到的颜色', 'cs.neon': '霓虹', 'cs.industrial': '工业', 'cs.polar': '极地', 'cs.resetAuto': '恢复自动', 'cs.canvas': '阅读画布', 'cs.signal': '互动与待机', 'signal.description': '按钮、链接、焦点框', 'standby.description': '没有选任何工作区时（首页、设置）使用', 'cs.followNote': '固定＝全局使用待机色', 'cs.live': '改动即时生效', 'sys.label': '系统抽屉' });
    Object.assign(dictionaries.en, { 'cs.title': 'Palette', 'cs.key': 'Palette', 'cs.workspaces': 'Workspace colors', 'cs.sets': 'Color set · colors new workspaces are dealt', 'cs.neon': 'Neon', 'cs.industrial': 'Industrial', 'cs.polar': 'Polar', 'cs.resetAuto': 'Back to auto', 'cs.canvas': 'Reading canvas', 'cs.signal': 'Signal & standby', 'signal.description': 'Buttons, links, focus rings', 'standby.description': 'Used when no workspace is open (home, settings)', 'cs.followNote': 'Fixed = the standby color everywhere', 'cs.live': 'Changes apply immediately', 'sys.label': 'System drawer' });
    Object.assign(dictionaries.zh, { 'ws.color': '工作区颜色', 'ws.color.reset': '恢复默认', 'ws.working': '工作中', 'ws.done': '完成未读', 'ws.attention': '等待确认', 'sidebarStyle': '工作区样式', 'sidebarStyle.description': '切换后立即生效，并保留现有工作区和会话。', 'sidebarStyle.next': '新版色条', 'sidebarStyle.classic': '经典工作区' });
    Object.assign(dictionaries.en, { 'ws.color': 'Workspace color', 'ws.color.reset': 'Reset color', 'ws.working': 'Working', 'ws.done': 'Unread completion', 'ws.attention': 'Needs input', 'sidebarStyle': 'Workspace style', 'sidebarStyle.description': 'Applies immediately and keeps existing workspaces and conversations.', 'sidebarStyle.next': 'Color strips', 'sidebarStyle.classic': 'Classic workspaces' });
    Object.assign(dictionaries.zh,{'ops.unread':'未读'});
    Object.assign(dictionaries.en,{'ops.unread':'Unread'});
    Object.assign(dictionaries.zh, {'ops.open':'打开会话','ops.pick':'选择会话','ops.close':'关闭','ops.untitled':'未命名会话','ops.agents':'子智能体工作中','ops.empty':'这个工作区已没有待处理的会话。','ops.subagent':'个子智能体正在运行','ops.subagents':'个子智能体正在运行'});
    Object.assign(dictionaries.en, {'ops.open':'Open session','ops.pick':'Choose session','ops.close':'Close','ops.untitled':'Untitled session','ops.agents':'Subagents running','ops.empty':'No sessions need attention in this workspace.','ops.subagent':'subagent running','ops.subagents':'subagents running'});

    Object.assign(dictionaries.zh, { ...FACTION_SLOGANS.zh, 'contract': '合约', 'contract.pick': '选择合约', 'cs.custom': '自订', 'contract.paused': '合约生效中：自订配色已暂停，解约后恢复。', 'contract.title': '合约 · 选择雇主', 'contract.note': '与「自订」二选一：签下合约后由公司决定整套外观与明暗，白天／黑天和工作区配色暂停；解约回到自订。', 'contract.release': '解约 · 回到自订', 'contract.current': '当前合约', 'contract.custom': '自订' });
    Object.assign(dictionaries.en, { ...FACTION_SLOGANS.en, 'contract': 'Contract', 'contract.pick': 'Choose contract', 'cs.custom': 'Custom', 'contract.paused': 'Under contract: custom colours are paused until you release it.', 'contract.title': 'Contract · choose an employer', 'contract.note': 'The alternative to Custom: under contract the faction decides the whole look and its own day or night; day/night and workspace colours pause. Release to return to Custom.', 'contract.release': 'Release · back to Custom', 'contract.current': 'Current contract', 'contract.custom': 'Custom' });
    Object.assign(dictionaries.zh, { 'cs.marks': '工作区图标', 'cs.markAuto': '按工作区编号生成' });
    Object.assign(dictionaries.en, { 'cs.marks': 'Workspace icon', 'cs.markAuto': 'Generated from the workspace id' });
    Object.assign(dictionaries.zh, {
      'modelList': '模型列表', 'modelList.description': '按供应商排列模型，或保留原有顺序。',
      'modelList.clustered': '按供应商分组', 'modelList.flat': '平铺',
      'providerStripe': '供应商色条', 'providerStripe.description': '列表左侧按供应商显示一条稳定色条。',
      'providerStripe.auto': '自动', 'providerStripe.off': '关闭',
      'providerColors': '供应商色', 'providerColors.description': '按供应商指定色条颜色；未指定的沿用自动色相。',
      'providerColors.edit': '自定义颜色', 'providerColors.empty': '模型列表尚未加载，先打开一次模型选择。'
    });
    Object.assign(dictionaries.en, {
      'modelList': 'Model list', 'modelList.description': 'Group models by provider, or keep the host order.',
      'modelList.clustered': 'Grouped by provider', 'modelList.flat': 'Flat',
      'providerStripe': 'Provider stripe', 'providerStripe.description': 'A stable hue stripe on the left of each model row.',
      'providerStripe.auto': 'Auto', 'providerStripe.off': 'Off',
      'providerColors': 'Provider colours', 'providerColors.description': 'Pick a stripe colour per provider; unset ones keep the automatic hue.',
      'providerColors.edit': 'Custom colours', 'providerColors.empty': 'The catalogue has not loaded yet. Open the model selector once.'
    });

    // Semantic statuses are intentionally owned by the original application.
    function tokenOverrides(canvas, inputPalettes) {
      const palettes = normalizePalettes(inputPalettes);
      const day = makeScheme('day', palettes.day), night = makeScheme('night', palettes.night);
      const pair = (light, dark = light) => canvas === 'night' ? { light: dark, dark } : { light, dark: canvas === 'adaptive' ? dark : light };
      const result = {};
      for (const [name, light] of Object.entries(day.tokens)) result[name] = pair(light, night.tokens[name]);
      result['--dsw-radius-xs'] = pair('1px');
      for (const key of ['sm', 'md', 'lg', 'xl', 'panel']) result[`--dsw-radius-${key}`] = pair('2px');
      result['--dsw-elevation-prominent'] = pair('4px 4px 0 #121711');
      result['--dsw-specific-input-major-shadow'] = pair('none');
      return result;
    }

    function workspaceContext(items, current, numbers) {
      const index = items.findIndex(item => item.sessionIds?.includes(current));
      return index < 0 ? null : { index: numbers?.[String(items[index].workspaceId)] ?? index + 1, workspaceId: items[index].workspaceId, title: items[index].title || items[index].name || items[index].path?.split(/[\\/]/).filter(Boolean).at(-1) || '' };
    }

    function apply(ctx, config = {}) {
      let preferences = { canvas: normalizeCanvas(config.canvas), palettes: normalizePalettes(), motion: 'full', sound: 'full', sidebarStyle: 'next', workspaceColors: {}, workspaceMarks: {}, workspaceAccent: 'on', colorSet: 'neon', faction: null };
      try {
        const stored = localStorage.getItem(PREF);
        if (['paper', 'night', 'adaptive'].includes(stored)) preferences.canvas = stored;
      } catch { /* Storage can be unavailable in a private browser context. */ }
      try { preferences.palettes = storedPalettes(JSON.parse(localStorage.getItem(PALETTE_PREF))); } catch { /* Recover a malformed palette with safe defaults. */ }
      try { const storedMotion=localStorage.getItem(MOTION_PREF);if(['full','quiet','off'].includes(storedMotion))preferences.motion=storedMotion; } catch {}
      try { preferences.sound = normalizeSound(localStorage.getItem(SOUND_PREF)); } catch {}
      try { preferences.sidebarStyle = normalizeSidebar(localStorage.getItem(SIDEBAR_PREF)); } catch {}
      try { preferences.workspaceColors = normalizeWorkspaceColors(JSON.parse(localStorage.getItem(WORKSPACE_COLORS_PREF))); } catch {}
      try { preferences.workspaceMarks = normalizeWorkspaceMarks(JSON.parse(localStorage.getItem(WORKSPACE_MARKS_PREF))); } catch {}
      try { preferences.workspaceAccent = normalizeWorkspaceAccent(localStorage.getItem(WORKSPACE_ACCENT_PREF)); } catch {}
      try { preferences.colorSet = normalizeColorSet(localStorage.getItem(COLOR_SET_PREF)); } catch {}
      try { preferences.faction = normalizeFaction(localStorage.getItem(FACTION_PREF)); } catch {}
      function readProviderPreferences() {
        const saved = { modelList: 'clustered', providerStripe: 'auto', providerColors: {} };
        try { saved.modelList = localStorage.getItem(MODEL_LIST_PREF) === 'flat' ? 'flat' : 'clustered'; } catch {}
        try { saved.providerStripe = localStorage.getItem(PROVIDER_STRIPE_PREF) === 'off' ? 'off' : 'auto'; } catch {}
        try { const raw = localStorage.getItem(PROVIDER_COLORS_PREF); const parsed = raw ? JSON.parse(raw) : {}; if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) saved.providerColors = parsed; } catch {}
        return saved;
      }
      Object.assign(preferences, readProviderPreferences());
      setIdentitySet(preferences.colorSet, factionRamp(preferences.faction), preferences.faction);
      // Runtime only: the colour of the current workspace, or of the strip being hovered. It never
      // reaches storage, so the saved palette stays the user's acid default.
      let workspaceAccent = null;
      // Memoised so subscribers only re-render when the palette or the accent actually changed.
      let accentMemo = { palettes: null, accent: null, value: null };
      const effectivePalettes = () => {
        // A contract owns the whole palette; workspace colours stay on their strips only.
        if (preferences.faction) return factionPalettes(preferences.faction);
        if (preferences.workspaceAccent !== 'on' || !workspaceAccent) return preferences.palettes;
        if (accentMemo.palettes !== preferences.palettes || accentMemo.accent !== workspaceAccent) accentMemo = { palettes: preferences.palettes, accent: workspaceAccent, value: accentPalettes(preferences.palettes, workspaceAccent) };
        return accentMemo.value;
      };
      // Strips need the native workspace rows; classic lists may have selected flat grouping.
      // Returns whether the host view accepted the grouping. It is undefined until the workspace
      // view mounts, which a cold start routinely outruns; the mount effect retries instead of
      // silently leaving the sidebar on the native grouping.
      const activateSidebar=style=>{
        if(style!=='next')return true;
        const view=ctx.uiWorkspace?.view;
        if(!view?.setGroupBy)return false;
        try{view.setGroupBy('workspace');return true;}catch{return false;}
      };
      ctx.effect(()=>{
        if(!activateSidebar(preferences.sidebarStyle)){
          let cancelled=false,tries=0;
          const attempt=()=>{
            if(cancelled)return;
            if(activateSidebar(preferences.sidebarStyle))return;
            if(++tries<=8)setTimeout(attempt,250*tries);
          };
          attempt();
          return()=>{cancelled=true;};
        }
      },`${ID}: workspace grouping`);
      const reduce=window.matchMedia?.('(prefers-reduced-motion: reduce)');
      const getMotion=()=>reduce?.matches?'off':preferences.motion;
      // Interface sounds: one bank for the skin, opened by the effect below; anything may ask it for a cue.
      let skinSound=null,linkBus=null;
      const cueSound=name=>{
        // A skipped contract reaches the seal while the scanner can still be running.
        if(name==='seal'){linkBus?.fade();linkBus=null;}
        if(name==='link')linkBus=skinSound?.bus();
        skinSound?.play(name,{bus:name==='link'?linkBus:null});
      };
      let motionController;
      const height = Number.isFinite(config.mastheadHeight) ? Math.max(96, Math.min(260, config.mastheadHeight)) : 128;
      let refreshTokens, ownedStyle;
      const listeners = new Set();
      const themeSnapshot = () => ctx.theme.getTheme();
      // A contract fixes its own canvas: NuCaloric and Sekiguchi are printed on paper, the rest are dark.
      const currentMode = (snapshot = themeSnapshot()) => factionMode(preferences.faction) ?? resolveMode(preferences.canvas, snapshot.active.colorScheme);
      const tokenCanvas = () => preferences.faction ? (factionMode(preferences.faction) === 'day' ? 'paper' : 'night') : preferences.canvas;
      let view = { ...preferences, effectiveMotion: getMotion(), mode: currentMode(), effectivePalettes: effectivePalettes() };
      const subscribe = listener => { listeners.add(listener); return () => listeners.delete(listener); };
      const getSnapshot = () => view;
      const useAppearance = () => React.useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

      // Re-resolve after the DOM gained class names, then repaint only if the mapping moved.
      const refreshStyles = () => {
        if (!ownedStyle) return;
        invalidateModules();
        syncAppearance();
      };
      function syncAppearance(snapshot = themeSnapshot()) {
        const mode = currentMode(snapshot);
        const palettes = effectivePalettes();
        const scheme = makeScheme(mode, palettes[mode]);
        if (ownedStyle) {
          paintStyle(ownedStyle, 'html[data-industrial-acid]{' + Object.entries(scheme.variables).map(([key, value]) => `${key}:${value}`).join(';') + '}');
          document.documentElement.setAttribute('data-industrial-canvas', preferences.canvas);
          document.documentElement.setAttribute('data-industrial-mode', mode);
          if (preferences.faction) document.documentElement.setAttribute('data-acid-faction', preferences.faction);
          else document.documentElement.removeAttribute('data-acid-faction');
          document.documentElement.setAttribute('data-industrial-motion',getMotion());
          if(getMotion()==='off')motionController?.cancel();
        }
        if (view.canvas !== preferences.canvas || view.palettes !== preferences.palettes || view.mode !== mode || view.motion !== preferences.motion || view.sound !== preferences.sound || view.effectiveMotion !== getMotion() || view.sidebarStyle !== preferences.sidebarStyle || view.modelList !== preferences.modelList || view.providerStripe !== preferences.providerStripe || view.providerColors !== preferences.providerColors || view.workspaceColors !== preferences.workspaceColors || view.workspaceAccent !== preferences.workspaceAccent || view.colorSet !== preferences.colorSet || view.faction !== preferences.faction || view.effectivePalettes !== palettes) {
          view = { ...preferences, mode, effectiveMotion: getMotion(), effectivePalettes: palettes };
          for (const listener of listeners) listener();
        }
      }
      function updateAppearance(next) {
        const updated = { canvas: normalizeCanvas(next.canvas ?? preferences.canvas), palettes: normalizePalettes(next.palettes ?? preferences.palettes), motion: ['full','quiet','off'].includes(next.motion)?next.motion:preferences.motion, sound: normalizeSound(next.sound ?? preferences.sound), sidebarStyle: normalizeSidebar(next.sidebarStyle ?? preferences.sidebarStyle), workspaceColors: normalizeWorkspaceColors(next.workspaceColors ?? preferences.workspaceColors), workspaceMarks: normalizeWorkspaceMarks(next.workspaceMarks ?? preferences.workspaceMarks), workspaceAccent: normalizeWorkspaceAccent(next.workspaceAccent ?? preferences.workspaceAccent), colorSet: normalizeColorSet(next.colorSet ?? preferences.colorSet), modelList: next.modelList ?? preferences.modelList, providerStripe: next.providerStripe ?? preferences.providerStripe, providerColors: next.providerColors && typeof next.providerColors === 'object' ? next.providerColors : preferences.providerColors, faction: next.faction === undefined ? preferences.faction : normalizeFaction(next.faction) };
        if(next.sidebarStyle==='next')activateSidebar('next');
        if (JSON.stringify(updated) === JSON.stringify(preferences)) return;
        preferences = updated;setIdentitySet(preferences.colorSet, factionRamp(preferences.faction), preferences.faction);
        try {
          localStorage.setItem(PREF, preferences.canvas);
          localStorage.setItem(PALETTE_PREF, JSON.stringify(preferences.palettes));
          localStorage.setItem(MOTION_PREF, preferences.motion);
          localStorage.setItem(SOUND_PREF, preferences.sound);
          localStorage.setItem(SIDEBAR_PREF, preferences.sidebarStyle);
          localStorage.setItem(WORKSPACE_COLORS_PREF, JSON.stringify(preferences.workspaceColors));
          localStorage.setItem(WORKSPACE_MARKS_PREF, JSON.stringify(preferences.workspaceMarks));
          localStorage.setItem(WORKSPACE_ACCENT_PREF, preferences.workspaceAccent);
          localStorage.setItem(COLOR_SET_PREF, preferences.colorSet);
          localStorage.setItem(MODEL_LIST_PREF, preferences.modelList);
          localStorage.setItem(PROVIDER_STRIPE_PREF, preferences.providerStripe);
          localStorage.setItem(PROVIDER_COLORS_PREF, JSON.stringify(preferences.providerColors));
          if (preferences.faction) localStorage.setItem(FACTION_PREF, preferences.faction); else localStorage.removeItem(FACTION_PREF);
        } catch { /* Changes remain usable in this session if storage is blocked. */ }
        refreshTokens?.();
      }
      const setWorkspaceColor=(id,color)=>{
        const colors={...preferences.workspaceColors};
        if(color===null)delete colors[id];else{const hex=normalizeHex(color,null);if(!hex)return;colors[id]=hex;}
        updateAppearance({workspaceColors:colors});
      };
      // The user's own choice replaces the id-derived mark; null hands the workspace back to AUTO.
      const setWorkspaceMark=(id,choice)=>{
        const marks={...preferences.workspaceMarks};
        if(choice===null)delete marks[id];else if(MARK_CANDIDATE_BY_ID.has(choice))marks[id]=choice;else return;
        updateAppearance({workspaceMarks:marks});
      };
      // The masthead reports the current workspace (or hover preview) colour; null returns to the palette.
      const setWorkspaceAccent=color=>{
        const hex=normalizeHex(color,null);
        if(hex===workspaceAccent)return;
        workspaceAccent=hex;
        if(preferences.workspaceAccent==='on')(refreshTokens??syncAppearance)();
      };

      const activityStore = createTokenActivityStore(ctx);
      // Secret terminal progress holds egg IDs and timestamps only; composer text never reaches it.
      const marathonStore = createMarathonStore();
      const useMarathon = () => React.useSyncExternalStore(marathonStore.subscribe, marathonStore.get, marathonStore.get);
      let marathonDirector;
      const playMarathon = (id, info) => marathonDirector?.play(id, info);
      // Workspace strips loop while a session works or has an unread completion. uiSession is a deferred
      // inject: without it the skin still loads and the strips stay static.
      const workspaceStatus = createStatusRelay();
      ctx.inject(['uiSession','uiSession.sessionStatus'], child => child.effect(() => { workspaceStatus.attach(child.uiSession?.sessionStatus); return () => workspaceStatus.attach(null); }, `${ID}: workspace activity`));
      ctx.effect(() => ctx.locale.register(NS, { zh:{...dictionaries.zh,...MODEL_DICTIONARIES.zh,...ACTIVITY_DICTIONARIES.zh,...MARATHON_DICTIONARIES.zh}, en:{...dictionaries.en,...MODEL_DICTIONARIES.en,...ACTIVITY_DICTIONARIES.en,...MARATHON_DICTIONARIES.en} }), `${ID}: locale`);
      ctx.effect(() => {
        const root = document.documentElement;
        const previous = { enabled: root.getAttribute('data-industrial-acid'), canvas: root.getAttribute('data-industrial-canvas'), mode: root.getAttribute('data-industrial-mode'), shell: root.getAttribute('data-industrial-shell'), motion: root.getAttribute('data-industrial-motion'), motionSet: root.getAttribute('data-industrial-motion-set'), chrome: root.getAttribute('data-acid-chrome'), height: root.style.getPropertyValue('--acid-header-max'), priority: root.style.getPropertyPriority('--acid-header-max') };
        const style = document.createElement('style');
        style.dataset.pluginCss = `${ID}/skin.css`;
        style.dataset.plugin = ID;
        ownedStyle = style;
        root.setAttribute('data-industrial-acid', '');root.setAttribute('data-industrial-shell','planar-v2');root.setAttribute('data-industrial-motion-set','accepted-r3');
        // Marathon chrome: graphite surfaces with colour as a signal, filled empty space, inverted
        // selection and tag-style labels (src/chrome.css). Keyed on its own attribute so it can
        // become a user choice without touching the rest of the stylesheet.
        root.setAttribute('data-acid-chrome','marathon');
        // The stylesheet keys the traffic-light band on the platform, so the attribute has to be
        // present before the first paint. The desktop host publishes one of its own; only fill the
        // gap. `navigator` is absent in the test sandbox, which mounts this effect without a page.
        if (root.getAttribute('data-platform') == null) {
          const platform = typeof navigator === 'undefined' ? '' : navigator.userAgentData?.platform || navigator.platform || '';
          root.setAttribute('data-platform', /Mac/i.test(platform) ? 'darwin' : 'other');
        }
        syncAppearance();
        root.style.setProperty('--acid-header-max', `${height}px`);
        document.head.appendChild(style);
        // Harness's home whale letters its code once, on the first click, using whatever font has
        // loaded by then; a canvas never triggers a web-font load itself. Load the cipher up front.
        document.fonts?.load?.('7px "Acid Cipher"').catch(() => {});
        // Host stylesheets are injected around the same time and carry each module's complete
        // class list, so the first resolution can already be correct. They may arrive slightly
        // after this plugin, so newly added <style> elements are watched too; a resolution that
        // gains modules triggers one repaint. Token streaming only adds text nodes and elements,
        // which are ignored here, so the expensive path is not taken on every keystroke.
        // Host stylesheets are injected lazily, one per module, as bundles load. The skin holds
        // the paint back until every module it was authored against has appeared, so a late
        // bundle only ever adds to a correct picture; an incomplete one is never shown.
        // A sweep is coalesced to one animation frame, and a rewrite re-parses the whole injected
        // stylesheet, so a burst of late bundles is throttled to one rewrite per second. The
        // trailing timer preserves the final insertion even after the startup retry has fired.
        let sweep = 0, trailing = 0, lastSweep = -Infinity;
        const queueSweep = () => {
          sweep = requestAnimationFrame(() => { sweep = 0; lastSweep = Date.now(); refreshStyles(); });
        };
        const hostStyle = node => node?.nodeType === 1 && node.tagName === 'STYLE' && node !== style;
        const observer = new MutationObserver(records => {
          if (sweep || trailing) return;
          const relevant = records.some(record => {
            const target = record.target?.nodeType === 3 ? record.target.parentNode : record.target;
            if (target === style) return false;
            return hostStyle(target) || [...record.addedNodes || [], ...record.removedNodes || []]
              .some(node => hostStyle(node) || [...node.querySelectorAll?.('style') || []].some(hostStyle));
          });
          if (!relevant) return;
          const delay = 1000 - (Date.now() - lastSweep);
          if (delay > 0) trailing = setTimeout(() => { trailing = 0; queueSweep(); }, delay);
          else queueSweep();
        });
        // characterData is not watched: token streaming rewrites text nodes several times a second
        // and never inserts a stylesheet, so those records were pure observer traffic.
        observer.observe(document.head, { childList: true, subtree: true });
        // Some bundles append their stylesheet to <body> instead of <head>.
        observer.observe(document.body, { childList: true, subtree: true });
        // A missing structural module must not leave the initial stylesheet blank indefinitely.
        // Explicitly retry once after the bounded four-second grace period.
        const settleTimer = setTimeout(refreshStyles, 4100);
        return () => {
          observer.disconnect();
          clearTimeout(settleTimer);
          if (trailing) clearTimeout(trailing);
          if (sweep) cancelAnimationFrame(sweep);
          style.remove();
          ownedStyle = undefined;
          for (const [key, value] of [['data-industrial-acid', previous.enabled], ['data-industrial-canvas', previous.canvas], ['data-industrial-mode', previous.mode], ['data-industrial-shell', previous.shell], ['data-industrial-motion', previous.motion], ['data-acid-chrome', previous.chrome], ['data-industrial-motion-set', previous.motionSet], ['data-acid-faction', null], ['data-acid-fglitch', null]]) {
            if (value === null) root.removeAttribute(key); else root.setAttribute(key, value);
          }
          if (previous.height) root.style.setProperty('--acid-header-max', previous.height, previous.priority); else root.style.removeProperty('--acid-header-max');
        };
      }, `${ID}: owned stylesheet and root attributes`);
      ctx.on('theme/change', syncAppearance);
      ctx.effect(() => {
        const onStorage = event => {
          if (event.key !== PREF && event.key !== PALETTE_PREF && event.key !== MOTION_PREF && event.key !== SOUND_PREF && event.key !== SIDEBAR_PREF && event.key !== WORKSPACE_COLORS_PREF && event.key !== WORKSPACE_MARKS_PREF && event.key !== WORKSPACE_ACCENT_PREF && event.key !== COLOR_SET_PREF && event.key !== MODEL_LIST_PREF && event.key !== PROVIDER_STRIPE_PREF && event.key !== PROVIDER_COLORS_PREF && event.key !== FACTION_PREF && event.key !== null) return;
          try {
            preferences = { ...readProviderPreferences(), canvas: normalizeCanvas(localStorage.getItem(PREF) ?? config.canvas), palettes: storedPalettes(JSON.parse(localStorage.getItem(PALETTE_PREF))), motion: ['full','quiet','off'].includes(localStorage.getItem(MOTION_PREF))?localStorage.getItem(MOTION_PREF):'full', sound: normalizeSound(localStorage.getItem(SOUND_PREF)), sidebarStyle: normalizeSidebar(localStorage.getItem(SIDEBAR_PREF)), workspaceColors: normalizeWorkspaceColors(JSON.parse(localStorage.getItem(WORKSPACE_COLORS_PREF))), workspaceMarks: normalizeWorkspaceMarks(JSON.parse(localStorage.getItem(WORKSPACE_MARKS_PREF))), workspaceAccent: normalizeWorkspaceAccent(localStorage.getItem(WORKSPACE_ACCENT_PREF)), colorSet: normalizeColorSet(localStorage.getItem(COLOR_SET_PREF)), faction: normalizeFaction(localStorage.getItem(FACTION_PREF)) };
            setIdentitySet(preferences.colorSet, factionRamp(preferences.faction), preferences.faction);
            if(event.key===SIDEBAR_PREF||event.key===null)activateSidebar(preferences.sidebarStyle);
            refreshTokens?.();
          } catch { /* Keep the last usable colors after malformed external data. */ }
        };
        window.addEventListener('storage', onStorage);
        return () => { window.removeEventListener('storage', onStorage); listeners.clear(); };
      }, `${ID}: palette storage subscription`);
      ctx.effect(() => {
        let dispose = ctx.theme.overrideTokens(ID, tokenOverrides(tokenCanvas(), effectivePalettes()));
        refreshTokens = () => {
          const next = ctx.theme.overrideTokens(ID, tokenOverrides(tokenCanvas(), effectivePalettes()));
          dispose();
          dispose = next;
          syncAppearance();
        };
        return () => { refreshTokens = undefined; dispose(); };
      }, `${ID}: theme layer`);

      function ModeIcon({ value }) {
        const paths = { paper: 'M8 1v2m0 10v2M1 8h2m10 0h2M3 3l1.4 1.4m7.2 7.2L13 13M3 13l1.4-1.4M11.6 4.4 13 3', night: 'M12.8 10.5A5.7 5.7 0 0 1 5.5 3.2 5.7 5.7 0 1 0 12.8 10.5Z', adaptive: 'M2 2h12v9H2ZM5 14h6m-3-3v3' };
        return h('svg', { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', strokeWidth: 1.3, 'aria-hidden': true }, value === 'paper' ? h('circle', { cx: 8, cy: 8, r: 3 }) : null, h('path', { d: paths[value] }));
      }
      function AppearanceFooter({ wide, t }) {
        const state = useAppearance();const [paletteOpen,setPaletteOpen]=React.useState(false);
        const tokens=React.useSyncExternalStore(activityStore.subscribe,activityStore.getSnapshot,activityStore.getSnapshot),sys=sysStatus(tokens);
        const [pinned,setPinned]=React.useState(false),drawer=React.useRef(null),bodyId=React.useId();
        const [rail,setRail]=React.useState(document.documentElement.getAttribute('data-acid-sidebar')==='next'),transition=React.useRef(null);
        React.useLayoutEffect(()=>{const root=document.documentElement,sync=()=>setRail(root.getAttribute('data-acid-sidebar')==='next');const observer=new MutationObserver(sync);observer.observe(root,{attributes:true,attributeFilter:['data-acid-sidebar']});sync();return()=>observer.disconnect();},[]);
        React.useEffect(()=>()=>transition.current?.finish(false),[]);
        const changeDrawer=open=>{const area=drawer.current?.closest(moduleSelector('.wtg9ga_footArea'));if(open){if(area?.dataset.acidClosing)transition.current=activeAcceptedMotion?.reopenSurface(area);setPinned(true);}else if(area&&activeAcceptedMotion)transition.current=activeAcceptedMotion.closeSurface(area,()=>setPinned(false),'menu',true);else setPinned(false);};
        // NEXT: palette, day/night and the native "More" live in a bottom drawer.
        React.useLayoutEffect(()=>{const area=drawer.current?.closest(moduleSelector('.wtg9ga_footArea'));if(!area||state.sidebarStyle!=='next'||!rail)return;area.setAttribute('data-acid-drawer',pinned?'open':'closed');if(pinned)transition.current=activeAcceptedMotion?.mask(area,{kind:'menu'});return()=>{transition.current?.finish(false);area.removeAttribute('data-acid-drawer');};},[pinned,wide,state.sidebarStyle,rail]);
        const modes=h('div', { className: `acid-mode-switch${wide ? '' : ' acid-mode-switch-rail'}`, role: 'group', 'aria-label': t('canvas') },
            ...['paper', 'night', 'adaptive'].map(value => h('button', { key: value, type: 'button', 'data-appearance-option': value, title: t(value), 'aria-label': t(value), 'aria-pressed': !state.faction && state.canvas === value, onClick: () => updateAppearance({ canvas: value, faction: null }) }, h(ModeIcon, { value }), wide ? h('span', null, t(value)) : null)),
            h('button', { key: 'contract', type: 'button', 'data-appearance-option': 'contract', title: t('contract'), 'aria-label': t('contract'), 'aria-pressed': !!state.faction, 'aria-haspopup': 'dialog', onClick: () => window.dispatchEvent(new CustomEvent('acid-contract-open')) }, state.faction ? h(FactionLogo, { id: state.faction }) : h(ModeIcon, { value: 'adaptive' }), wide ? h('span', null, state.faction ? FACTIONS[state.faction].short : t('contract')) : null));
        const palette=h('button',{type:'button',className:'acid-palette-shortcut',onClick:()=>setPaletteOpen(true),'aria-label':t('palette')},h('span',{className:'acid-palette-swatch','aria-hidden':true}),wide?t('palette'):null,wide?h('span',{'aria-hidden':true},'↗'):null);
        const dialog=paletteOpen?h(NativeDialog,{title:t('palette'),onClose:()=>setPaletteOpen(false)},h(CanvasRow,{t,prefix:'acid-dialog'})):null;
        if(!wide||state.sidebarStyle==='classic'||!rail)return h('div', { className: 'acid-footer' }, h(TokenActivity, { wide, t, store: activityStore, useAppearance }),modes,palette,dialog);
        return h('div', { className: 'acid-footer' }, h(TokenActivity, { wide, t, store: activityStore, useAppearance }),
          h('div',{ref:drawer,className:'acid-drawer',onKeyDown:event=>{if(event.key==='Escape'){changeDrawer(false);event.currentTarget.querySelector('.acid-drawer-handle')?.focus();}}},
            h('button',{type:'button',className:'acid-drawer-handle','data-state':pinned?'open':sys.alert?'alert':'idle','aria-label':`SYS — ${t('sys.label')}${sys.alert?` · ${sys.alertText}`:''}`,'aria-expanded':pinned,'aria-controls':bodyId,onClick:()=>changeDrawer(!!drawer.current?.closest(moduleSelector('.wtg9ga_footArea'))?.dataset.acidClosing||!pinned)},
              h('span',{className:'acid-drawer-label'},!pinned&&sys.alert?`SYS ! ${sys.alertText}`:'SYS'),
              h('span',{className:'acid-drawer-grip','aria-hidden':true}),
              pinned?null:h('span',{className:'acid-drawer-meter','aria-hidden':true},...[0,1,2].map(k=>h('i',{key:k,'data-on':k<sys.level?'':undefined}))),
              h('span',{className:'acid-drawer-chevron','aria-hidden':true},pinned?'⌄ CLOSE':'⌃')),
            // Colours moved to the masthead's 01 COLOR SYSTEM; the drawer keeps system things.
            h('div',{id:bodyId,className:'acid-drawer-body'},h(DrawerTools),modes)),dialog);
      }
      function CanvasRow({ t, prefix='acid' }) {
        const state = useAppearance(), palette = state.palettes[state.mode], scheme = makeScheme(state.mode, palette);
        const presets = useMarathon().unlocked ? { ...PALETTE_PRESETS, rampancy: MARATHON_THEME } : PALETTE_PRESETS;
        const setPalette = colors => updateAppearance({ palettes: { ...state.palettes, [state.mode]: colors } });
        const [providerColorsOpen, setProviderColorsOpen] = React.useState(false);
        const providerList = (() => {
          try { const raw = localStorage.getItem('dsh-industrial-acid-skin:providers'), parsed = raw ? JSON.parse(raw) : []; return Array.isArray(parsed) ? parsed.filter(entry => entry && entry.id) : []; } catch { return []; }
        })();
        return h('section', { className: 'acid-appearance-settings', 'aria-label': t('palette') },
          h('div', { className: 'acid-setting-row' },
            h('div', null, h('label', { htmlFor: `${prefix}-canvas` }, t('canvas')), h('p', null, t('canvas.description'))),
            h('select', { id: `${prefix}-canvas`, value: state.canvas, onChange: event => updateAppearance({ canvas: event.target.value }) }, ...['paper', 'night', 'adaptive'].map(value => h('option', { key: value, value }, t(value))))),
          h('div', { className: 'acid-setting-row' },h('label',{htmlFor:`${prefix}-motion`},t('motion')),h('select',{id:`${prefix}-motion`,value:state.motion,onChange:event=>updateAppearance({motion:event.target.value})},...['full','quiet','off'].map(value=>h('option',{key:value,value},t(value))))),
          h('div', { className: 'acid-setting-row' },h('label',{htmlFor:`${prefix}-sound`},t('sound')),h('select',{id:`${prefix}-sound`,value:state.sound,onChange:event=>{updateAppearance({sound:event.target.value});cueSound('lock');}},...['full','quiet','off'].map(value=>h('option',{key:value,value},t(`sound.${value}`))))),
          h('div', { className: 'acid-setting-row' },h('div',null,h('label',{htmlFor:`${prefix}-ws-accent`},t('wsAccent')),h('p',null,t('wsAccent.description'))),h('select',{id:`${prefix}-ws-accent`,value:state.workspaceAccent,onChange:event=>updateAppearance({workspaceAccent:event.target.value})},...['on','off'].map(value=>h('option',{key:value,value},t(`wsAccent.${value}`))))),
          h('div', { className: 'acid-setting-row' },h('div',null,h('label',{htmlFor:`${prefix}-model-list`},t('modelList')),h('p',null,t('modelList.description'))),h('select',{id:`${prefix}-model-list`,value:state.modelList||'clustered',onChange:event=>updateAppearance({modelList:event.target.value})},...['clustered','flat'].map(value=>h('option',{key:value,value},t(`modelList.${value}`))))),
          h('div', { className: 'acid-setting-row' },h('div',null,h('label',null,t('providerColors')),h('p',null,t('providerColors.description'))),h('button',{type:'button',className:'acid-provider-colors-open',onClick:()=>setProviderColorsOpen(open=>!open)},t('providerColors.edit'))),
          providerColorsOpen ? h('div', { className: 'acid-provider-colors' },
            ...(providerList.length ? providerList.map(entry => h('label', { key: entry.id, className: 'acid-provider-color-row' },
              h('span', { className: 'acid-provider-color-name' }, entry.name || entry.id),
              h('input', { type: 'color', value: (state.providerColors && state.providerColors[entry.id]) || providerColor(entry.id),
                onChange: event => updateAppearance({ providerColors: { ...(state.providerColors || {}), [entry.id]: event.target.value } }) })
            )) : [h('p', { key: 'empty', className: 'acid-provider-colors-empty' }, t('providerColors.empty'))])
          ) : null,
          h('div', { className: 'acid-setting-row' },h('div',null,h('label',{htmlFor:`${prefix}-provider-stripe`},t('providerStripe')),h('p',null,t('providerStripe.description'))),h('select',{id:`${prefix}-provider-stripe`,value:state.providerStripe||'auto',onChange:event=>updateAppearance({providerStripe:event.target.value})},...['auto','off'].map(value=>h('option',{key:value,value},t(`providerStripe.${value}`))))),
          h('div', { className: 'acid-setting-row' },h('div',null,h('label',{htmlFor:`${prefix}-sidebar-style`},t('sidebarStyle')),h('p',null,t('sidebarStyle.description'))),h('select',{id:`${prefix}-sidebar-style`,value:state.sidebarStyle,onChange:event=>updateAppearance({sidebarStyle:event.target.value})},...['next','classic'].map(value=>h('option',{key:value,value},t(`sidebarStyle.${value}`))))),
          h('div', { className: 'acid-palette-head' }, h('div', null, h('strong', null, `${t(state.mode === 'day' ? 'paper' : 'night')} / ${t('palette')}`), h('p', null, t('palette.description'))), h('button', { type: 'button', 'data-palette-reset': true, onClick: () => setPalette(DEFAULT_PALETTES[state.mode]) }, t('reset'))),
          h('div', { className: 'acid-palette-presets', role: 'group', 'aria-label': t('palette') }, ...Object.entries(presets).map(([key, colors]) => h('button', { key, type: 'button', 'data-palette-preset': key, 'aria-pressed': JSON.stringify(palette) === JSON.stringify(colors[state.mode]), onClick: () => setPalette(colors[state.mode]) }, h('span', { className: 'acid-preset-dot', style: { background: colors[state.mode].accent }, 'aria-hidden': true }), t(key)))),
          h('div', { className: 'acid-palette-fields' }, ...['accent', 'signal', 'surface', 'text'].map(field => h(ColorField, { key: field, field, prefix, value: palette[field], t, onColor: color => setPalette({ ...palette, [field]: color }) }))),
          h('div', { className: 'acid-palette-preview', style: { background: palette.surface, color: scheme.text }, 'aria-hidden': true }, h('strong', null, 'Aa / 0123'), h('span', { style: { background: palette.accent, color: scheme.variables['--acid-accent-fore'] } }, 'DS'), h('span', { style: { background: palette.signal, color: scheme.variables['--acid-blue-fore'] } }, '01')),
          h('p', { className: 'acid-contrast-note', role: 'status', 'aria-live': 'polite' }, `${t('contrast')} ${scheme.contrast.toFixed(1)}:1`, scheme.adjusted ? ` · ${t('adjusted')} ${scheme.text}` : ''),
          h(TokenActivitySettings, { t, store: activityStore, prefix }));
      }

      ctx.effect(installComposerMenuClearance,`${ID}: native composer menu clearance`);
      ctx.effect(()=>{motionController=installSkinMotion(getMotion);const onReduce=()=>syncAppearance();reduce?.addEventListener('change',onReduce);return()=>{reduce?.removeEventListener('change',onReduce);motionController.dispose();motionController=undefined;for(const row of document.querySelectorAll('[data-acid-ordinal],[data-acid-ws-color]')){row.removeAttribute('data-acid-ordinal');row.removeAttribute('data-acid-ws-color');row.style.removeProperty('--acid-ws-id');}};},`${ID}: retractable motion`);
      // Dot-matrix motion belongs to the Marathon chrome: event-driven, idle when nothing happens.
      // Contract grounds that move like the company's own film (CyberAcme, NuCaloric).
      ctx.effect(()=>{const ground=createFactionGround({getMotion});return()=>ground.dispose();},`${ID}: contract ground`);
      // The line from the masthead to the workspace to the chat box, and what travels on it.
      ctx.effect(()=>{const line=createHouseLine({getMotion});return()=>line.dispose();},`${ID}: contract line`);
      ctx.effect(()=>installHouseClearance(),`${ID}: contract layer clears the session panel`);
      // DSH 0.3's native model menu keeps the terminal's sounds: a tick for a cell, a blip for a choice.
      ctx.effect(()=>{const onClick=event=>{const item=event.target?.closest?.('[data-model-menu] :is([role=menuitem],[role=menuitemradio])');if(!item||item.matches(':disabled,[aria-disabled=true]'))return;try{window.dispatchEvent?.(new CustomEvent('acid-sound',{detail:{name:item.getAttribute('role')==='menuitemradio'?'blip':'tick'}}));}catch{}};document.addEventListener?.('click',onClick,true);return()=>document.removeEventListener?.('click',onClick,true);},`${ID}: model menu sounds`);
      let dotMotion;
      ctx.effect(()=>{dotMotion=createDotMotion({getMotion,statusSource:workspaceStatus});return()=>{dotMotion.dispose();dotMotion=undefined;};},`${ID}: dot-matrix motion`);
      ctx.effect(()=>{marathonDirector=createMarathonDirector({getMotion,getScope:()=>marathonStore.get().scope});const dispose=installMarathonProtocol({store:marathonStore,director:marathonDirector});return()=>{dispose();marathonDirector=undefined;};},`${ID}: secret terminal protocol`);
      // Opening the app is entering a zone (zone-intro.js): eleven seconds, a click or a key skips to the break.
      ctx.effect(()=>{skinSound=createSoundBank({getLevel:()=>preferences.sound});const stop=installStatusSounds({bank:skinSound,statusSource:workspaceStatus});
        // Other parts of the skin (the field terminal) ask for a sound by event.
        const onCue=event=>{const detail=event.detail,name=typeof detail==='string'?detail:detail?.name;if(name)skinSound?.play(name,{variation:detail?.variation});};
        window.addEventListener?.('acid-sound',onCue);
        return()=>{window.removeEventListener?.('acid-sound',onCue);stop();linkBus=null;skinSound?.dispose();skinSound=null;};},`${ID}: interface sounds`);
      ctx.inject(['sessions'], child=>child.effect(()=>installGoalSounds(skinSound,child.sessions?.list),`${ID}: goal sounds`));
      ctx.effect(()=>playZoneIntro({getMotion,sound:skinSound}),`${ID}: opening sequence`);
      const register = (name, id, Component, extra = {}) => ctx.slots.inject(name, () => ctx.slots.register({ name, id, locale: NS, ...extra }, Component));
      register('shell.overlay', 'industrial.masthead', props=>h(Masthead,{...props,tokenStore:activityStore,updateAppearance,hostRpc:(method,payload)=>ctx.connection.rpc.call('/api',method,payload),statusSource:workspaceStatus,sound:cueSound,dots:()=>dotMotion,useAppearance,setWorkspaceColor,setWorkspaceMark,setWorkspaceAccent,getMotion,paletteSettings:CanvasRow,setSidebarStyle:sidebarStyle=>updateAppearance({sidebarStyle}),motion:()=>motionController,toggleSidebar:()=>ctx.layout.toggleSidebar(),goHome:()=>ctx.layout.selectPanel(null),pickWorkspace:id=>ctx.uiWorkspace.openWorkspace(id).catch(()=>{}),
        openSession:typeof ctx.uiWorkspace.openSession==='function'?id=>ctx.uiWorkspace.openSession(id):null}), { order: -1000 });
      register('conversation.hero.brand.mark', 'industrial.hero', props=>h(HeroMark,{...props,useAppearance}), { priority: -50 });
      register('sidebar.footer.action', 'industrial.signature', AppearanceFooter, { order: 1000 });
      register('settings.header', 'industrial.settings-header', SettingsHeader, { priority: -50 });
      register('settings.general.item', 'industrial.canvas', CanvasRow, { order: 12 });
      register('settings.general.item', 'industrial.marathon', props=>h(MarathonSettings,{...props,useMarathon,store:marathonStore,play:playMarathon,applyTheme:()=>updateAppearance({palettes:MARATHON_THEME})}), { order: 13 });
      installModelControls(ctx, useAppearance);
    }

    return { inject: ['slots', 'locale', 'theme', 'layout', 'uiWorkspace', 'connection'], apply, ZONE, zoneIntroSet, zoneIntroFrame, zoneBreak, zoneTalk, zoneCaptionColor, zoneMap, playZoneIntro, installHouseClearance, SOUND_LEVEL, SFX_NAMES, normalizeSound, zoneSoundCues, statusSoundEvents, createSoundBank, installStatusSounds, MARATHON_GREEN, FACTIONS, FACTION_ORDER, FACTION_HIDDEN, LINK, HOUSE_FILMS, HOUSE_CARDS, linkSet, linkFrame, playFactionLink, houseRoute, lineKeyframes, hudOpLabel, normalizeFaction, factionPalettes, factionMode, factionRamp, syncCaptionProbe, createDotMotion, dotRateLevel, dotRingEnergy, tokenOverrides, workspaceContext, formatWorkspaceIndex, normalizePalettes, normalizeCanvas, resolveMode, makeScheme, contrast, DEFAULT_PALETTES, PALETTE_PRESETS, installModelControls, modelControlSnapshot, effortSelection, modelPopoverPlacement, effortVisual, selectionIdentity, createMaxEpisode, acceptedDuration, ACCEPTED_MOTION, rankWorkspaces, moveInOrder, workspaceNumbers, markWorkspaceReorder, migrateIdentity, MARATHON_EGGS, MARATHON_FINALE, MARATHON_SEQUENCE, MARATHON_SEQUENCE_WINDOW, MARATHON_THEME, MARATHON_PREF, MARATHON_SCENES, normalizeMarathonText, matchMarathonKeyword, normalizeMarathonState, advanceMarathonSequence, createMarathonGate, createMarathonStore, recordMarathonTrigger, installMarathonProtocol, workspaceActivity, createStatusRelay };
  }
});
