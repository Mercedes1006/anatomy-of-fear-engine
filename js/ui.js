/* Small interface helpers: element builder, in-page dialogs (the page may not use alert/confirm), toasts. */
(function (root) {
  'use strict';
  const AOF = root.AOF;
  const UI = AOF.UI = {};

  UI.h = function (tag, attrs, ...kids) {
    const el = document.createElement(tag);
    if (attrs) for (const k of Object.keys(attrs)) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
      else if (v === true) el.setAttribute(k, '');
      else el.setAttribute(k, v);
    }
    for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    return el;
  };
  const h = UI.h;
  // Append children, skipping empty slots and flattening lists (plain append would print "null").
  UI.put = (el, ...kids) => { el.append(...kids.flat(Infinity).filter((k) => k != null && k !== false).map((k) => (k.nodeType ? k : document.createTextNode(String(k))))); return el; };

  // ---- dialog ----
  // UI.dialog({title, body (string|Node), buttons:[{label, value, kind}]}) -> Promise<value|null>
  UI.dialog = function (opts) {
    return new Promise((resolve) => {
      const prevFocus = document.activeElement;
      const titleId = 'dlg-' + Math.random().toString(36).slice(2, 8);
      const box = h('div', { class: 'dialog', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': titleId });
      const scrim = h('div', { class: 'scrim' }, box);
      function close(v) { scrim.remove(); document.removeEventListener('keydown', onKey); if (prevFocus && prevFocus.focus) prevFocus.focus(); resolve(v); }
      function onKey(e) {
        if (e.key === 'Escape') { e.preventDefault(); close(null); }
        if (e.key === 'Tab') { // keep focus inside the dialog
          const f = box.querySelectorAll('button, input, textarea, select, a[href]');
          if (!f.length) return;
          const first = f[0], last = f[f.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      }
      box.append(h('h2', { id: titleId }, opts.title || ''));
      if (opts.body) box.append(typeof opts.body === 'string' ? h('p', null, opts.body) : opts.body);
      const row = h('div', { class: 'row' });
      (opts.buttons || [{ label: 'Close', value: null }]).forEach((b) => {
        row.append(h('button', { type: 'button', class: b.kind || '', onclick: () => close(typeof b.value === 'function' ? b.value() : b.value) }, b.label));
      });
      box.append(row);
      scrim.addEventListener('click', (e) => { if (e.target === scrim) close(null); });
      document.addEventListener('keydown', onKey);
      document.body.append(scrim);
      const target = box.querySelector('input, textarea') || row.lastChild;
      if (target) target.focus();
    });
  };
  UI.confirm = (title, body, okLabel, danger) => UI.dialog({
    title, body, buttons: [{ label: 'Cancel', value: false }, { label: okLabel || 'OK', value: true, kind: danger ? 'danger' : 'primary' }]
  });

  // ---- toasts ----
  UI.toast = function (msg, action) {
    let host = document.querySelector('.toasts');
    if (!host) { host = h('div', { class: 'toasts', role: 'status', 'aria-live': 'polite' }); document.body.append(host); }
    const t = h('div', { class: 'toast' }, h('span', null, msg));
    if (action) t.append(h('button', { type: 'button', onclick: () => { t.remove(); action.run(); } }, action.label));
    host.append(t);
    setTimeout(() => t.remove(), action ? 9000 : 4000);
  };

  // ---- show text the user can copy (plus optional BYOK/Ollama live run when configured) ----
  UI.copyBox = function (title, intro, text) {
    const ta = h('textarea', { rows: 10, 'aria-label': title }, text);
    const aiOut = h('textarea', { rows: 6, style: 'display:none;margin-top:10px', 'aria-label': 'AI response' });
    const aiStatus = h('p', { class: 'hint', style: 'margin-top:6px' });
    const cfg = AOF.AI ? AOF.AI.load() : { mode: 'bridge' };
    const body = h('div', null, h('p', null, intro), ta, aiStatus, aiOut);
    const buttons = [
      { label: 'Copy', value: () => { navigator.clipboard && navigator.clipboard.writeText(ta.value).then(() => UI.toast('Copied.'), () => { ta.select(); UI.toast('Select all and copy by hand.'); }); return 'copied'; } }
    ];
    if (AOF.AI && cfg.mode === 'byok') {
      const runBtn = h('button', { type: 'button', onclick: async () => {
        runBtn.disabled = true; aiStatus.textContent = 'Calling ' + cfg.provider + ' (' + (cfg.model || 'default') + ')…';
        try {
          const reply = await AOF.AI.run(ta.value);
          aiOut.value = reply; aiOut.style.display = 'block';
          aiStatus.textContent = 'Response received from ' + cfg.provider + ':';
        } catch (e) { aiStatus.textContent = 'AI call failed: ' + e.message; }
        finally { runBtn.disabled = false; }
      } }, 'Run Live (' + cfg.provider + ')');
      body.append(h('div', { class: 'row', style: 'margin-top:8px' }, runBtn));
    }
    buttons.push({ label: 'Close', value: null, kind: 'primary' });
    return UI.dialog({ title, body, buttons });
  };
})(typeof window !== 'undefined' ? window : globalThis);
