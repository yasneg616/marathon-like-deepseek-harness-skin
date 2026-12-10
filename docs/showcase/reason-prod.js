/* Production check for the reasoning core. Builds the effort popover with the same markup the React
   component renders (lib/client.js CoreBlock inside IndustrialModelControls) and drives the shipped
   engine (createReasonCore) the way the component does: re-render on input, land on release. */
(() => {
  const core = window.showcaseCore;
  const levels = [{ id: 'off', name: 'Off' }, { id: 'low', name: 'Low' }, { id: 'high', name: 'High' }, { id: 'max', name: 'Max' }];
  const states = ['DORMANT', 'STABLE', 'METASTABLE', 'RAMPANT'], hex = ['0x0000 · IDLE', '0x2A1F · NOMINAL', '0x7C3E · OVERDRIVE', '0xFFFF · UNBOUND'];
  const modules = [[40, 56, 'solid', 1, '01'], [16, 56, 'hatch', 2, ''], [56, 40, 'label', 1, 'A7'], [24, 56, 'code', 3, ''], [8, 24, 'solid', 2, ''],
    [48, 56, 'white', 2, 'RMP'], [32, 48, 'dots', 3, ''], [72, 56, 'solid', 1, 'DSH'], [24, 32, 'label', 3, '7G'], [16, 56, 'hatch', 1, '']];
  const gl = (text, cls = '') => `<span${cls ? ` class="${cls}"` : ''} data-gl-text><span class="acid-gl-t">${text}</span></span>`;
  const trigger = [...document.querySelectorAll('.demo-model-controls button')][1];
  trigger.className = 'acid-effort-trigger'; trigger.innerHTML = `<span class="acid-reason-bars"><i></i><i></i><i></i></span>${gl('High')}`;
  const pop = document.createElement('section');
  pop.className = 'acid-model-popover'; pop.dataset.panel = 'core'; pop.setAttribute('role', 'dialog');
  pop.innerHTML = `<header class="acid-model-popover-head" data-gl-row>${gl('CORE · 02', 'acid-model-eyebrow')}<h2>思考强度</h2><button type="button" class="acid-model-close">×</button></header>
    <div class="acid-core" style="--acid-core-n:4;--acid-core-step:10px"><span class="acid-rc-owner"></span><i class="acid-core-stripe"></i>
      <div class="acid-core-hud" data-gl-row><span class="acid-core-led"></span><div class="acid-core-state">${gl('CORE STATE', 'acid-core-caption')}<span class="acid-core-word"></span>
        <span class="acid-core-temp">${gl('TEMP', 'acid-core-caption')}<i><em></em></i></span></div></div>
      <div class="acid-core-strip" data-gl-row>${modules.map(([w, h, type, on, text]) => `<span class="acid-core-mod" data-type="${type}" data-th="${on}" style="--w:${w};--h:${h}px"><i></i><i></i><i></i>${text ? gl(text, 'acid-core-mod-label') : ''}</span>`).join('')}</div>
      <div class="acid-core-hex" data-gl-row>${gl('CORE/LOAD')}<span data-gl-text><span class="acid-gl-t" data-hex></span></span></div>
      <div class="acid-core-segs" data-gl-row>${levels.map((l, i) => `<span class="acid-core-seg" style="--i:${i}">${gl(l.name, 'acid-core-seg-name')}${gl(states[i], 'acid-core-seg-state')}</span>`).join('')}
        <input type="range" min="0" max="3" step="1" value="2" aria-label="思考强度"></div>
      <output class="acid-core-sr"></output><i class="acid-gl-crush" hidden></i></div>
    <p class="acid-core-hint" data-gl-row>拖动会吸附到最近一格 · ←→ 调整</p>
    <footer class="acid-model-note" data-gl-row>${gl('DSH CORE', 'acid-model-note-code')}<span>应用于下一条消息</span></footer>`;
  document.body.append(pop);
  const card = document.querySelector('[data-composer-card]').getBoundingClientRect();
  Object.assign(pop.style, { right: '24px', left: 'auto', top: Math.max(130, card.top - 520) + 'px', visibility: 'visible', maxHeight: '640px' });
  const surface = pop.querySelector('.acid-core'), range = surface.querySelector('input'), out = surface.querySelector('output');
  const render = v => {
    const tier = v; surface.dataset.tier = tier;
    surface.querySelectorAll('.acid-core-seg').forEach((s, i) => { s.toggleAttribute('data-on', i === v); s.toggleAttribute('data-under', i < v); });
    surface.querySelectorAll('.acid-core-mod').forEach(m => m.toggleAttribute('data-on', tier >= +m.dataset.th));
    surface.querySelector('[data-hex]').textContent = hex[tier]; surface.querySelector('.acid-core-temp em').style.width = `${[0, 1, 2, 3][v] / 3 * 100}%`;
    out.textContent = levels[v].name; trigger.querySelector('.acid-gl-t').textContent = levels[v].name; trigger.dataset.rc = String(tier);
  };
  render(2);
  let motion = 'full';
  const engine = core.createReasonCore(surface, { levels, motion, value: 2, trigger });
  engine.land(2, { quiet: true });
  range.addEventListener('input', () => render(+range.value));
  const land = () => engine.land(+range.value);
  range.addEventListener('change', land);
  window.__rc = { engine, set: v => { range.value = v; range.dispatchEvent(new Event('input')); land(); }, motion: m => { motion = m; engine.configure({ levels, motion: m }); }, dispose: () => { engine.dispose(); pop.remove(); } };
})();
