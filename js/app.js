/* Boot, storage choice, preferences, router and backup export for the Anatomy of Fear Engine. */
(function (root) {
  'use strict';
  const AOF = root.AOF, UI = AOF.UI, h = UI.h;
  const PREFS_ID = 'set-preferences', STATE_ID = 'meta-appstate';
  const DEFAULT_PREFS = { reading: 'auto', textScale: 1 };
  let leaveFns = [], downloadsP = Promise.resolve(null), problems = [];

  const app = AOF.app = {
    repo: null, prefs: Object.assign({}, DEFAULT_PREFS), appstate: {},
    onLeave(fn) { leaveFns.push(fn); },
    rerender() { route(); },
    applyPrefs(p) {
      const el = document.documentElement;
      if (['light', 'dark', 'clinical', 'archival', 'sepia', 'candlelit', 'abattoir', 'nocturne'].includes(p.reading)) el.dataset.reading = p.reading; else delete el.dataset.reading;
      el.style.setProperty('--scale', String(Math.min(1.5, Math.max(0.9, Number(p.textScale) || 1))));
    },
    async savePrefs(p) {
      app.prefs = Object.assign({}, DEFAULT_PREFS, p);
      const cur = app.repo.get('settings', PREFS_ID) || { id: PREFS_ID, type: 'settings' };
      await app.repo.save('settings', Object.assign(cur, { reading: app.prefs.reading, textScale: app.prefs.textScale }));
    },
    async saveState(patch) {
      Object.assign(app.appstate, patch);
      const cur = app.repo.get('meta', STATE_ID) || { id: STATE_ID, type: 'meta' };
      await app.repo.save('meta', Object.assign(cur, app.appstate, { id: STATE_ID }));
    },
    rememberProject(id) {
      if (app.appstate.lastProjectId === id) return;
      app.saveState({ lastProjectId: id }).catch(() => {});
    },
    async saveText(filename, data, what) {
      const dl = await downloadsP;
      if (dl) {
        try { await dl.save({ filename, data }); UI.toast((what || 'File') + ' saved as ' + filename + '.'); return true; }
        catch (e) { if (e && e.code === 'declined') { UI.toast('Cancelled. Nothing was saved.'); return false; } }
      }
      try {
        const mime = filename.endsWith('.json') ? 'application/json' : filename.endsWith('.rtf') ? 'application/rtf' : filename.endsWith('.xhtml') ? 'application/xhtml+xml;charset=utf-8' : filename.endsWith('.html') ? 'text/html;charset=utf-8' : 'text/plain;charset=utf-8';
        const blob = new Blob([data], { type: mime });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a'); a.href = url; a.download = filename;
        document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
        UI.toast((what || 'File') + ' downloaded as ' + filename + '.');
        return true;
      } catch (e) { /* fall through to copyBox */ }
      UI.copyBox('Copy the text', 'A file could not be saved here, so the text is below. Copy it into a note or a file named ' + filename + '.', data);
      return false;
    },
    async exportBackup(scope) {
      const b = AOF.buildBackupAsync ? await AOF.buildBackupAsync(app.repo, scope) : AOF.buildBackup(app.repo, scope);
      const proj = scope.kind === 'project' ? app.repo.get('projects', scope.projectId) : null;
      const filename = AOF.backupFilename(b, proj && proj.title);
      const data = JSON.stringify(b, null, 2);
      const saved = await app.saveText(filename, data, 'SHA-256 backup');
      if (saved && scope.kind === 'all') { await app.saveState({ lastBackupAt: AOF.now() }); route(); }
    }
  };

  // ---------- storage choice ----------
  const withTimeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(Object.assign(new Error('timeout'), { code: 'timeout' })), ms))]);

  function waitForAccount(main) {
    // The account connection can take a while the first time (the viewer may ask for permission).
    // After a few seconds, offer the browser instead, so nobody is stuck on a blank page.
    return new Promise((resolve) => {
      let settled = false;
      const done = (v) => { if (!settled) { settled = true; resolve(v); } };
      const offer = setTimeout(() => {
        main.replaceChildren(h('div', { class: 'loading' },
          h('p', null, 'Still connecting to your Claude account…'),
          h('p', { class: 'hint' }, 'If Claude asked for permission, answer it and this page will open. Projects saved in your account only appear when this connection works.'),
          h('button', { type: 'button', onclick: () => done(null) }, 'Use this browser’s storage instead')));
      }, 8000);
      withTimeout(Promise.all([root.claude.use('db'), root.claude.use('user')]), 120000)
        .then(async ([db, user]) => {
          clearTimeout(offer);
          if (!db || !user) return done(null);
          const uid = await user.id();
          done(uid ? AOF.ClaudeDbAdapter(db, uid) : null);
        })
        .catch(() => { clearTimeout(offer); done(null); });
    });
  }

  async function pickAdapter(main) {
    if (root.claude && typeof root.claude.use === 'function') {
      downloadsP = withTimeout(root.claude.use('downloads'), 120000).catch(() => null);
      const a = await waitForAccount(main);
      if (a) { try { await a.init(); return a; } catch (e) { /* fall through */ } }
    }
    try {
      if (root.indexedDB) { const a = AOF.IndexedDbAdapter(root.indexedDB); await a.init(); return a; }
    } catch (e) { /* fall through */ }
    const m = AOF.MemoryAdapter(); await m.init(); return m;
  }

  // ---------- banners ----------
  function banners(name) {
    const out = [], a = app.repo.adapter;
    if (a.kind === 'memory') out.push(['bad', 'Your work is not being saved. Neither your Claude account nor this browser’s storage could be reached. Make a backup before closing the page.']);
    if (a.kind === 'indexeddb') out.push(['warn', 'Saving in this browser only. Projects here will not appear on your other devices. ', h('a', { href: '#storage' }, 'Why?')]);
    if (!app.repo.isConfirmed()) out.push(['warn', 'Your Claude account has not confirmed your saved projects yet, so this list may be incomplete. Reload the page if a project seems missing.']);
    if (problems.length) out.push(['bad', problems.length + ' saved record(s) could not be read and were left untouched. A newer version of the app may have written them.']);
    if (['home', 'projects'].concat(PARAM_VIEWS).includes(name)) {
      const live = app.repo.list('projects');
      const oldest = live.reduce((m, p) => Math.max(m, AOF.daysSince(p.createdAt)), 0);
      if (live.length && oldest > 2 && AOF.daysSince(app.appstate.lastBackupAt) > 14) {
        out.push(['warn', (app.appstate.lastBackupAt ? 'Your last full backup was ' + AOF.formatDate(app.appstate.lastBackupAt) + '. ' : 'You have not made a backup file yet. ') , h('a', { href: '#backup' }, 'Make one now')]);
      }
    }
    return out.map(([k, ...kids]) => h('div', { class: 'banner ' + k, role: k === 'bad' ? 'alert' : 'status' }, ...kids));
  }

  // ---------- router ----------
  const TITLES = { home: 'Home', projects: 'Projects', new: 'New project', preferences: 'Preferences', storage: 'Storage', recycle: 'Recycle bin', backup: 'Backups', lexicon: 'Lexicon', lessons: 'Lessons', sample: 'Sample story' };
  const PARAM_VIEWS = ['project', 'build', 'forge', 'anatomy', 'craftlab', 'setting', 'suspense', 'corkboard', 'wild', 'write', 'microscope', 'mutate', 'beta', 'frag', 'bible', 'cast', 'character', 'bonds', 'versions', 'checks', 'dossier'];
  function parse() {
    const raw = (location.hash || '').replace(/^#/, '');
    const m = raw.match(/^(project|build|forge|anatomy|craftlab|setting|suspense|corkboard|wild|write|microscope|mutate|beta|frag|bible|cast|character|bonds|versions|checks|dossier)-(.+)$/);
    if (m) return { name: m[1], param: m[2] };
    const w = raw.match(/^word-(.+)$/);
    if (w) return { name: 'word', param: w[1] };
    const ls = raw.match(/^lesson-(.+)$/);
    if (ls) return { name: 'lesson', param: ls[1] };
    return { name: AOF.VIEWS[raw] && !PARAM_VIEWS.includes(raw) ? raw : 'home', param: null };
  }
  let lastRouteKey = null;
  function route() {
    leaveFns.forEach((f) => { try { f(); } catch (e) { console.error(e); } }); leaveFns = [];
    const main = document.getElementById('main');
    const { name, param } = parse();
    const routeKey = name + ':' + (param || '');
    if (route.started && routeKey !== lastRouteKey && AOF.Sound) AOF.Sound.pageFlip();
    lastRouteKey = routeKey;
    main.replaceChildren(...banners(name));
    try { AOF.VIEWS[name](main, param); }
    catch (e) { console.error(e); main.append(h('div', { class: 'banner bad', role: 'alert' }, 'This page hit an error: ' + e.message + '. Your saved work is not affected.')); }
    const navKey = PARAM_VIEWS.includes(name) || name === 'new' ? 'projects' : name === 'word' ? 'lexicon' : name === 'lesson' ? 'lessons' : name;
    document.querySelectorAll('nav.main a').forEach((a) => { if (a.getAttribute('href') === '#' + navKey) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    const pr = PARAM_VIEWS.includes(name) && (name === 'character' ? app.repo.get('characters', param) : app.repo.get('projects', param));
    const wd = (name === 'word' && AOF.LEX && AOF.LEX.get(param)) || (name === 'lesson' && AOF.lesson && AOF.lesson(param) && { term: AOF.lesson(param).title });
    document.title = (pr ? (pr.title || pr.name) : wd ? wd.term : TITLES[name] || 'Home') + ' · The Anatomy of Fear Engine';
    const h1 = main.querySelector('h1');
    if (h1 && route.started) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: false }); }
    route.started = true;
    window.scrollTo(0, 0);
  }

  // ---------- save indicator ----------
  function wireSaveState() {
    const el = document.getElementById('savestate');
    AOF.on('save-state', (s) => {
      if (s.pending > 0) { el.textContent = 'Saving…'; el.classList.remove('bad'); return; }
      if (s.error) { el.textContent = 'Not saved: ' + s.error.message; el.classList.add('bad'); }
      else { el.textContent = 'All changes saved'; el.classList.remove('bad'); }
    });
    root.addEventListener('beforeunload', (e) => {
      leaveFns.forEach((f) => { try { f(); } catch (x) { /* ignore */ } });
      if (app.repo && app.repo.pendingWrites() > 0) { e.preventDefault(); e.returnValue = ''; }
    });
  }

  // ---------- offline PWA service worker ----------
  function registerOfflineSW() {
    try {
      if (!root.navigator || !('serviceWorker' in root.navigator)) return;
      if (root.location.protocol !== 'https:' && root.location.hostname !== 'localhost') return;
      root.navigator.serviceWorker.register('./sw.js').then((reg) => {
        app.offlineReady = true;
        reg.addEventListener('updatefound', () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener('statechange', () => {
            if (nw.state === 'installed' && root.navigator.serviceWorker.controller) {
              UI.toast('New engine update cached for offline use.', { label: 'Reload', run: () => root.location.reload() });
            }
          });
        });
      }).catch(() => {});
    } catch (e) { /* optional */ }
  }

  // ---------- boot ----------
  async function boot() {
    const main = document.getElementById('main');
    const adapter = await pickAdapter(main);
    app.repo = AOF.createRepo(adapter);
    main.replaceChildren(h('p', { class: 'loading' }, 'Opening your archive…'));
    try { problems = (await app.repo.loadAll()).problems; }
    catch (e) { main.replaceChildren(h('div', { class: 'banner bad', role: 'alert' }, 'Your saved work could not be loaded. ' + e.message + ' Nothing was changed. Reload the page to try again.')); return; }
    const sp = app.repo.get('settings', PREFS_ID);
    app.prefs = Object.assign({}, DEFAULT_PREFS, sp ? { reading: sp.reading, textScale: sp.textScale } : {});
    app.applyPrefs(app.prefs);
    const st = app.repo.get('meta', STATE_ID);
    app.appstate = st ? { lastProjectId: st.lastProjectId || null, lastBackupAt: st.lastBackupAt || null } : {};
    document.getElementById('storekind').textContent = adapter.kind === 'claude' ? 'Saving to your Claude account' : adapter.kind === 'indexeddb' ? 'Saving in this browser' : 'Not saving';
    wireSaveState();
    root.addEventListener('hashchange', route);
    route();
    registerOfflineSW();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})(window);
