/* Production check for the reasoning core. Builds the popover with the same markup the React
   component renders (lib/client.js IndustrialModelControls) and drives the shipped engine
   (createReasonCore) the way the component does: setValue on input, land on release. */
(() => {
  const core = window.showcaseCore;
  const levels = [{ id: 'off', name: 'Off' }, { id: 'low', name: 'Low' }, { id: 'high', name: 'High' }, { id: 'max', name: 'Max' }];
  const pop = document.createElement('section');
  pop.className = 'acid-model-popover'; pop.setAttribute('role', 'dialog');
  pop.innerHTML = `<header class="acid-model-popover-head"><span>MODEL / REASONING</span><h2>模型与思考</h2><button type="button" class="acid-model-close">×</button></header>
    <label class="acid-model-section"><span>01</span>模型选择</label><input type="search" class="acid-model-search" placeholder="搜索已配置模型">
    <div class="acid-model-list"><button type="button" class="acid-model-option" aria-selected="true"><span class="acid-model-option-copy"><strong>DeepSeek-V4-Flash</strong><small>DeepSeek</small></span></button></div>
    <div class="acid-model-section"><span>02</span>思考强度<output class="acid-max-value">High</output></div>
    <div class="acid-reason-slider acid-reason-core" style="--reason-fill:66%"><span class="acid-rc-owner"></span>
      <canvas class="acid-rc-field"></canvas><b class="acid-rc-ghost"></b><div class="acid-rc-warn"><b>⚠ METASTABLE · CORE TEMPERATURE RISING</b></div><i class="acid-rc-crt"></i>
      <div class="acid-rc-hud"><div class="acid-rc-led"><b class="acid-rc-num"></b><small>EFFORT</small></div><div class="acid-rc-state"><small>CORE STATE</small><b class="acid-rc-word"></b><i class="acid-rc-bar"><em></em></i></div></div>
      <div class="acid-reason-rail"><div class="acid-reason-track"></div><input type="range" min="0" max="3" step="0.01" value="2"></div>
      <div class="acid-reason-levels">${levels.map((l, i) => `<span${i === 2 ? ' data-current' : ''}>${l.name}</span>`).join('')}</div>
      <i class="acid-rc-hazard top"></i><i class="acid-rc-hazard bottom"></i></div>
    <footer class="acid-model-note">应用于下一条消息</footer>`;
  document.body.append(pop);
  const card = document.querySelector('[data-composer-card]').getBoundingClientRect();
  Object.assign(pop.style, { right: '24px', left: 'auto', top: Math.max(130, card.top - 560) + 'px', visibility: 'visible', maxHeight: '640px' });
  const surface = pop.querySelector('.acid-reason-core'), range = surface.querySelector('input'), out = pop.querySelector('output');
  let motion = 'full';
  const engine = core.createReasonCore(surface, { levels, motion, value: 2 });
  engine.land(2, { quiet: true });
  const label = v => { const lo = Math.floor(v), hi = Math.ceil(v); return lo === hi ? levels[lo].name : `${levels[lo].name} → ${levels[hi].name}`; };
  const sync = () => { const v = +range.value; out.textContent = label(v); surface.style.setProperty('--reason-fill', v / 3 * 100 + '%'); surface.querySelectorAll('.acid-reason-levels span').forEach((s, i) => s.toggleAttribute('data-current', i === Math.round(v))); };
  range.addEventListener('input', () => { engine.setValue(+range.value); sync(); });
  const land = () => engine.land(Math.round(+range.value));
  range.addEventListener('change', land); range.addEventListener('pointerup', land);
  window.__rc = { engine, set: v => { range.value = v; range.dispatchEvent(new Event('input')); }, land, motion: m => { motion = m; engine.configure({ levels, motion: m }); }, dispose: () => { engine.dispose(); pop.remove(); } };
})();
