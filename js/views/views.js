/* B1 views: home, projects, new project, project page, preferences, storage, recycle bin, backup. */
(function (root) {
  'use strict';
  const AOF = root.AOF, UI = AOF.UI, h = UI.h;
  const V = AOF.VIEWS = {};
  const app = () => AOF.app;

  // ---------- shared pieces ----------
  function genreChips(selected, name) {
    const box = h('div', { class: 'chips', role: 'group', 'aria-label': 'Horror genres' });
    AOF.GENRES.forEach((g) => {
      box.append(h('label', { class: 'chip' }, h('input', { type: 'checkbox', name: name || 'genre', value: g, checked: selected.includes(g) }), g));
    });
    return box;
  }
  const readGenres = (form) => Array.from(form.querySelectorAll('input[name=genre]:checked')).map((i) => i.value);
  const projects = () => app().repo.list('projects').sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  function specimenNo(p) {
    const all = app().repo.list('projects', { includeDeleted: true }).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    const i = all.findIndex((x) => x.id === p.id);
    return 'Specimen No. ' + String(i + 1).padStart(3, '0');
  }

  const lexGo = (lib) => () => V.lexPreset && V.lexPreset({ library: lib });

  // What each mode holds right now.
  const MODE_NOW = {
    apprentice: 'Live in v5.2: Story Construction (197 questions across 19 banks + 42 live Turn-the-Knife probes), 424-entry Complete Lexicon, 30 Craft Lessons, Pass 2 Guided Forge, Craft Lab, and Upgraded Narrative Microscope (Cliché & Paragraph Heatmap).',
    experimentalist: 'Live in v5.2: Prose Mutation Chamber (10 horror lenses + 3-Lens Side-by-Side Compare + word diff), Story-Aware Wildcards (132 patterns, 8 flavor packs, 18 combiners), Visual Setting & Trap Map, Corkboard, and What-If Branching.',
    author: 'Live in v5.2: Manuscript Focus Sanctuary (Word-Goal Bar, 4-tab Story Bible/Threat Peek, Inline 424-Word Lexicon Drawer, Unforgiving Sprint Mode, Scene-Linked Soundscapes, EPUB/DOCX/RTF exports), Book & Beta Studio, and Gist Sync.',
    collaborator: 'Live in v5.2: 3-tier $0 AI Bridge (100% Offline, Free Copy-Paste Prompt Bridge, or Browser-Only BYOK / Local Ollama), plus 32 Flexible Fragment Exercises with Story Bible quick-fill chips.'
  };

  // ---------- home ----------
  V.home = function (main) {
    const last = app().appstate.lastProjectId && app().repo.get('projects', app().appstate.lastProjectId);
    const usable = last && !last.deletedAt ? last : null;
    UI.put(main, 
      h('p', { class: 'specimen' }, 'An interactive laboratory of horror literature · Engine v5.2'),
      h('h1', null, 'What would you like to work on?'),
      h('p', { class: 'lede' }, 'Start a story, or pick up where you left off. Your work saves as you type—even offline.'),
      h('div', { class: 'intents' },
        h('a', { class: 'intent', href: '#new' }, h('strong', null, 'Start a new story'), h('span', null, 'Name it, sketch the premise and choose its genres.')),
        usable
          ? h('a', { class: 'intent', href: '#project-' + usable.id }, h('strong', null, 'Continue: ' + usable.title), h('span', null, 'Last changed ' + AOF.formatDate(usable.updatedAt)))
          : h('a', { class: 'intent', href: '#projects' }, h('strong', null, 'Continue my manuscript'), h('span', null, projects().length ? 'Open one of your projects.' : 'No projects yet. Start one first.')),
        usable ? h('a', { class: 'intent', href: '#craftlab-' + usable.id }, h('strong', null, 'Open Craft Lab'), h('span', null, 'Threat Autopsy & Over-Exposure Meter, Motif Echo Map, and Dialogue Dissector.')) : null,
        usable ? h('a', { class: 'intent', href: '#setting-' + usable.id }, h('strong', null, 'Sketch Setting & Trap Map'), h('span', null, 'Interactive SVG floorplan, locked chokepoints, and Light & Isolation Decay Curve.')) : null,
        usable ? h('a', { class: 'intent', href: '#beta-' + usable.id }, h('strong', null, 'Full-Book Dread & Beta Studio'), h('span', null, 'Planned vs. Drafted Dread Overlay, standalone Beta-Reader .html, and margin feedback.')) : null,
        usable ? h('a', { class: 'intent', href: '#corkboard-' + usable.id }, h('strong', null, 'Visual Corkboard & Timeline'), h('span', null, 'Drag-and-drop scene cards with dread ribbons and Chronology vs. Reader Discovery.')) : null,
        usable ? h('a', { class: 'intent', href: '#microscope-' + usable.id }, h('strong', null, 'Inspect prose under Microscope'), h('span', null, 'Rhythm heartbeat SVG, 5-sense radar, filter-word X-Ray, and Canon leak scanner.')) : null,
        usable ? h('a', { class: 'intent', href: '#mutate-' + usable.id }, h('strong', null, 'Mutate prose in Chamber'), h('span', null, '6 horror rewriting lenses, word-level diff, lens chaining, and safe revisions.')) : null,
        h('a', { class: 'intent', href: usable ? '#build-' + usable.id : '#new' }, h('strong', null, 'Help me develop an idea'), h('span', null, usable ? 'Answer guided questions for “' + usable.title + '”.' : 'Start a story, then answer guided questions about it.')),
        usable ? h('a', { class: 'intent', href: '#forge-' + usable.id }, h('strong', null, 'Enter Guided Forge (Pass 2)'), h('span', null, '6 horror interrogation drills, Cast Auto-Seeder, and Readiness Score for “' + usable.title + '”.')) : null,
        usable ? h('a', { class: 'intent', href: '#suspense-' + usable.id }, h('strong', null, 'Map Dread & Suspense'), h('span', null, 'Epistemic Gaslight Matrix, 7-Beat Dread Curve, and 1-click scene generation.')) : null,
        usable ? h('a', { class: 'intent', href: '#write-' + usable.id }, h('strong', null, 'Write in my manuscript'), h('span', null, 'Focus Sanctuary, Sprint Timer, Soundscape Mixer, and RTF/XHTML exports.')) : null,
        h('a', { class: 'intent', href: usable ? '#frag-' + usable.id : '#new', onclick: () => usable && V.fragPreset && V.fragPreset(usable.id, 'opening-line') }, h('strong', null, 'Generate an opening'), h('span', null, usable ? 'Opening lines and paragraphs, with as much help as you want.' : 'Start a story, then work on its opening.')),
        h('a', { class: 'intent', href: usable ? '#frag-' + usable.id : '#new', onclick: () => usable && V.fragPreset && V.fragPreset(usable.id, 'ending-paragraph') }, h('strong', null, 'Develop an ending'), h('span', null, usable ? 'Ending paragraphs and final sentences.' : 'Start a story, then work on its ending.')),
        h('a', { class: 'intent', href: '#sample' }, h('strong', null, 'Try the sample story'), h('span', null, 'A guided walkthrough: religious body horror in an isolated community, with the big decisions left to you.')),
        h('a', { class: 'intent', href: '#lessons' }, h('strong', null, 'Study a literary technique'), h('span', null, AOF.LESSONS ? AOF.LESSONS.length + ' short lessons with examples and exercises.' : 'Short lessons with examples and exercises.')),
        h('a', { class: 'intent', href: '#lexicon' }, h('strong', null, 'Find the right word'), h('span', null, 'Search the Lexicon of Fear by word, meaning, feeling or sense.')),
        h('a', { class: 'intent', href: usable ? '#wild-' + usable.id : '#new' }, h('strong', null, 'Surprise me'), h('span', null, usable ? 'Draw a wildcard for “' + usable.title + '”.' : 'Start a story, then draw wildcards for it.')),
        h('a', { class: 'intent', href: '#lexicon', onclick: lexGo('atmos') }, h('strong', null, 'Describe a setting'), h('span', null, 'Words for places, light, air and decay, plus the lesson on atmosphere.')),
        h('a', { class: 'intent', href: '#lexicon', onclick: lexGo('fear') }, h('strong', null, 'Explore an emotion'), h('span', null, 'The Lexicon of Fear: shades of dread, how they show, and how strong each is.')),
        h('a', { class: 'intent', href: usable ? '#dossier-' + usable.id : '#backup' }, h('strong', null, 'Export & Back Up'), h('span', null, usable ? 'Obsidian Markdown, Standard RTF, ePub XHTML, Pitch PDF, and SHA-256 backups.' : 'Save a file you can restore on your iPad or another computer.'))
      )
    );
  };

  // ---------- projects ----------
  V.projects = function (main) {
    const list = projects();
    const q = h('input', { type: 'search', placeholder: 'Find a project by title', 'aria-label': 'Find a project by title' });
    const grid = h('div', { class: 'cards' });
    function draw() {
      grid.replaceChildren();
      const term = q.value.trim().toLowerCase();
      const shown = list.filter((p) => !term || p.title.toLowerCase().includes(term));
      if (!shown.length) grid.append(h('div', { class: 'empty' }, list.length ? 'No project title matches that.' : 'No projects yet.'));
      shown.forEach((p) => grid.append(h('article', { class: 'card' },
        h('span', { class: 'specimen' }, specimenNo(p)),
        h('h3', null, h('a', { href: '#project-' + p.id }, p.title)),
        p.logline ? h('p', null, p.logline) : null,
        h('span', { class: 'meta' }, (p.genreTags.length ? p.genreTags.join(', ') + ' · ' : '') + 'Changed ' + AOF.formatDate(p.updatedAt))
      )));
    }
    q.addEventListener('input', draw);
    UI.put(main, 
      h('div', { class: 'row', style: 'justify-content:space-between;margin-bottom:16px' }, h('h1', { style: 'margin:0' }, 'Your projects'), h('a', { class: 'btn primary', href: '#new' }, 'New project')),
      list.length > 3 ? h('div', { class: 'field' }, q) : null,
      grid
    );
    draw();
  };

  // ---------- new project ----------
  V.new = function (main) {
    const err = h('p', { class: 'hint', role: 'alert' });
    const form = h('form', { novalidate: true },
      h('div', { class: 'field' }, h('label', { for: 'np-title' }, 'Working title'), h('input', { id: 'np-title', type: 'text', maxlength: 200, required: true, autocomplete: 'off' })),
      h('div', { class: 'field' }, h('label', { for: 'np-log' }, 'Premise in a sentence ', h('span', { class: 'hint' }, '(optional; you can change it any time)')),
        h('textarea', { id: 'np-log', rows: 3, placeholder: 'For example: a novice discovers that the convent’s purification rite is preparing her body for something.' })),
      h('fieldset', null, h('legend', null, 'Genres ', h('span', { class: 'hint' }, '(choose any; genres combine)')), genreChips([])),
      err,
      h('div', { class: 'row' }, h('button', { type: 'submit', class: 'primary' }, 'Create project'), h('a', { class: 'btn', href: '#home' }, 'Cancel'))
    );
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const title = form.querySelector('#np-title').value.trim();
      if (!title) { err.textContent = 'Give the project a working title first. It can be anything, and you can change it later.'; form.querySelector('#np-title').focus(); return; }
      const btn = form.querySelector('button[type=submit]'); btn.disabled = true;
      try {
        const p = await app().repo.save('projects', { id: AOF.newId('prj'), title, logline: form.querySelector('#np-log').value.trim(), genreTags: readGenres(form), notes: '', mode: 'apprentice' });
        location.hash = '#project-' + p.id;
      } catch (e2) { err.textContent = 'The project was not saved. ' + e2.message; btn.disabled = false; }
    });
    UI.put(main, h('h1', null, 'Start a new story'), h('p', { class: 'lede' }, 'Only a working title is needed. Everything else can wait.'), form);
    setTimeout(() => form.querySelector('#np-title').focus(), 0);
  };

  // ---------- project page ----------
  V.project = function (main, id) {
    const repo = app().repo;
    const p0 = repo.get('projects', id);
    if (!p0 || p0.deletedAt) {
      UI.put(main, h('h1', null, 'Project not found'), h('p', null, p0 ? 'This project is in the recycle bin.' : 'It may have been deleted, or it has not loaded from your account yet.'),
        h('div', { class: 'row' }, p0 ? h('a', { class: 'btn primary', href: '#recycle' }, 'Open the recycle bin') : null, h('a', { class: 'btn', href: '#projects' }, 'All projects')));
      return;
    }
    app().rememberProject(id);
    const status = h('span', { class: 'hint', 'aria-live': 'polite' });
    const title = h('input', { id: 'pj-title', type: 'text', maxlength: 200, value: p0.title });
    const log = h('textarea', { id: 'pj-log', rows: 3 }, p0.logline || '');
    const notes = h('textarea', { id: 'pj-notes', rows: 12, placeholder: 'Anything: images, fears, a first line, questions you have not answered yet.' }, p0.notes || '');
    const words = h('span', { class: 'hint' });
    const genres = genreChips(p0.genreTags || []);
    const modeBox = h('div', { class: 'modes', role: 'radiogroup', 'aria-label': 'Working mode' });
    const modeNow = h('p', { class: 'hint' });
    Object.keys(AOF.MODES).forEach((m) => modeBox.append(h('label', { class: 'mode' },
      h('input', { type: 'radio', name: 'mode', value: m, checked: (p0.mode || 'apprentice') === m }),
      h('span', null, h('strong', null, AOF.MODES[m].name), AOF.MODES[m].text))));
    const showMode = () => { const m = (modeBox.querySelector('input:checked') || {}).value || 'apprentice'; modeNow.textContent = MODE_NOW[m]; };
    const showWords = () => { words.textContent = AOF.countWords(notes.value) + ' words in notes'; };

    async function persist() {
      const t = title.value.trim();
      if (!t) { status.textContent = 'Not saved: the title is empty.'; return; }
      const cur = repo.get('projects', id); if (!cur || cur.deletedAt) return;
      Object.assign(cur, { title: t, logline: log.value.trim(), notes: notes.value, genreTags: readGenres(main), mode: (modeBox.querySelector('input:checked') || {}).value || 'apprentice' });
      status.textContent = 'Saving…';
      try { await repo.save('projects', cur); status.textContent = 'Saved'; }
      catch (e) { status.textContent = 'Not saved. ' + e.message; }
    }
    const save = AOF.debounce(persist, 700);
    app().onLeave(() => save.flush());
    [title, log, notes].forEach((el) => el.addEventListener('input', () => { status.textContent = 'Editing…'; save(); }));
    notes.addEventListener('input', showWords);
    genres.addEventListener('change', () => save());
    modeBox.addEventListener('change', () => { showMode(); save.flush(); persist(); });
    showMode(); showWords();

    async function duplicate() {
      save.flush();
      const copy = await AOF.copyProject(repo, id, { titleSuffix: '(copy)' });
      UI.toast('Made a copy. The original is unchanged.');
      location.hash = '#project-' + copy.id;
    }
    async function toBin() {
      save.flush();
      await repo.trash('projects', id);
      location.hash = '#projects';
      UI.toast('Moved “' + title.value.trim() + '” to the recycle bin.', { label: 'Undo', run: async () => { await repo.restore('projects', id); location.hash = '#project-' + id; } });
    }

    UI.projectHeader(main, id, 'project');
    const S = AOF.Story, bid = S.activeBranch(repo, id);
    const allF = S.inBranch(repo, 'facts', id, bid).filter((f) => f.status !== 'rejected');
    const nF = allF.filter((f) => f.status === 'canon').length;
    const nC = S.inBranch(repo, 'characters', id, bid).length;
    const rd = AOF.Forge ? AOF.Forge.readiness(repo, id, bid) : null;
    const fg = AOF.Forge ? AOF.Forge.get(repo, id, bid) : null;
    const alerts = AOF.Forge ? AOF.Forge.audit(repo, id, bid) : [];
    const nextAlert = alerts[0];
    UI.put(main,
      h('p', { class: 'specimen' }, specimenNo(p0) + ' · ' + nF + '/' + allF.length + ' confirmed canon · ' + nC + ' character(s) · ' + S.branchName(repo, id, bid) + (rd ? ' · ' + rd.overall + '% readiness' : '')),
      rd ? h('section', { class: 'forge-dash' },
        h('div', { class: 'row', style: 'justify-content:space-between;align-items:flex-start' },
          h('div', null,
            h('strong', null, 'Next Recommended Step · ' + rd.overall + '% Horror Readiness'),
            h('p', { class: 'hint', style: 'margin:4px 0 0' }, nextAlert ? nextAlert.title + ' — ' + nextAlert.text : 'Your Phase 1–6 horror pillars are forged. Open Dossier & Export to ship!')),
          h('div', { class: 'row' },
            h('a', { class: 'btn primary', href: nextAlert ? nextAlert.href : '#dossier-' + id }, nextAlert ? nextAlert.cta + ' →' : 'Open Dossier →'),
            h('a', { class: 'btn', href: '#forge-' + id }, 'Guided Forge'))),
        h('div', { class: 'readiness-grid' }, rd.pillars.map((pl) => h('div', { class: 'card', style: 'padding:10px 12px' },
          h('div', { class: 'row', style: 'justify-content:space-between' }, h('span', { class: 'hint' }, pl.label), h('strong', null, pl.pct + '%')),
          h('div', { class: 'rbar' }, h('span', { style: 'width:' + pl.pct + '%' }))))),
        fg && V.miniDreadSparkline ? h('div', null, h('span', { class: 'hint' }, 'Live 7-Beat Dread Curve Sparkline:'), V.miniDreadSparkline(fg.dreadBeats)) : null) : null,
      h('div', { class: 'split' },
        h('section', null,
          h('div', { class: 'field' }, h('label', { for: 'pj-title' }, 'Working title'), title),
          h('div', { class: 'field' }, h('label', { for: 'pj-log' }, 'Premise in a sentence'), log),
          h('fieldset', null, h('legend', null, 'Genres'), genres),
          h('div', { class: 'field' }, h('label', { for: 'pj-notes' }, 'Notes ', words), notes),
          h('fieldset', null, h('legend', null, 'Working mode'), modeBox, modeNow)
        ),
        h('aside', { class: 'side' },
          h('p', null, status),
          h('p', { class: 'hint' }, 'Created ' + AOF.formatDate(p0.createdAt)),
          h('div', { class: 'row', style: 'flex-direction:column;align-items:stretch' },
            h('a', { class: 'btn primary', href: '#dossier-' + id }, 'Story Dossier & Obsidian Export'),
            h('button', { type: 'button', onclick: duplicate }, 'Duplicate to try another direction'),
            h('button', { type: 'button', onclick: () => { save.flush(); app().exportBackup({ kind: 'project', projectId: id }); } }, 'Back up this project'),
            h('button', { type: 'button', class: 'danger', onclick: toBin }, 'Move to recycle bin')
          ),
          h('p', { class: 'hint', style: 'margin-top:16px' }, 'Saves happen as you type. The recycle bin keeps deleted projects until you empty it.')
        )
      )
    );
  };

  // ---------- preferences ----------
  V.preferences = function (main) {
    const pr = app().prefs;
    const radios = h('div', { class: 'chips', role: 'radiogroup', 'aria-label': 'Reading mode' },
      [['auto', 'Match system'], ['light', 'Midnight Reliquary (Light)'], ['dark', 'Midnight Reliquary (Dark)'], ['clinical', 'Clinical Fluorescent'], ['archival', 'Archival Dossier'], ['sepia', 'Sepia Parchment'], ['candlelit', 'Candlelit Vellum'], ['abattoir', 'Abattoir Tile'], ['nocturne', 'Nocturne Ink']].map(([v, l]) =>
        h('label', { class: 'chip' }, h('input', { type: 'radio', name: 'reading', value: v, checked: pr.reading === v }), l)));
    const size = h('input', { type: 'range', min: 90, max: 150, step: 10, value: Math.round(pr.textScale * 100), id: 'pf-size', style: 'width:100%;max-width:360px' });
    const sizeLabel = h('span', { class: 'hint' }, Math.round(pr.textScale * 100) + '%');
    const status = h('p', { class: 'hint', 'aria-live': 'polite' });
    async function commit() {
      const next = { reading: (radios.querySelector('input:checked') || {}).value || 'auto', textScale: Number(size.value) / 100 };
      app().applyPrefs(next);
      try { await app().savePrefs(next); status.textContent = 'Saved.'; } catch (e) { status.textContent = 'Not saved. ' + e.message; }
    }
    radios.addEventListener('change', commit);
    size.addEventListener('input', () => { sizeLabel.textContent = size.value + '%'; app().applyPrefs({ reading: app().prefs.reading, textScale: Number(size.value) / 100 }); });
    size.addEventListener('change', commit);

    // Zero-Cost Optional AI Bridge settings (stored only in this browser)
    const aiCfg = AOF.AI ? AOF.AI.load() : { mode: 'bridge', provider: 'ollama', model: 'llama3.2', endpoint: 'http://localhost:11434/v1/chat/completions', apiKey: '' };
    const aiModeRadios = h('div', { class: 'chips', role: 'radiogroup', 'aria-label': 'Optional AI Mode' },
      [['offline', '1. Offline Engine ($0)'], ['bridge', '2. Free Copy-Paste Prompt Bridge ($0)'], ['byok', '3. Optional BYOK / Local Ollama']].map(([v, l]) =>
        h('label', { class: 'chip' }, h('input', { type: 'radio', name: 'ai-mode', value: v, checked: aiCfg.mode === v }), l)));
    const aiProv = h('select', null, [['ollama', 'Local Ollama (Free on your computer)'], ['gemini', 'Google Gemini API (Free tier available)'], ['openai', 'OpenAI / OpenRouter compatible']].map(([v, l]) => h('option', { value: v, selected: aiCfg.provider === v }, l)));
    const aiModel = h('input', { type: 'text', value: aiCfg.model || '' });
    const aiEnd = h('input', { type: 'text', value: aiCfg.endpoint || '' });
    const aiKey = h('input', { type: 'password', value: aiCfg.apiKey || '', placeholder: 'Stored only in this browser (blank for Ollama)' });
    const byokWrap = h('div', { style: aiCfg.mode === 'byok' ? '' : 'display:none' },
      h('div', { class: 'field' }, h('label', null, 'Provider'), aiProv),
      h('div', { class: 'field' }, h('label', null, 'Model'), aiModel),
      h('div', { class: 'field' }, h('label', null, 'Endpoint URL'), aiEnd),
      h('div', { class: 'field' }, h('label', null, 'API Key'), aiKey));
    aiModeRadios.addEventListener('change', () => { const m = (aiModeRadios.querySelector('input:checked') || {}).value; byokWrap.style.display = m === 'byok' ? '' : 'none'; });
    aiProv.addEventListener('change', () => {
      if (aiProv.value === 'ollama') { aiEnd.value = 'http://localhost:11434/v1/chat/completions'; aiModel.value = 'llama3.2'; }
      else if (aiProv.value === 'gemini') { aiEnd.value = 'https://generativelanguage.googleapis.com'; aiModel.value = 'gemini-2.5-flash'; }
      else { aiEnd.value = 'https://openrouter.ai/api/v1/chat/completions'; aiModel.value = 'openai/gpt-4o-mini'; }
    });

    // Archival Foley & Soundscape Controls
    const sndOn = h('input', { type: 'checkbox', checked: AOF.Sound ? AOF.Sound.isEnabled() : true });
    const twOn = h('input', { type: 'checkbox', checked: AOF.Sound ? AOF.Sound.isTypewriter() : false });
    const sndVol = h('input', { type: 'range', min: 15, max: 100, step: 5, value: Math.round((AOF.Sound ? AOF.Sound.volume() : 0.72) * 100), style: 'width:100%;max-width:260px' });
    const sndVolLbl = h('span', { class: 'hint' }, sndVol.value + '%');
    sndOn.addEventListener('change', () => { if (AOF.Sound) { AOF.Sound.setEnabled(sndOn.checked); if (sndOn.checked) AOF.Sound.click(true); } });
    twOn.addEventListener('change', () => { if (AOF.Sound) { AOF.Sound.setTypewriter(twOn.checked); if (twOn.checked) AOF.Sound.typeKey(true, true); } });
    sndVol.addEventListener('input', () => { sndVolLbl.textContent = sndVol.value + '%'; if (AOF.Sound) AOF.Sound.setVolume(Number(sndVol.value) / 100); });
    sndVol.addEventListener('change', () => { if (AOF.Sound && AOF.Sound.isEnabled()) AOF.Sound.pageFlip(true); });

    UI.put(main, h('h1', null, 'Preferences'),
      h('fieldset', null, h('legend', null, 'Studio atmosphere & reading theme'), radios, h('p', { class: 'hint' }, 'Choose a curated literary or clinical palette, or follow your device’s dark/light setting.')),
      h('fieldset', null, h('legend', null, 'Text size'), h('div', { class: 'row' }, size, sizeLabel)),
      status,
      h('fieldset', { style: 'margin-top:20px' }, h('legend', null, 'Archival sound effects & Procedural Soundscape'),
        h('label', { class: 'check' }, sndOn, 'Play tactile clicks and parchment page-flip sounds'),
        h('label', { class: 'check' }, twOn, 'Play mechanical typewriter keystrokes & carriage return bell in Manuscript'),
        h('div', { class: 'row', style: 'margin:8px 0 12px' }, h('span', { class: 'hint' }, 'Foley Volume'), sndVol, sndVolLbl),
        h('div', { class: 'row wrap' },
          h('button', { type: 'button', class: 'primary', onclick: () => AOF.Sound && AOF.Sound.toggleDrawer() }, 'Open Procedural Soundscape Mixer'),
          h('button', { type: 'button', 'data-sound': 'none', onclick: () => AOF.Sound && AOF.Sound.click(true) }, 'Test Click'),
          h('button', { type: 'button', 'data-sound': 'none', onclick: () => AOF.Sound && AOF.Sound.pageFlip(true) }, 'Test Page Flip'),
          h('button', { type: 'button', 'data-sound': 'none', onclick: () => AOF.Sound && AOF.Sound.bell(true) }, 'Test Sprint Bell'))),
      h('fieldset', { style: 'margin-top:20px' }, h('legend', null, 'Optional AI Bridge ($0 Developer Cost)'),
        h('p', { class: 'hint' }, 'Everything in this app works offline for free. Enable BYOK / Local Ollama only if you want a live “Run with AI” button inside Copy AI Prompt dialogs; keys stay strictly in this browser.'),
        aiModeRadios, byokWrap,
        h('button', { type: 'button', class: 'primary', style: 'margin-top:8px', onclick: () => {
          AOF.AI && AOF.AI.save({ mode: (aiModeRadios.querySelector('input:checked') || {}).value || 'bridge', provider: aiProv.value, model: aiModel.value.trim(), endpoint: aiEnd.value.trim(), apiKey: aiKey.value.trim() });
          UI.toast('Optional AI Bridge settings saved in this browser.');
        } }, 'Save AI Bridge settings')));
  };

  // ---------- storage status ----------
  V.storage = function (main) {
    const a = app(), info = a.repo.adapter, c = a.repo.counts();
    const result = h('p', { class: 'hint', 'aria-live': 'polite' });
    const explain = {
      claude: 'Your projects are kept in your Claude account, so the same projects appear on your iPad and any computer where you open this page signed in to the same account. Each project can hold about 256 KB of text, and an account can hold many thousands of records. Backup files are still worth keeping, because they are a copy outside your account.',
      indexeddb: 'Your projects are kept in this browser on this device only. They do not appear on your other devices, and clearing the browser’s website data deletes them. Make backup files often, and use them to move work between your iPad and a computer.',
      memory: 'Nothing is being kept. Closing or reloading the page loses all work. This happens when neither your Claude account nor the browser’s storage could be reached. Make a backup file before you leave.'
    }[info.kind];
    async function probe() {
      result.textContent = 'Testing…';
      const t0 = Date.now();
      try { await a.repo.save('meta', { id: 'meta-saveprobe', type: 'meta', checkedAt: AOF.now() }); result.textContent = 'Test save worked in ' + (Date.now() - t0) + ' ms.'; }
      catch (e) { result.textContent = 'Test save failed. ' + e.message; }
    }
    UI.put(main, h('h1', null, 'Where your work is kept'),
      h('table', { class: 'ledger' }, h('tbody', null,
        h('tr', null, h('th', null, 'Saving to'), h('td', null, info.label)),
        h('tr', null, h('th', null, 'Loaded from storage'), h('td', null, a.repo.isConfirmed() ? 'Yes, confirmed' : 'Not confirmed yet; the list may be incomplete')),
        h('tr', null, h('th', null, 'Projects'), h('td', null, c.projects.live + ' active, ' + c.projects.trashed + ' in the recycle bin')),
        h('tr', null, h('th', null, 'Last full backup'), h('td', null, a.appstate.lastBackupAt ? AOF.formatDate(a.appstate.lastBackupAt) : 'Never')),
        h('tr', null, h('th', null, 'App version'), h('td', null, AOF.VERSION + ' (data schema ' + AOF.SCHEMA_VERSION + ')')),
        h('tr', null, h('th', null, 'Offline app cache (PWA)'), h('td', null, a.offlineReady ? 'Active — cached for offline / airplane-mode use' : (navigator && 'serviceWorker' in navigator ? 'Available on HTTPS (GitHub Pages)' : 'Not supported in this browser')))
      )),
      h('p', null, explain),
      h('p', null, 'Storage never copies itself between the Claude account and a browser. The only way to move work between them is a backup file.'),
      h('div', { class: 'row' }, h('button', { type: 'button', onclick: probe }, 'Run a test save'), h('a', { class: 'btn', href: '#backup' }, 'Backups')),
      result);
  };

  // ---------- recycle bin ----------
  const BIN_KINDS = { projects: 'Project', branches: 'Version', facts: 'Fact', characters: 'Character', relationships: 'Relationship', wildcards: 'Wildcard', chapters: 'Chapter', scenes: 'Scene', fragments: 'Fragment' };
  const binLabel = (c, r) => c === 'projects' ? r.title : c === 'facts' ? r.statement : c === 'wildcards' ? (r.editedText || r.text) : c === 'chapters' || c === 'scenes' ? r.title : c === 'fragments' ? String(r.text).slice(0, 80) : c === 'relationships' ? (r.kind || 'Relationship') : r.name;
  // Deleting a project forever also deletes everything inside it.
  async function purgeProjectAll(repo, pid) {
    for (const c of AOF.COLLECTIONS) {
      if (c === 'projects' || c === 'meta' || c === 'settings') continue;
      for (const r of repo.list(c, { includeDeleted: true }).filter((x) => x.projectId === pid)) await repo.purge(c, r.id);
    }
    await repo.purge('projects', pid);
  }
  V.recycle = function (main) {
    const repo = app().repo;
    const items = [];
    for (const c of Object.keys(BIN_KINDS)) {
      for (const r of repo.list(c, { deleted: true })) {
        let where = '';
        if (c !== 'projects') {
          const p = repo.get('projects', r.projectId);
          if (!p || p.deletedAt) continue; // listed with its project instead
          where = p.title + (r.branchId && r.branchId !== 'main' ? ' · ' + AOF.Story.branchName(repo, r.projectId, r.branchId) : '');
        }
        items.push({ c, r, where });
      }
    }
    items.sort((a, b) => b.r.deletedAt.localeCompare(a.r.deletedAt));
    UI.put(main, h('h1', null, 'Recycle bin'), h('p', { class: 'lede' }, 'Deleted items stay here until you delete them forever.'));
    if (!items.length) { UI.put(main, h('div', { class: 'empty' }, 'The recycle bin is empty.')); return; }
    const purge = async (it) => {
      const extra = it.c === 'projects' ? ' Everything inside it (facts, characters, versions, snapshots) goes too.' : '';
      if (!(await UI.confirm('Delete forever?', '“' + binLabel(it.c, it.r) + '” will be gone for good. This cannot be undone.' + extra + ' A backup file made earlier still holds it.', 'Delete forever', true))) return;
      if (it.c === 'projects') await purgeProjectAll(repo, it.r.id); else await repo.purge(it.c, it.r.id);
      app().rerender();
    };
    const table = h('table', { class: 'ledger' }, h('thead', null, h('tr', null, h('th', null, 'Item'), h('th', null, 'Deleted'), h('th', null, ''))),
      h('tbody', null, items.map((it) => h('tr', null,
        h('td', null, h('span', { class: 'hint' }, BIN_KINDS[it.c] + (it.where ? ' in ' + it.where : '')), h('div', null, binLabel(it.c, it.r))),
        h('td', null, AOF.formatDate(it.r.deletedAt)),
        h('td', null, h('div', { class: 'row' },
          h('button', { type: 'button', onclick: async () => { await repo.restore(it.c, it.r.id); UI.toast('Restored “' + binLabel(it.c, it.r) + '”.'); app().rerender(); } }, 'Restore'),
          h('button', { type: 'button', class: 'danger', onclick: () => purge(it) }, 'Delete forever')))))));
    const empty = async () => {
      if (!(await UI.confirm('Empty the recycle bin?', items.length + ' item(s) will be deleted for good. This cannot be undone.', 'Empty the bin', true))) return;
      for (const it of items) { if (it.c === 'projects') await purgeProjectAll(repo, it.r.id); else if (repo.get(it.c, it.r.id)) await repo.purge(it.c, it.r.id); }
      app().rerender();
    };
    UI.put(main, table, h('button', { type: 'button', class: 'danger', onclick: empty }, 'Empty the recycle bin'));
  };

  // ---------- backup & restore ----------
  V.backup = function (main) {
    const a = app();
    const list = projects();
    const pick = h('select', { id: 'bk-pick', 'aria-label': 'Project to back up' }, list.map((p) => h('option', { value: p.id }, p.title)));
    const file = h('input', { type: 'file', accept: '.json,application/json', id: 'bk-file' });
    const paste = h('textarea', { rows: 5, id: 'bk-paste', placeholder: 'Or paste the contents of a backup file here.' });
    const out = h('div', { 'aria-live': 'polite' });

    function showPreview(res) {
      out.replaceChildren();
      if (!res.ok) { out.append(h('div', { class: 'banner bad' }, res.error)); return; }
      const diffs = AOF.diffBackup ? AOF.diffBackup(a.repo, res.backup) : [];
      const badgeFor = (st) => st === 'local-newer' ? ['b-unresolved', 'LOCAL IS NEWER ⚠']
        : st === 'backup-newer' ? ['b-canon', 'BACKUP IS NEWER']
        : st === 'same' ? ['', 'IDENTICAL']
        : ['b-canon', 'NEW PROJECT'];
      const diffTable = diffs.length ? h('table', { class: 'ledger', style: 'margin:10px 0' },
        h('thead', null, h('tr', null, h('th', null, 'Project'), h('th', null, 'Status'), h('th', null, 'In Backup File'), h('th', null, 'Currently Here'))),
        h('tbody', null, diffs.map((d) => {
          const [cls, lbl] = badgeFor(d.status);
          return h('tr', null,
            h('td', null, h('strong', null, d.title)),
            h('td', null, h('span', { class: 'badge ' + cls }, lbl)),
            h('td', { class: 'hint' }, d.backup.facts + ' facts · ' + d.backup.scenes + ' scenes · ' + d.backup.words.toLocaleString() + 'w'),
            h('td', { class: 'hint' }, d.local ? (d.local.facts + ' facts · ' + d.local.scenes + ' scenes · ' + d.local.words.toLocaleString() + 'w') : 'Not yet on this device'));
        }))) : null;
      const hasLocalNewer = diffs.some((d) => d.status === 'local-newer');
      out.append(h('div', { class: 'banner ' + (hasLocalNewer ? '' : 'ok') },
        h('p', null, 'This backup is complete and intact (SHA-256 / integrity verified). Exported ' + AOF.formatDate(res.backup.exportedAt) + '.'),
        hasLocalNewer ? h('p', { style: 'color:var(--warn);font-weight:600' }, 'Heads up: at least one project on this device is newer than the backup file. Consider “Add as copies” to keep both.') : null,
        diffTable,
        res.warnings.length ? h('p', { class: 'hint' }, res.warnings.join(' ')) : null,
        h('div', { class: 'row' },
          h('button', { type: 'button', class: 'primary', onclick: () => apply(res.backup, 'copy') }, 'Add as copies'),
          h('button', { type: 'button', onclick: () => apply(res.backup, 'replace') }, 'Replace matching projects')),
        h('p', { class: 'hint' }, 'Add as copies never changes anything you have now. Replace brings back each project exactly as it was in the file; your current version goes to the recycle bin first.')));
    }

    async function read() {
      out.replaceChildren();
      let text = paste.value.trim();
      if (!text && file.files && file.files[0]) text = await file.files[0].text();
      if (!text) { out.append(h('p', { class: 'hint' }, 'Choose a backup file or paste its contents first.')); return; }
      showPreview(AOF.readBackup(text));
    }
    async function apply(backup, mode) {
      try {
        const r = await AOF.applyBackup(a.repo, backup, mode);
        UI.toast('Restored: ' + r.added + ' added, ' + r.replaced + ' replaced' + (r.savedToBin ? ', ' + r.savedToBin + ' earlier version(s) kept in the recycle bin.' : '.'));
        location.hash = '#projects';
      } catch (e) { out.replaceChildren(h('div', { class: 'banner bad' }, 'The restore stopped part way. ' + e.message + ' Anything already restored stays; you can run it again.')); }
    }

    // Optional $0 Private GitHub Gist Cross-Device Sync
    const scfg = AOF.Sync ? AOF.Sync.load() : { token: '', gistId: '', lastSyncAt: null };
    const ghTok = h('input', { type: 'password', value: scfg.token || '', placeholder: 'GitHub Personal Access Token (gist scope only — stored strictly in this browser)' });
    const ghGist = h('input', { type: 'text', value: scfg.gistId || '', placeholder: 'Leave blank on first push to create a new private Gist automatically' });
    const syncStatus = h('p', { class: 'hint', 'aria-live': 'polite' }, scfg.lastSyncAt ? 'Last Gist sync: ' + AOF.formatDate(scfg.lastSyncAt) + (scfg.gistId ? ' · Gist ID: ' + scfg.gistId : '') : 'Not synced yet.');
    const saveSyncCfg = () => AOF.Sync && AOF.Sync.save({ token: ghTok.value.trim(), gistId: ghGist.value.trim() });

    const noSnaps = h('input', { type: 'checkbox', id: 'bk-nosnaps' });
    UI.put(main, h('h1', null, 'Backups & Cross-Device Sync'),
      h('p', { class: 'lede' }, 'A backup is a single SHA-256 verified file holding your projects. Export files manually or sync directly between desktop and iPad via a free private GitHub Gist.'),
      h('h2', null, 'Make a local backup file'),
      h('p', null, 'Last full backup: ' + (a.appstate.lastBackupAt ? AOF.formatDate(a.appstate.lastBackupAt) : 'never') + '.'),
      h('label', { class: 'check' }, noSnaps, ' Exclude snapshot history (produces a much smaller backup file)'),
      h('div', { class: 'row', style: 'margin-bottom:12px' }, h('button', { type: 'button', class: 'primary', onclick: () => a.exportBackup({ kind: 'all', excludeSnapshots: noSnaps.checked }) }, 'Back up everything')),
      list.length ? h('div', { class: 'row', style: 'margin-bottom:24px' }, pick, h('button', { type: 'button', onclick: () => a.exportBackup({ kind: 'project', projectId: pick.value, excludeSnapshots: noSnaps.checked }) }, 'Back up this project')) : null,
      AOF.Sync ? h('section', { class: 'qcard', style: 'margin:24px 0' },
        h('h2', { style: 'margin-top:0' }, 'Optional $0 Private GitHub Gist Sync (Desktop ↔ iPad)'),
        h('p', { class: 'hint' }, 'Create a classic GitHub token with ONLY the “gist” checkbox enabled. Your token stays strictly in this browser’s localStorage and talks directly to GitHub—zero third-party servers.'),
        h('div', { class: 'field' }, h('label', null, 'GitHub Token (gist scope)'), ghTok),
        h('div', { class: 'field' }, h('label', null, 'Private Gist ID (copy this ID to your other device to link them)'), ghGist),
        syncStatus,
        h('div', { class: 'row wrap' },
          h('button', { type: 'button', onclick: () => { saveSyncCfg(); UI.toast('Sync credentials saved in this browser.'); } }, 'Save Credentials'),
          h('button', { type: 'button', class: 'primary', onclick: async () => {
            saveSyncCfg(); syncStatus.textContent = 'Pushing backup to your private Gist…';
            try {
              const r = await AOF.Sync.push(a.repo, { excludeSnapshots: true });
              ghGist.value = r.gistId;
              syncStatus.textContent = 'Pushed ' + r.bytes.toLocaleString() + ' B at ' + AOF.formatDate(r.updatedAt) + ' · Gist ID: ' + r.gistId;
              UI.toast('Synced to private GitHub Gist!');
            } catch (e) { syncStatus.textContent = e.message; UI.toast(e.message); }
          } }, 'Push to Private Gist'),
          h('button', { type: 'button', onclick: async () => {
            saveSyncCfg(); syncStatus.textContent = 'Fetching backup from your private Gist…';
            try {
              const res = await AOF.Sync.pull();
              syncStatus.textContent = 'Fetched cleanly—review the Diff-Before-Restore preview below!';
              showPreview(res);
            } catch (e) { syncStatus.textContent = e.message; UI.toast(e.message); }
          } }, 'Pull & Diff from Private Gist'))) : null,
      h('h2', null, 'Restore from a backup file'),
      h('div', { class: 'field' }, h('label', { for: 'bk-file' }, 'Backup file'), file),
      h('div', { class: 'field' }, paste),
      h('button', { type: 'button', onclick: read }, 'Check the backup'),
      out);
  };
})(typeof window !== 'undefined' ? window : globalThis);
