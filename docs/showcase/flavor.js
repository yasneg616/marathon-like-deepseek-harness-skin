/* Flavor study control: current skin ↔ Marathon-flavoured chrome (also the F key, or ?flavor=0|1). */
(() => {
  const html = document.documentElement;
  const initial = new URLSearchParams(location.search); // read before set() rewrites the URL
  const bar = document.createElement('div');
  bar.className = 'flavor-switch';
  bar.innerHTML = '<button type="button" data-flavor="0">現行 CURRENT</button><button type="button" data-flavor="1">MARATHON 化</button>';
  document.body.append(bar);
  const set = on => {
    html.toggleAttribute('data-acid-flavor', on);
    bar.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String((b.dataset.flavor === '1') === on)));
    try { history.replaceState(null, '', '?flavor=' + (on ? 1 : 0)); } catch {}
  };
  bar.addEventListener('click', event => { const b = event.target.closest('[data-flavor]'); if (b) set(b.dataset.flavor === '1'); });
  addEventListener('keydown', event => { if (event.key.toLowerCase() === 'f' && !event.target.closest('textarea,input')) set(!html.hasAttribute('data-acid-flavor')); });
  set(initial.get('flavor') !== '0');

  // The showcase flyout is a reduced copy; give it the parts the production flyout has
  // (sidebar-next.js): NEW CHAT HERE, status dots, the overflow row and the colour bar.
  const STATUS = ['working', 'attention', undefined];
  const complete = flyout => {
    if (flyout.dataset.flavorComplete) return;
    flyout.dataset.flavorComplete = '';
    const meta = flyout.querySelector('.acid-ws-fly-meta');
    if (meta && !meta.querySelector('.acid-ws-fly-new')) {
      meta.replaceChildren(Object.assign(document.createElement('span'), { textContent: 'CONVERSATIONS 03 +2' }));
      const add = document.createElement('button');
      add.type = 'button'; add.className = 'acid-ws-fly-new';
      add.innerHTML = '<b aria-hidden="true">+</b>NEW CHAT HERE';
      meta.append(add);
    }
    flyout.querySelectorAll('.acid-ws-fly-row').forEach((row, i) => {
      if (row.querySelector('.acid-ws-fly-dot')) return;
      const dot = document.createElement('span');
      dot.className = 'acid-ws-fly-dot'; dot.setAttribute('aria-hidden', 'true');
      if (STATUS[i]) dot.dataset.status = STATUS[i];
      row.prepend(dot);
    });
    const more = document.createElement('button');
    more.type = 'button'; more.className = 'acid-ws-fly-overflow'; more.textContent = '+2 MORE // SHOW ALL';
    const color = document.createElement('div');
    color.className = 'acid-ws-color';
    color.innerHTML = '<button type="button" class="acid-ws-color-bar" aria-label="工作区颜色"></button>';
    flyout.append(more, color);
  };
  new MutationObserver(() => document.querySelectorAll('.acid-ws-flyout').forEach(complete)).observe(document.body, { childList: true });

  // Colour system sample. The showcase's own palette dialog is a stand-in; this one mirrors the
  // production ColorSystem (src/shell.js) node for node — same classes, same zh copy — so the
  // CURRENT view shows the real panel and the flavoured view restyles the real structure.
  const core = window.showcaseCore;
  const SETS = {
    neon: core.IDENTITY_COLORS,
    industrial: ['#D9C21E', '#C8432B', '#E07A1F', '#3D63B8', '#8A63B5', '#2F9E96', '#C9BE9F', '#6E9C3A', '#E3955A', '#B0476A'],
    polar: ['#72E8ED', '#8058EB', '#4FA3FF', '#A8F0D8', '#6170FF', '#9AD1FF', '#3FD0B0', '#C4B2FF', '#7FB2C9', '#E2F4FF'],
  };
  const SET_ZH = { neon: '霓虹', industrial: '工业', polar: '极地' };
  const WS = [['Design Studio', 'design-studio'], ['Motion Lab', 'motion-lab'], ['Prototype', 'prototype'], ['Type Archive', 'type-archive'], ['Signal Notes', 'signal-notes'], ['Release Kit', 'release-kit']];
  const WS_STATE = [undefined, 'working', undefined, 'attention', 'done', undefined];
  const CUSTOM = { 3: '#2F45FF' };
  const node = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); for (const [k, v] of Object.entries(props.attrs || {})) n.setAttribute(k, v); n.append(...kids.filter(k => k != null)); return n; };
  const seg = (options, value, label) => {
    const group = node('div', { className: 'acid-cs-seg', attrs: { role: 'group', 'aria-label': label } });
    for (const [key, text] of options) group.append(node('button', { type: 'button', textContent: text, attrs: { 'aria-pressed': String(key === value) } }));
    group.addEventListener('click', e => { const b = e.target.closest('button'); if (b) group.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); });
    return group;
  };
  const field = (label, value, id) => node('div', { className: 'acid-color-field' },
    node('label', { htmlFor: id, textContent: label }),
    node('div', { className: 'acid-color-inputs' },
      node('input', { type: 'color', id, value }),
      node('input', { type: 'text', value: value.toUpperCase(), maxLength: 7, spellcheck: false, attrs: { 'aria-label': label + ' HEX 色值' } })));
  const head = (n, en, zh) => node('div', { className: 'acid-cs-head' }, node('span', { textContent: n }), node('b', { textContent: en }), node('span', { textContent: zh }));
  function colorSystem(openIndex) {
    let set = 'neon';
    const workspaces = node('section', { className: 'acid-cs-col acid-cs-workspaces', attrs: { 'aria-label': '工作区色票' } });
    const sets = node('div', { className: 'acid-cs-sets', attrs: { role: 'group', 'aria-label': '色票组' } });
    for (const [key, colors] of Object.entries(SETS)) {
      const b = node('button', { type: 'button', className: 'acid-cs-set', attrs: { 'data-set': key, 'aria-pressed': String(key === set) } },
        node('span', { className: 'acid-cs-set-name' }, node('b', { textContent: key.toUpperCase() }), node('span', { textContent: SET_ZH[key] })),
        node('span', { className: 'acid-cs-set-strip', attrs: { 'aria-hidden': 'true' } }, ...colors.map(c => { const i = node('i'); i.style.background = c; return i; })));
      b.addEventListener('click', () => { set = key; sets.querySelectorAll('.acid-cs-set').forEach(x => x.setAttribute('aria-pressed', String(x === b))); renderList(); });
      sets.append(b);
    }
    const list = node('div', { className: 'acid-cs-list' });
    let open = openIndex;
    function renderList() {
      list.replaceChildren(...WS.map(([name, slug], i) => {
        const custom = CUSTOM[i], color = custom || SETS[set][i], expanded = open === i;
        const ws = node('div', { className: 'acid-cs-ws' });
        if (expanded) ws.setAttribute('data-open', '');
        ws.style.setProperty('--acid-ws-id', color); ws.style.setProperty('--acid-ws-id-fore', custom ? core.foreground(color) : '#0B0C0D');
        const mark = node('span', { className: 'acid-cs-mark', attrs: { 'aria-hidden': 'true' } });
        mark.innerHTML = core.markHtml(core.markFamily(i), core.markSeed('demo-' + i), WS_STATE[i]);
        const row = node('button', { type: 'button', className: 'acid-cs-row', attrs: { 'aria-expanded': String(expanded) } },
          mark, node('b', { className: 'acid-cs-num', textContent: String(i + 1).padStart(3, '0') }),
          node('span', { className: 'acid-cs-name' }, node('span', { textContent: name }), node('small', { textContent: 'D:\\demo\\' + slug })),
          node('span', { className: 'acid-cs-tag', textContent: custom ? 'CUSTOM' : 'AUTO', attrs: custom ? { 'data-custom': '' } : {} }),
          node('span', { className: 'acid-cs-swatch', attrs: { 'aria-hidden': 'true' } }),
          node('code', { textContent: color }));
        row.addEventListener('click', () => { open = expanded ? null : i; renderList(); });
        ws.append(row);
        if (expanded) {
          const picks = node('div', { className: 'acid-cs-picks', attrs: { role: 'group', 'aria-label': '工作区颜色' } },
            ...SETS[set].map(c => { const p = node('button', { type: 'button', attrs: { 'aria-label': c, 'aria-pressed': String(c === color) } }); p.style.background = c; p.addEventListener('click', () => { CUSTOM[i] = c; renderList(); }); return p; }));
          const reset = node('button', { type: 'button', className: 'acid-cs-reset', textContent: '恢复自动', disabled: !custom });
          reset.addEventListener('click', () => { delete CUSTOM[i]; renderList(); });
          ws.append(node('div', { className: 'acid-cs-edit' }, picks, field('工作区颜色', color, 'acid-cs-demo-' + i + '-color'), reset));
        }
        return ws;
      }));
    }
    renderList();
    workspaces.append(head('A', 'WORKSPACE COLORS', '工作区色票'), node('p', { className: 'acid-cs-note', textContent: '色票组 · 新工作区自动分到的颜色' }), sets, list);
    const canvas = node('section', { className: 'acid-cs-block', attrs: { 'aria-label': '阅读画布' } },
      head('B', 'READING CANVAS', '阅读画布'),
      seg([['paper', '白天'], ['night', '黑天'], ['adaptive', '跟随应用']], 'night', '皮肤外观'),
      field('阅读背景', '#0C100F', 'acid-cs-color-surface'), field('正文色', '#EDEFE7', 'acid-cs-color-text'),
      node('p', { className: 'acid-cs-contrast', attrs: { role: 'status' } }, node('b', { textContent: '16.4 : 1' }), node('span', { textContent: '正文对比度' })));
    const signal = node('section', { className: 'acid-cs-block', attrs: { 'aria-label': '互动与待机' } },
      head('C', 'SIGNAL & STANDBY', '互动与待机'),
      field('交互色', '#C5FA31', 'acid-cs-color-signal'), node('p', { className: 'acid-cs-note', textContent: '按钮、链接、焦点框' }),
      field('待机色', '#FF6A1A', 'acid-cs-color-accent'), node('p', { className: 'acid-cs-note', textContent: '没有选任何工作区时（首页、设置）使用' }),
      node('div', { className: 'acid-cs-follow' }, node('span', { textContent: '工作区配色' }, node('small', { textContent: '固定＝全局使用待机色' })),
        seg([['on', '跟随工作区'], ['off', '固定调色盘']], 'on', '工作区配色')));
    const foot = node('div', { className: 'acid-cs-foot' }, node('span', { textContent: '改动即时生效' }), node('button', { type: 'button', textContent: '恢复默认' }));
    return node('div', { className: 'acid-color-system' }, workspaces, node('div', { className: 'acid-cs-col' }, canvas, signal, foot));
  }
  let csDialog;
  const openColorSystem = (openIndex = null) => {
    if (csDialog) return;
    const close = node('button', { type: 'button', textContent: '×', attrs: { 'aria-label': '关闭' } });
    csDialog = node('dialog', { className: 'acid-dialog acid-cs-dialog' }, node('div', { className: 'acid-dialog-heading' }, node('h2', { textContent: '配色系统' }), close), colorSystem(openIndex));
    const done = () => { csDialog?.close(); csDialog?.remove(); csDialog = undefined; };
    close.addEventListener('click', done);
    csDialog.addEventListener('cancel', e => { e.preventDefault(); done(); });
    document.body.append(csDialog); csDialog.showModal();
  };
  // Take over the masthead's 配色 key before the showcase's stand-in dialog sees the click.
  document.addEventListener('click', event => {
    if (!event.target.closest('[data-palette]')) return;
    event.stopPropagation(); openColorSystem();
  }, true);

  // ?open=flyout,more,drawer,dialog,palette opens those surfaces for documentation captures.
  const open = (initial.get('open') || '').split(',').filter(Boolean);
  if (open.length) setTimeout(() => {
    if (open.includes('drawer')) document.querySelector('.acid-drawer-handle')?.click();
    if (open.includes('more')) document.querySelector('.wtg9ga_settingsArea [data-native-more]')?.click();
    if (open.includes('flyout')) document.querySelector('[data-demo-index="1"] .wnFoaW_projectRow')?.dispatchEvent(new PointerEvent('pointerenter'));
    if (open.includes('palette')) openColorSystem(2);
  }, 700);
})();
