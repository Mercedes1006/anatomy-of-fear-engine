/* Anatomy of Fear Engine v2.0 — Guided Forge, Horror Anatomy, Epistemic Matrix, Dread Curve,
   6-Rule Horror Health Audit, Obsidian/Spoiler-Safe Exports, and Zero-Cost Optional AI Bridge. */
(function (root) {
  'use strict';
  const AOF = root.AOF, S = AOF.Story, Q = AOF.Q;
  const F = AOF.Forge = {};

  // ---- Zero-Cost Optional AI Bridge (Offline / Copy-Paste Bridge / Browser-Only BYOK) ----
  const AI_KEY = 'aof_optional_ai_v2';
  const AI_DEFAULT = { mode: 'bridge', provider: 'ollama', model: 'llama3.2', endpoint: 'http://localhost:11434/v1/chat/completions', apiKey: '' };
  AOF.AI = {
    load() {
      try { const raw = root.localStorage && root.localStorage.getItem(AI_KEY); if (raw) return Object.assign({}, AI_DEFAULT, JSON.parse(raw)); } catch (e) { /* ignore */ }
      return Object.assign({}, AI_DEFAULT);
    },
    save(cfg) {
      const next = Object.assign({}, AI_DEFAULT, cfg);
      try { root.localStorage && root.localStorage.setItem(AI_KEY, JSON.stringify(next)); } catch (e) { /* ignore */ }
      return next;
    },
    async run(promptText) {
      const cfg = AOF.AI.load();
      if (cfg.mode !== 'byok') throw new Error('Switch Optional AI to BYOK / Local Ollama in Preferences to run live, or copy the prompt for free.');
      if (cfg.provider === 'gemini') {
        if (!cfg.apiKey) throw new Error('Enter your Gemini API key in Preferences.');
        const url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(cfg.model || 'gemini-2.5-flash') + ':generateContent?key=' + encodeURIComponent(cfg.apiKey);
        const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contents: [{ parts: [{ text: promptText }] }] }) });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const j = await res.json();
        return (j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts && j.candidates[0].content.parts[0] && j.candidates[0].content.parts[0].text) || 'No text returned.';
      }
      const headers = { 'Content-Type': 'application/json' };
      if (cfg.apiKey) headers.Authorization = 'Bearer ' + cfg.apiKey;
      const res = await fetch(cfg.endpoint || AI_DEFAULT.endpoint, {
        method: 'POST', headers,
        body: JSON.stringify({ model: cfg.model || 'llama3.2', messages: [{ role: 'system', content: 'You are a literary horror developmental editor.' }, { role: 'user', content: promptText }] })
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const j = await res.json();
      return (j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content) || 'No text returned.';
    }
  };

  F.EPISTEMIC_PHASES = [
    { id: 'p1', short: 'Normalcy', label: 'Act I · Uncanny Normalcy' },
    { id: 'p2', short: 'First Crack', label: 'Act I · First Crack' },
    { id: 'p3', short: 'Trap Closes', label: 'Act II · Trap Closes' },
    { id: 'p4', short: 'Sanctuary', label: 'Act II · False Sanctuary' },
    { id: 'p5', short: 'Climax', label: 'Act III · Climax & Aftermath' }
  ];
  F.EPISTEMIC_STATES = [
    { id: 'hidden', label: 'HIDDEN', effect: 'Mystery / Paranoia', cls: 'ep-hidden' },
    { id: 'gaslit', label: 'GASLIT', effect: 'False Belief', cls: 'ep-gaslit' },
    { id: 'suspected', label: 'SUSPECTED', effect: 'Paranoid Tension', cls: 'ep-suspected' },
    { id: 'dread', label: 'DREAD', effect: 'Dramatic Irony', cls: 'ep-dread' },
    { id: 'revealed', label: 'REVEALED', effect: 'Shock / Rupture', cls: 'ep-revealed' }
  ];

  function defaultAnatomy() {
    return {
      surfaceMask: '', trueMechanism: '', hardRules: '', steelmanLogic: '', uncannyTell: '',
      sensorySmell: '', sensorySound: '', sensoryTexture: '',
      euphemisms: [{ polite: 'Stewardship / Protocol', reality: 'What the system actually does behind closed doors' }]
    };
  }

  function defaultBeats() {
    return [
      { id: 'b1', num: 1, title: 'Uncanny Normalcy', emotion: 'Numbness', physical: 2, psych: 3, complicity: 2, cage: 4, summary: '', motifBeat: '', complicityChoice: '' },
      { id: 'b2', num: 2, title: 'The First Crack', emotion: 'Unease', physical: 3, psych: 5, complicity: 3, cage: 5, summary: '', motifBeat: '', complicityChoice: '' },
      { id: 'b3', num: 3, title: 'The Cage Tightens', emotion: 'Fear', physical: 5, psych: 6, complicity: 4, cage: 8, summary: '', motifBeat: '', complicityChoice: '' },
      { id: 'b4', num: 4, title: 'False Sanctuary', emotion: 'Hope / Dread', physical: 3, psych: 5, complicity: 6, cage: 7, summary: '', motifBeat: '', complicityChoice: '' },
      { id: 'b5', num: 5, title: 'First Complicity', emotion: 'Shame / Rage', physical: 6, psych: 8, complicity: 8, cage: 9, summary: '', motifBeat: '', complicityChoice: '' },
      { id: 'b6', num: 6, title: 'Climax Ceremony', emotion: 'Terror / Clarity', physical: 9, psych: 10, complicity: 10, cage: 10, summary: '', motifBeat: '', complicityChoice: '' },
      { id: 'b7', num: 7, title: 'Transformed Aftermath', emotion: 'Cold Clarity', physical: 3, psych: 9, complicity: 9, cage: 7, summary: '', motifBeat: '', complicityChoice: '' }
    ];
  }

  function defaultEpistemic(repo, pid, bid) {
    const facts = S.inBranch(repo, 'facts', pid, bid).filter((f) => f.status !== 'rejected' && !S.isCraftFact(f));
    const picks = ['C-009', 'C-013', 'C-022', 'C-025', 'C-027', 'C-035'].map((qid) => facts.find((f) => f.origin === 'questionnaire:' + qid)).filter(Boolean);
    const base = picks.length ? picks : facts.slice(0, 5);
    return base.map((f, i) => ({
      id: 'epi-' + i + '-' + f.id.slice(-5), factId: f.id, label: f.statement,
      believedLie: f.origin === 'questionnaire:C-027' ? 'The institution insists this is a benign, necessary stewardship.' : '',
      cells: { p1: 'hidden', p2: 'suspected', p3: 'dread', p4: 'gaslit', p5: 'revealed' }
    }));
  }

  F.get = (repo, pid, bid) => {
    bid = bid || S.activeBranch(repo, pid);
    const existing = S.inBranch(repo, 'forges', pid, bid)[0];
    if (existing) {
      if (!existing.anatomy) existing.anatomy = defaultAnatomy();
      if (!Array.isArray(existing.dreadBeats) || !existing.dreadBeats.length) existing.dreadBeats = defaultBeats();
      if (!Array.isArray(existing.epistemicRows)) existing.epistemicRows = defaultEpistemic(repo, pid, bid);
      if (!existing.drills) existing.drills = {};
      if (!existing.collisions) existing.collisions = {};
      if (!existing.sceneLinks) existing.sceneLinks = {};
      return existing;
    }
    return {
      id: null, type: 'forge', projectId: pid, branchId: bid,
      drills: {}, anatomy: defaultAnatomy(), epistemicRows: defaultEpistemic(repo, pid, bid),
      dreadBeats: defaultBeats(), collisions: {}, sceneLinks: {}
    };
  };

  F.save = async (repo, pid, bid, patch) => {
    bid = bid || S.activeBranch(repo, pid);
    const cur = F.get(repo, pid, bid);
    const next = Object.assign({}, cur, patch, { id: cur.id || AOF.newId('fge'), type: 'forge', projectId: pid, branchId: bid });
    return repo.save('forges', next);
  };

  // ---- Dynamic Premise-Aware Pass 2 Interrogation Drills ----
  F.factByOrigin = (repo, pid, bid, qid) => S.inBranch(repo, 'facts', pid, bid).find((f) => f.status !== 'rejected' && f.origin === 'questionnaire:' + qid);

  F.drills = (repo, pid, bid) => {
    bid = bid || S.activeBranch(repo, pid);
    const p = repo.get('projects', pid) || { title: 'Untitled', logline: '' };
    const fg = F.get(repo, pid, bid);
    const f = (qid, fb) => (F.factByOrigin(repo, pid, bid, qid) || {}).value || fb;
    const ans = Q.answers(repo, pid, bid);
    const c19Skipped = ans['C-019'] && ans['C-019'].state === 'skipped';
    const pName = (fg.drills.protagonist && fg.drills.protagonist.fields && fg.drills.protagonist.fields.name) || (S.inBranch(repo, 'characters', pid, bid)[0] && S.inBranch(repo, 'characters', pid, bid)[0].name) || 'the protagonist';
    const sym = f('C-036', 'your recurring motif');

    return [
      {
        id: 'protagonist', num: 1, origins: ['C-010', 'C-012', 'C-013'], badge: 'Core Anchor · C-010 / C-012 / C-013',
        title: 'Name & Weight of the Protagonist',
        prompt: 'In “' + p.title + '”' + (p.logline ? ' (' + p.logline + ')' : '') + ', ground “' + f('C-010', 'your protagonist’s role') + '” and “' + f('C-013', 'their past') + '” into a specific person whose daily work puts them inches from the horror.',
        fields: [
          { key: 'name', label: 'Protagonist’s Name', ph: 'e.g. Mara Vance' },
          { key: 'job', label: 'Exact daily job (what do their hands touch?)', ph: 'e.g. Night-shift sanitation scrubber in the sorting wing' },
          { key: 'harm', label: 'Specific past harm or wound making this personal', ph: 'e.g. Falsified a screening audit years ago to protect their family' }
        ],
        compose: (v) => (v.name || 'The protagonist') + ' works as ' + (v.job || '[exact job]') + ', haunted because ' + (v.harm || '[past harm]') + '.',
        examples: [
          { label: 'Sanitation & Complicity', v: { name: 'Mara Vance', job: 'night-shift intake scrubber washing dye off reclassified subjects', harm: 'she quietly falsified a neighbour’s screening years ago to secure her family’s ration tier' } },
          { label: 'Ward Attendant', v: { name: 'Tomas Greer', job: 'ward attendant tending half-converted patients before inspection', harm: 'he covered up a sedative overdose that erased a friend prematurely' } }
        ],
        twists: [
          { tag: 'More Intimate', field: 'job', add: ' — specifically in the quiet recovery wing where voices have not fully faded' },
          { tag: 'More Complicit', field: 'harm', add: ' and still accepts the extra stipend earned from that betrayal' }
        ],
        coach: 'A powerless insider with physical access sees what outsiders cannot—and ties their guilt directly into the institution’s gears.'
      },
      {
        id: 'institution', num: 2, origins: ['C-004', 'C-008', 'C-025', 'C-027'], badge: 'World & Power · C-004 / C-008 / C-027',
        title: 'The Polite Face of Power',
        prompt: 'Power belongs to “' + f('C-008', 'an authority') + '” who believes they are “' + f('C-027', 'doing what is necessary') + '.” Name the place, the authority, and their polite euphemism.',
        fields: [
          { key: 'place', label: 'Official Name of the Institution / Place', ph: 'e.g. The Pasture Stewardship Conservatory' },
          { key: 'authority', label: 'Name & Title of the Respected Authority', ph: 'e.g. Director Helena Sallow, Chief Bio-Ethicist' },
          { key: 'euphemism', label: 'Polite slogan or euphemism masking the horror', ph: 'e.g. “Metabolic Continuity — the surplus sustains the lineage”' }
        ],
        compose: (v) => (v.place || 'The institution') + ', led by ' + (v.authority || 'its authority') + ', disguises its work as “' + (v.euphemism || '[euphemism]') + '”.',
        examples: [
          { label: 'Clinical Stewardship', v: { place: 'The Pasture Stewardship Conservatory', authority: 'Director Helena Sallow, Chief Bio-Ethicist', euphemism: 'Metabolic Continuity — the surplus sustains the lineage' } }
        ],
        twists: [
          { tag: 'More Bureaucratic', field: 'euphemism', add: ' (printed on every break-room napkin and orientation booklet)' }
        ],
        coach: 'Horrific institutions rarely call themselves evil; warm clinical language forces the reader’s imagination to supply the brutality underneath.'
      },
      {
        id: 'beloved', num: 3, origins: ['C-017', 'C-015'], badge: 'Emotional Stake · C-017 / C-015',
        title: 'The Achilles’ Heel (Most Important Bond)',
        prompt: 'You chose “' + f('C-017', 'a vital bond') + '” and vulnerability through “' + f('C-015', 'belonging / shame') + '.” Name them, give them one tender habit, and expose them to the horror.',
        fields: [
          { key: 'name', label: 'Name of the Beloved / Bonded Character', ph: 'e.g. Jonah' },
          { key: 'ritual', label: 'One small tender habit they share', ph: 'e.g. Pressing palms together through the break-room glass at shift change' },
          { key: 'danger', label: 'How the system holds leverage over them', ph: 'e.g. Flagged “Borderline” on the latest genetic audit—30 days from reclassification' }
        ],
        compose: (v) => pName + '’s deepest bond is with ' + (v.name || '[beloved]') + ' (' + (v.ritual || '[shared ritual]') + '), endangered because ' + (v.danger || '[leverage]') + '.',
        examples: [
          { label: 'Borderline Audit', v: { name: 'Jonah', ritual: 'he hums while mending her split work gloves by hand', danger: 'a new genetic audit just flagged him as Yield-Eligible within thirty days' } }
        ],
        twists: [
          { tag: 'More Complicit', field: 'danger', add: ' and the Authority quietly offers to lose the file in exchange for obedience' }
        ],
        coach: 'Horror without tenderness is mere shock. One specific human ritual gives the story a heart the institution can threaten.'
      },
      {
        id: 'moralline', num: 4, origins: ['C-019', 'C-020'], badge: c19Skipped ? 'GAP REPAIR · C-019 Skipped → C-020' : 'Moral Fracture · C-019 / C-020', isRepair: c19Skipped,
        title: 'Define the Moral Line & Breaking Trigger',
        prompt: (c19Skipped ? 'You skipped C-019 (defining the moral line), yet C-020 chose “' + f('C-020', 'crossing it') + '.” Repair that gap right here.' : 'Anchor the sacred line ' + pName + ' swears never to cross—and how “' + f('C-020', 'pressure') + '” shatters it.'),
        fields: [
          { key: 'line', label: 'The sacred moral line they swear never to cross (C-019)', ph: 'e.g. Never treating a converted human like meat or using culling tools' },
          { key: 'trigger', label: 'Exact dilemma where mercy / pressure forces them across it (C-020)', ph: 'e.g. A lucid captive begs via hand-taps to be ended before nerve-severing' }
        ],
        compose: (v) => pName + ' swears never to ' + (v.line || '[moral line]') + '—yet crosses that line when ' + (v.trigger || '[dilemma]') + '.',
        examples: [
          { label: 'The Lucid Captive', v: { line: 'participate in the culling floor or treat a converted human like livestock', trigger: 'a still-conscious friend begs through silent hand-taps to be ended before final nerve-severing' } }
        ],
        twists: [
          { tag: 'More Complicit', field: 'trigger', add: ' while the Authority watches calmly and praises their “compassionate efficiency”' }
        ],
        coach: 'Tragedy peaks when the protagonist’s own compassion forces them to perform the exact atrocity they swore to resist.'
      },
      {
        id: 'contact', num: 5, origins: ['C-024', 'C-029'], badge: 'Inciting Dread · C-024 / C-029',
        title: 'First Direct Contact: What They Witness',
        prompt: 'Replace “' + f('C-029', 'first contact') + '” and “' + f('C-024', 'people behaving wrongly') + '” with one unmistakable visual moment that breaks denial.',
        fields: [
          { key: 'wrong', label: 'Uncanny wrong behavior BEFORE the big moment', ph: 'e.g. Staff complimenting “tenderness” while refusing to meet eyes' },
          { key: 'witness', label: 'The exact scene they witness that shatters numbness', ph: 'e.g. A converted subject spelling their child’s name in condensation on glass' }
        ],
        compose: (v) => 'Wrongness surfaces when ' + (v.wrong || '[behavior]') + ', until ' + pName + ' witnesses ' + (v.witness || '[witnessed moment]') + '.',
        examples: [
          { label: 'Hidden Recognition', v: { wrong: 'senior staff politely compliment the tenderness of cuts while avoiding eye contact with trays', witness: 'a newly graded livestock subject silently spelling their child’s name in condensation on the pen glass' } }
        ],
        twists: [
          { tag: 'More Intimate', field: 'witness', add: ' — and locks eyes directly with ' + pName + ' in unmistakable recognition' }
        ],
        coach: 'Quiet uncanny contradiction disturbs readers ten times harder than early gore.'
      },
      {
        id: 'motif', num: 6, origins: ['C-036', 'C-037', 'C-038', 'C-040'], badge: 'Motif & Climax · C-036 / C-037 / C-038',
        title: 'Motif Evolution (“' + sym + '”) & Climax Ceremony',
        prompt: 'Track how “' + sym + '” mutates into “' + f('C-037', 'the climax') + '” and leaves “' + f('C-040', 'a lingering trace') + '.”',
        fields: [
          { key: 'early', label: 'Early innocent/uncanny appearance of “' + sym + '”', ph: 'e.g. Beloved lacing fingers in the dark vs padded mitts binding thumbs' },
          { key: 'climax', label: 'The Climax Ceremony & how “' + sym + '” pays off', ph: 'e.g. Solstice Harvest Banquet; protagonist’s steady hands perform the act without shaking' },
          { key: 'trace', label: 'Final lingering trace in the transformed survivor', ph: 'e.g. Catching themselves grading strangers’ wrists on the morning train' }
        ],
        compose: (v) => 'Motif “' + sym + '” evolves from ' + (v.early || '[early plant]') + ' to the climax (' + (v.climax || '[climax]') + '), leaving ' + (v.trace || '[trace]') + '.',
        examples: [
          { label: 'Hands & Solstice Feast', v: { early: 'beloved warming cold fingers after shift change, contrasted with padded mitts binding thumbs in the pens', climax: 'the Solstice Harvest Banquet where their own steady hands cross the moral line beneath bright chandeliers', trace: 'walking free in the city while automatically curling their thumb inward and grading strangers’ wrists' } }
        ],
        twists: [
          { tag: 'Higher Bodily Cost', field: 'trace', add: ' plus a fresh intake stamp faintly visible beneath their cuff' }
        ],
        coach: 'Great horror motifs rot across the story—planting them innocently in Act 1 makes the climax devastating without explaining a word.'
      }
    ];
  };

  // ---- Auto-Seed Cast & Asymmetric Bonds directly into repo ----
  F.seedCast = async (repo, pid, bid) => {
    bid = bid || S.activeBranch(repo, pid);
    const fg = F.get(repo, pid, bid);
    const pD = (fg.drills.protagonist && fg.drills.protagonist.fields) || {};
    const iD = (fg.drills.institution && fg.drills.institution.fields) || {};
    const bD = (fg.drills.beloved && fg.drills.beloved.fields) || {};
    const existing = S.inBranch(repo, 'characters', pid, bid);
    const byRole = (kw) => existing.find((c) => String(c.role || '').toLowerCase().includes(kw));

    const prot = byRole('protagonist') || await repo.save('characters', {
      id: AOF.newId('chr'), type: 'character', projectId: pid, branchId: bid,
      name: pD.name || 'Mara Vance', role: 'Protagonist · Insider', occupation: pD.job || 'Lowly facility labourer',
      history: pD.harm || 'Carries quiet guilt over harm they caused before the story began.',
      vulnerabilities: ['Need to belong', 'Shame'], beliefs: ['Nothing matters much any more'],
      contradictions: ['Repulsed, and drawn closer'], moralLimits: [(fg.drills.moralline && fg.drills.moralline.fields && fg.drills.moralline.fields.line) || 'Refuses to treat a converted person as meat'],
      motivations: ['To be healed or made whole', 'Protect their beloved'], secrets: ['What they really believe'], habits: [], notes: 'Auto-seeded from Story construction.', knows: []
    });
    const bel = byRole('beloved') || await repo.save('characters', {
      id: AOF.newId('chr'), type: 'character', projectId: pid, branchId: bid,
      name: bD.name || 'Jonah', role: 'Partner / Beloved (Achilles’ Heel)', occupation: 'Worker / Civilian',
      history: bD.danger || 'Dangerously exposed to the institution’s reclassification system.',
      vulnerabilities: ['Trusts the protagonist'], beliefs: [], contradictions: [], moralLimits: [], motivations: ['Preserve ordinary tenderness'],
      secrets: [], habits: bD.ritual ? [bD.ritual] : [], notes: 'Auto-seeded from C-017.', knows: []
    });
    const auth = byRole('authority') || await repo.save('characters', {
      id: AOF.newId('chr'), type: 'character', projectId: pid, branchId: bid,
      name: iD.authority || 'Director Helena Sallow', role: 'Single Respected Authority', occupation: 'Head of ' + (iD.place || 'the institution'),
      history: 'Architected the polite charter that normalized the horror.',
      vulnerabilities: ['Needs their work to be seen as humane'], beliefs: ['Keeping a necessary balance'],
      contradictions: ['Speaks with genuine warmth while overseeing atrocity'], moralLimits: [], motivations: ['Preserve order and yield'],
      secrets: ['What really happened before'], habits: [], notes: 'Auto-seeded from C-008 & C-027.', knows: []
    });

    const rels = S.inBranch(repo, 'relationships', pid, bid);
    const hasPair = (x, y) => rels.some((r) => (r.a === x && r.b === y) || (r.a === y && r.b === x));
    if (!hasPair(prot.id, bel.id)) await repo.save('relationships', { id: AOF.newId('rel'), type: 'relationship', projectId: pid, branchId: bid, a: prot.id, b: bel.id, kind: 'spouse or partner (Achilles’ heel)', tension: 4, note: prot.name + ' hides what they witness to shield ' + bel.name + ', while ' + bel.name + ' senses growing shame and distance.' });
    if (!hasPair(auth.id, prot.id)) await repo.save('relationships', { id: AOF.newId('rel'), type: 'relationship', projectId: pid, branchId: bid, a: auth.id, b: prot.id, kind: 'superior and subordinate', tension: 5, note: auth.name + ' treats ' + prot.name + ' as promising, malleable material; ' + prot.name + ' feels both repulsed and drawn closer.' });
    if (!hasPair(auth.id, bel.id)) await repo.save('relationships', { id: AOF.newId('rel'), type: 'relationship', projectId: pid, branchId: bid, a: auth.id, b: bel.id, kind: 'silent institutional leverage', tension: 5, note: auth.name + ' holds ' + bel.name + '’s classification file as unspoken collateral.' });

    // Bind generic "the protagonist" facts to the real protagonist entity (subjectRef)
    let bound = 0;
    for (const fct of S.inBranch(repo, 'facts', pid, bid)) {
      if (String(fct.subject || '').toLowerCase() === 'the protagonist' && !fct.subjectRef) {
        await S.editFact(repo, fct.id, { subject: prot.name, subjectRef: { kind: 'character', id: prot.id } }, { confirmLocked: true, allowConflict: true });
        bound++;
      }
    }
    return { characters: [prot, bel, auth], bound };
  };

  // ---- Generate 7 Canon-Linked Starter Scenes into Native Manuscript (AOF.M) ----
  F.generateManuscriptScenes = async (repo, pid, bid) => {
    bid = bid || S.activeBranch(repo, pid);
    const fg = F.get(repo, pid, bid);
    const beats = fg.dreadBeats.some((b) => b.summary && b.summary.trim()) ? fg.dreadBeats : F.tenderBeatsPreset();
    let ch = AOF.M.chapters(repo, pid)[0];
    if (!ch) ch = await AOF.M.addChapter(repo, pid, 'Act I–III · Forged Escalation Spine');
    const facts = S.inBranch(repo, 'facts', pid, bid).filter((f) => f.status !== 'rejected' && !S.isCraftFact(f));
    const findF = (qid) => (facts.find((f) => f.origin === 'questionnaire:' + qid) || {}).id || null;
    const linkPlans = [
      [{ factId: findF('C-004'), action: 'plant' }, { factId: findF('C-009'), action: 'distort' }],
      [{ factId: findF('C-024'), action: 'plant' }, { factId: findF('C-029'), action: 'reveal' }],
      [{ factId: findF('C-005'), action: 'reveal' }, { factId: findF('C-017'), action: 'plant' }],
      [{ factId: findF('C-008'), action: 'plant' }, { factId: findF('C-027'), action: 'distort' }],
      [{ factId: findF('C-013'), action: 'reveal' }, { factId: findF('C-035'), action: 'plant' }],
      [{ factId: findF('C-020'), action: 'reveal' }, { factId: findF('C-037'), action: 'reveal' }],
      [{ factId: findF('C-038'), action: 'reveal' }, { factId: findF('C-040'), action: 'reveal' }]
    ];
    const sceneLinks = Object.assign({}, fg.sceneLinks || {});
    let created = 0;
    for (let i = 0; i < beats.length; i++) {
      const b = beats[i];
      const sc = await AOF.M.addScene(repo, pid, ch.id, 'Beat ' + b.num + ': ' + b.title);
      const notes = 'Emotion: ' + b.emotion + ' (Phys ' + b.physical + '/10, Psych ' + b.psych + '/10, Complicity ' + b.complicity + '/10, Cage ' + b.cage + '/10)\n\nScene Spine: ' + (b.summary || '') + (b.motifBeat ? '\nMotif Echo: ' + b.motifBeat : '') + (b.complicityChoice ? '\nComplicity Choice: ' + b.complicityChoice : '');
      await AOF.M.setField(repo, 'scenes', sc.id, 'notes', notes);
      sceneLinks[sc.id] = linkPlans[i].filter((x) => x.factId);
      created++;
    }
    await F.save(repo, pid, bid, { dreadBeats: beats, sceneLinks });
    return created;
  };

  // ---- Presets ----
  F.tenderAnatomyPreset = () => ({
    surfaceMask: 'A spotless, sunlit civic bio-stewardship institute praised for ending famine. Staff wear cream linen coats, hallways smell faintly of lavender bleach, and orientation plays calm cello music.',
    trueMechanism: 'Citizens carrying specific recessive gene clusters are reclassified as “Stock-Grade,” moved to lower wings, given neuro-compliance regimens dulling speech while keeping yield tender, and processed for upper-tier rations.',
    hardRules: '1. Every conversion requires a signed genetic audit trail. 2. Full neurological dulling takes 60–90 days; rushing ruins yield. 3. Workers cannot leave without an accredited exemption certificate.',
    steelmanLogic: 'Without controlled genetic yield, crop collapse would starve most of the population within five years. By choosing a sedated minority, the Authority genuinely believes it is preserving civilization.',
    uncannyTell: 'Converted Stock unconsciously fold their fingers into human habits (tracing letters in sawdust) when supervisors look away—and senior staff immediately avert their eyes when anyone mentions hands.',
    sensorySmell: 'Warm milk, lavender bleach, and faint copper sweetness in the vents',
    sensorySound: 'Humming fluorescent ballasts, wet boots on tile, muffled tapping behind frosted glass',
    sensoryTexture: 'Cold stainless steel, damp padded cotton mitts, cream embossed compliance forms',
    euphemisms: [
      { polite: 'Metabolic Continuity', reality: 'Feeding reclassified humans to the surviving population' },
      { polite: 'Stock-Grade Transfer', reality: 'Permanent abduction into the conversion pens' },
      { polite: 'Vocal Stress Reduction', reality: 'Surgical/hormonal suppression of human speech' },
      { polite: 'Gentle Harvest', reality: 'Scheduled ceremonial slaughter' }
    ]
  });

  F.tenderBeatsPreset = () => [
    { id: 'b1', num: 1, title: 'Uncanny Normalcy', emotion: 'Numbness', physical: 2, psych: 3, complicity: 2, cage: 5, summary: 'Establish numb night-shift routine, polite euphemisms, and quiet tenderness with the beloved while subtle staff behaviors feel wrong.', motifBeat: 'Innocent: Beloved warms protagonist’s cold fingers after shift change.', complicityChoice: 'Signs daily sanitation log without reading intake names.' },
    { id: 'b2', num: 2, title: 'The First Crack', emotion: 'Unease', physical: 3, psych: 6, complicity: 3, cage: 6, summary: 'Protagonist witnesses a supposedly non-sentient Stock subject silently spelling a human name in condensation on pen glass.', motifBeat: 'Uncanny: Notices padded mitts binding thumb to palm.', complicityChoice: 'Wipes the condensation away before a supervisor sees—saving themselves, hiding proof.' },
    { id: 'b3', num: 3, title: 'The Cage Tightens', emotion: 'Fear', physical: 6, psych: 7, complicity: 5, cage: 9, summary: 'Beloved’s genetic panel returns Borderline. Attempting to leave proves nowhere outside the ration grid exists.', motifBeat: 'Uncanny: Cuticles stay stained pink from pen disinfectant.', complicityChoice: 'Takes extra shifts in the restricted wing to earn an exemption appeal.' },
    { id: 'b4', num: 4, title: 'False Sanctuary', emotion: 'Temptation / Dread', physical: 3, psych: 5, complicity: 7, cage: 7, summary: 'The Respected Authority invites protagonist to tea, warmly steelmanning “necessary balance” and offering belonging for one small favor.', motifBeat: 'Uncanny: Authority’s spotless, gentle hands rest on their shoulder.', complicityChoice: 'Accepts the private meal and feels a horrifying flicker of relief.' },
    { id: 'b5', num: 5, title: 'First Complicity', emotion: 'Shame / Rage', physical: 7, psych: 8, complicity: 8, cage: 9, summary: 'Discovers their past harm helped build the screening quota—and the beloved is moved to the pre-ceremony pen anyway.', motifBeat: 'Horrific buildup: A lucid inmate taps three times on protagonist’s wrist, begging.', complicityChoice: 'Steals a supervisor’s keycard, crossing from passive witness to active sabotage.' },
    { id: 'b6', num: 6, title: 'Climax Ceremony', emotion: 'Terror / Clarity', physical: 9, psych: 10, complicity: 10, cage: 10, summary: 'During the Solstice Harvest Banquet, protagonist crosses their sacred moral line out of mercy while polite guests dine overhead.', motifBeat: 'Horrific payoff: Their own steady hands perform the act without shaking.', complicityChoice: 'Crosses the moral line to end unbearable suffering, shattering innocence forever.' },
    { id: 'b7', num: 7, title: 'Transformed Aftermath', emotion: 'Cold Clarity', physical: 3, psych: 9, complicity: 9, cage: 7, summary: 'Protagonist survives, irrevocably transformed, carrying a permanent trace inside as the polite city wakes up hungry again.', motifBeat: 'Lingering image: Thumb curls inward automatically—or grading strangers’ wrists on the train.', complicityChoice: 'Lives with cold clarity: knowing how easily survival turns any human into a steward.' }
  ];

  // ---- Telemetry, 6-Rule Horror Health Audit, Readiness & Collisions ----
  F.epistemicTelemetry = (fg) => {
    const counts = { hidden: 0, gaslit: 0, suspected: 0, dread: 0, revealed: 0 }, p1Rev = { n: 0 }, p5Rev = { n: 0 };
    (fg.epistemicRows || []).forEach((r) => {
      F.EPISTEMIC_PHASES.forEach((ph) => {
        const s = (r.cells && r.cells[ph.id]) || 'hidden';
        if (counts[s] !== undefined) counts[s]++;
        if (ph.id === 'p1' && s === 'revealed') p1Rev.n++;
        if (ph.id === 'p5' && s === 'revealed') p5Rev.n++;
      });
    });
    const warnings = [];
    if (counts.dread === 0) warnings.push('Zero DREAD (dramatic irony) cells: let the reader know at least one secret before the protagonist does.');
    if (counts.gaslit === 0) warnings.push('Zero GASLIT cells: show the comfortable institutional lie the protagonist believes before the truth hits.');
    if (p1Rev.n > 1) warnings.push('Multiple secrets are already REVEALED in Act I Normalcy—consider delaying reveals.');
    if (p5Rev.n === 0 && (fg.epistemicRows || []).length) warnings.push('No secrets reach REVEALED by the Climax.');
    return { counts, warnings };
  };

  F.audit = (repo, pid, bid) => {
    bid = bid || S.activeBranch(repo, pid);
    const fg = F.get(repo, pid, bid);
    const tags = Q.tagsFor(repo, pid, bid);
    const ans = Q.answers(repo, pid, bid);
    const facts = S.inBranch(repo, 'facts', pid, bid).filter((f) => f.status !== 'rejected');
    const chars = S.inBranch(repo, 'characters', pid, bid);
    const scenes = AOF.M ? AOF.M.ordered(repo, pid) : [];
    const alerts = [];

    if (ans['C-019'] && ans['C-019'].state === 'skipped' && !(fg.drills.moralline && fg.drills.moralline.done)) {
      alerts.push({ rule: 'Skipped Dependency', sev: 'bad', title: 'C-019 skipped while C-020 references “that line”', text: 'Define the protagonist’s moral line in Guided Forge Drill #4 (or answer C-019 in Story construction).', href: '#forge-' + pid, cta: 'Repair in Forge' });
    }
    if (tags.has('perp:balance') && String(fg.anatomy.steelmanLogic || '').trim().length < 25) {
      alerts.push({ rule: 'Paper-Thin Perpetrator', sev: 'bad', title: 'Perpetrators claim “necessary balance” without a Steelman', text: 'Institutional horror chills hardest when the Authority’s argument sounds uncomfortably plausible. Write it in Horror Anatomy.', href: '#anatomy-' + pid, cta: 'Open Horror Anatomy' });
    }
    const b3 = fg.dreadBeats[2];
    if (tags.has('cage:nowhere') && (!b3 || b3.cage < 7 || !String(b3.summary || '').trim())) {
      alerts.push({ rule: 'Weak Cage Alert', sev: 'bad', title: 'Escape block (cage:nowhere) not actively tested in Beat 3', text: 'Prove in Beat 3 of the Dread Curve why the protagonist cannot simply walk away.', href: '#suspense-' + pid, cta: 'Reinforce Beat 3' });
    }
    const choices = fg.dreadBeats.slice(1, 5).filter((b) => String(b.complicityChoice || '').trim().length > 8).length;
    if (tags.has('belief:numb') && tags.has('touch:witness') && choices < 2) {
      alerts.push({ rule: 'Passive Protagonist', sev: 'warn', title: 'Numb + Witness combo needs active choices in Beats 2–5', text: 'Add concrete complicity choices on the Dread Curve so the protagonist drives their own tragedy.', href: '#suspense-' + pid, cta: 'Open Dread Curve' });
    }
    const earlyM = (fg.dreadBeats[0] && fg.dreadBeats[0].motifBeat) || (fg.dreadBeats[1] && fg.dreadBeats[1].motifBeat) || (fg.drills.motif && fg.drills.motif.fields && fg.drills.motif.fields.early);
    const lateM = (fg.dreadBeats[5] && fg.dreadBeats[5].motifBeat) || (fg.drills.motif && fg.drills.motif.fields && fg.drills.motif.fields.climax);
    if (!earlyM || !lateM) {
      alerts.push({ rule: 'Unplanted Payoff', sev: 'warn', title: 'Recurring motif missing Act 1 plant or Climax payoff', text: 'Map how your recurring image mutates from innocent to horrific in Guided Forge Drill #6 or the Dread Curve.', href: '#forge-' + pid, cta: 'Map Motif Arc' });
    }
    const bundled = facts.filter((f) => String(f.value || '').includes(';')).length;
    if (bundled > 0) alerts.push({ rule: 'Bundled Facts', sev: 'warn', title: bundled + ' multi-select fact(s) glued with semicolons', text: 'Split them into atomic facts on the Story Bible tab so each secret can be revealed independently.', href: '#bible-' + pid, cta: 'Split in Story Bible' });
    if (chars.length === 0) alerts.push({ rule: 'Empty Cast', sev: 'warn', title: '0 characters seeded from your questionnaire', text: 'Use 1-click Auto-Seed Cast in Guided Forge or Characters to promote your protagonist, beloved, and authority.', href: '#forge-' + pid, cta: 'Auto-Seed Cast' });
    const proposed = facts.filter((f) => f.status === 'proposed').length;
    if (proposed > 12) alerts.push({ rule: 'Unpromoted Canon', sev: 'warn', title: proposed + ' facts still waiting as Possibilities', text: 'Confirm your load-bearing pillars in Story Bible or Guided Forge so Canon Lock protects them.', href: '#bible-' + pid, cta: 'Triage Story Bible' });
    const epi = F.epistemicTelemetry(fg);
    if (epi.warnings.length) alerts.push({ rule: 'Suspense Asymmetry', sev: 'warn', title: 'Epistemic Matrix warning', text: epi.warnings[0], href: '#suspense-' + pid, cta: 'Tune Matrix' });
    if (!scenes.length) alerts.push({ rule: 'No Manuscript Scenes', sev: 'warn', title: '0 scenes generated in Manuscript yet', text: 'Generate 7 canon-linked scenes directly from your Dread Curve on the Suspense & Dread tab.', href: '#suspense-' + pid, cta: 'Generate Scenes' });
    return alerts;
  };

  F.readiness = (repo, pid, bid) => {
    bid = bid || S.activeBranch(repo, pid);
    const fg = F.get(repo, pid, bid);
    const drills = F.drills(repo, pid, bid);
    const drillPct = Math.round((drills.filter((d) => fg.drills[d.id] && fg.drills[d.id].done).length / drills.length) * 100);
    const a = fg.anatomy;
    const anatPct = Math.round(([a.surfaceMask, a.trueMechanism, a.hardRules, a.steelmanLogic, a.uncannyTell].filter((x) => String(x || '').trim().length > 8).length / 5) * 100);
    const epiPct = Math.max(0, 100 - F.epistemicTelemetry(fg).warnings.length * 25);
    const dreadPct = Math.round((fg.dreadBeats.filter((b) => String(b.summary || '').trim().length > 8).length / 7) * 100);
    const chars = S.inBranch(repo, 'characters', pid, bid).length;
    const scenes = AOF.M ? AOF.M.ordered(repo, pid).length : 0;
    const castScenePct = Math.min(100, (chars >= 2 ? 50 : chars * 25) + Math.min(50, Math.round((scenes / 7) * 50)));
    const overall = Math.round((drillPct + anatPct + epiPct + dreadPct + castScenePct) / 5);
    return {
      overall,
      pillars: [
        { label: 'Interrogation Drills', pct: drillPct },
        { label: 'Horror Anatomy', pct: anatPct },
        { label: 'Suspense Matrix', pct: epiPct },
        { label: '7-Beat Dread Curve', pct: dreadPct },
        { label: 'Cast & Scene Spine', pct: castScenePct }
      ]
    };
  };

  F.collisions = (repo, pid, bid) => {
    const p = repo.get('projects', pid) || { title: 'your story' };
    return [
      { id: 'col-mercy', tags: 'contra:fascination × cross:mercy', title: 'The Mercy Trap', prompt: 'Design the scene in “' + p.title + '” where committing an act of mercy forces the protagonist to realize how terrifyingly easy it is to think like the institution’s technicians.' },
      { id: 'col-cage', tags: 'cage:nowhere × need:belonging', title: 'The Warmth of the Cage', prompt: 'Design a quiet scene where the institution does not threaten violence—it offers praise, warmth, and belonging if the protagonist simply signs one small form.' },
      { id: 'col-steelman', tags: 'perp:balance × silence:bodies', title: 'The Steelmanned Atrocity', prompt: 'Write the single most unsettlingly reasonable argument the Authority makes—one the protagonist struggles to refute out loud.' },
      { id: 'col-crack', tags: 'belief:numb × arc:awakening', title: 'The Shattered Numbness', prompt: 'What exact small sensory detail in the witnessed moment breaks the protagonist’s armor and forces them to care at the worst possible time?' }
    ];
  };

  // ---- Exports: Obsidian Vault Markdown & Scene-Scoped Spoiler-Safe AI Prompt ----
  F.obsidianMarkdown = (repo, pid, bid) => {
    bid = bid || S.activeBranch(repo, pid);
    const p = repo.get('projects', pid), fg = F.get(repo, pid, bid), a = fg.anatomy;
    const chars = S.inBranch(repo, 'characters', pid, bid), rels = S.inBranch(repo, 'relationships', pid, bid);
    const facts = S.inBranch(repo, 'facts', pid, bid).filter((f) => f.status !== 'rejected');
    const scenes = AOF.M ? AOF.M.ordered(repo, pid) : [];
    const lines = [
      '---',
      'title: "' + p.title + '"',
      'version: "' + S.branchName(repo, pid, bid) + '"',
      'schemaVersion: ' + AOF.SCHEMA_VERSION,
      'tags: [' + (p.genreTags || []).map((g) => '"' + g.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '"').join(', ') + ']',
      '---', '', '# ' + p.title + ' — Story Dossier', '', '> ' + (p.logline || ''), '',
      '## I. Horror Source Anatomy',
      '- **Benign Surface Mask:** ' + (a.surfaceMask || '—'),
      '- **True Mechanism:** ' + (a.trueMechanism || '—'),
      '- **Hard Rules & Limits:** ' + (a.hardRules || '—'),
      '- **True Believers’ Steelman:** ' + (a.steelmanLogic || '—'),
      '- **Uncanny Tell:** ' + (a.uncannyTell || '—'),
      '- **Sensory Signature:** Smell: ' + (a.sensorySmell || '—') + ' | Sound: ' + (a.sensorySound || '—') + ' | Texture: ' + (a.sensoryTexture || '—'),
      '', '### Euphemism Glossary',
      ...(a.euphemisms || []).map((e) => '- **“' + e.polite + '”** → ' + e.reality),
      '', '## II. Cast & Asymmetric Bonds',
      ...(chars.length ? chars.map((c) => '### [[' + c.name + ']] — ' + (c.role || '') + '\n- **Occupation:** ' + (c.occupation || '—') + '\n- **History:** ' + (c.history || '—') + '\n- **Vulnerabilities:** ' + (c.vulnerabilities || []).join(', ')) : ['- *(No characters yet)*']),
      '', ...(rels.map((r) => { const ca = repo.get('characters', r.a), cb = repo.get('characters', r.b); return '- [[' + (ca ? ca.name : '?') + ']] ↔ [[' + (cb ? cb.name : '?') + ']] (' + (r.kind || 'bond') + ', tension ' + (r.tension || 0) + '/5): ' + (r.note || ''); })),
      '', '## III. Epistemic Reveal Matrix',
      '| Secret | Normalcy | First Crack | Trap Closes | Sanctuary | Climax | Institutional Lie |',
      '|---|---|---|---|---|---|---|',
      ...(fg.epistemicRows || []).map((r) => '| ' + String(r.label || '').replace(/\|/g, '/') + ' | ' + F.EPISTEMIC_PHASES.map((ph) => String((r.cells && r.cells[ph.id]) || 'hidden').toUpperCase()).join(' | ') + ' | ' + String(r.believedLie || '—').replace(/\|/g, '/') + ' |'),
      '', '## IV. 7-Beat Dread & Escalation Blueprint',
      ...(fg.dreadBeats || []).map((b) => '### Beat ' + b.num + ': ' + b.title + ' (' + b.emotion + ')\n- Scores: Physical ' + b.physical + '/10 · Psych ' + b.psych + '/10 · Complicity ' + b.complicity + '/10 · Cage ' + b.cage + '/10\n- Summary: ' + (b.summary || '—') + '\n- Motif: ' + (b.motifBeat || '—') + '\n- Complicity Choice: ' + (b.complicityChoice || '—')),
      '', '## V. Diegetic Canon & Craft Briefs',
      ...facts.map((f) => '- [' + (S.isCraftFact(f) ? 'CRAFT' : f.status.toUpperCase()) + '] ' + f.statement),
      '', '## VI. Manuscript Scenes (' + scenes.length + ')',
      ...scenes.map((s, i) => '### Scene ' + (i + 1) + ': [[' + s.title + ']] (' + (s.wordCount || 0) + ' words)\n' + (s.notes || ''))
    ];
    return lines.join('\n');
  };

  F.spoilerSafePrompt = (repo, pid, bid, sceneIdx) => {
    bid = bid || S.activeBranch(repo, pid);
    const p = repo.get('projects', pid), fg = F.get(repo, pid, bid);
    const scenes = AOF.M ? AOF.M.ordered(repo, pid) : [];
    const upTo = sceneIdx >= 0 ? scenes.slice(0, sceneIdx + 1) : scenes;
    const future = sceneIdx >= 0 ? scenes.slice(sceneIdx + 1) : [];
    const links = fg.sceneLinks || {};
    const known = new Set(), holdBack = new Set();
    upTo.forEach((s) => (links[s.id] || []).forEach((l) => known.add(l.factId)));
    future.forEach((s) => (links[s.id] || []).filter((l) => l.action === 'reveal').forEach((l) => { if (!known.has(l.factId)) holdBack.add(l.factId); }));

    const allFacts = S.inBranch(repo, 'facts', pid, bid).filter((f) => f.status !== 'rejected');
    const activeCanon = allFacts.filter((f) => !S.isCraftFact(f) && (known.has(f.id) || f.status === 'canon') && !holdBack.has(f.id)).slice(0, 18);
    const futureSecrets = allFacts.filter((f) => holdBack.has(f.id));
    const craft = allFacts.filter((f) => S.isCraftFact(f));
    const target = sceneIdx >= 0 ? scenes[sceneIdx] : null;

    return [
      'I am drafting an original horror story: “' + p.title + '”.',
      'PREMISE: ' + (p.logline || '(not set)'),
      'GENRES: ' + (p.genreTags || []).join(', '),
      '', 'CRAFT & TONE GUARDRAILS:',
      ...craft.map((f) => '- ' + f.statement),
      ...(fg.anatomy.euphemisms && fg.anatomy.euphemisms.length ? ['', 'INSTITUTIONAL EUPHEMISMS TO USE IN DIALOGUE:'].concat(fg.anatomy.euphemisms.map((e) => '- “' + e.polite + '” (= ' + e.reality + ')')) : []),
      '', 'ACTIVE CANON UP TO THIS POINT:',
      ...(activeCanon.length ? activeCanon.map((f) => '- ' + f.statement) : ['- (Use premise and tone guardrails above)']),
      '', 'STRICT SPOILER GUARDRAILS (DO NOT REVEAL YET):',
      ...(futureSecrets.length ? futureSecrets.map((f) => '- HOLD BACK: ' + f.statement) : ['- Keep late revelations understated; prioritize uncanny restraint.']),
      target ? ('\nTARGET SCENE (#' + (sceneIdx + 1) + ': “' + target.title + '”):\n' + (target.notes || '(No beat notes yet)')) : '\nTASK: Help me outline or draft the next scene using concrete sensory detail and zero horror clichés.'
    ].join('\n');
  };
})(typeof window !== 'undefined' ? window : globalThis);
