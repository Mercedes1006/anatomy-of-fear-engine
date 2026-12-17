/* Anatomy of Fear Engine v2.0 — Native Midnight Reliquary Views for Guided Forge,
   Horror Anatomy, Epistemic Suspense & Dread Curve, SVG Relationship Web, and Dossier Export Suite. */
(function (root) {
  'use strict';
  const AOF = root.AOF, UI = AOF.UI, h = UI.h, S = AOF.Story, F = AOF.Forge, V = AOF.VIEWS;
  const app = () => AOF.app;
  const repo = () => app().repo;
  const drillFocus = {}, beatFocus = {};

  function svgEl(markup) {
    const wrap = h('div', { class: 'aof-svg-wrap' });
    wrap.innerHTML = markup;
    return wrap;
  }

  // ---- Shared SVG Generators (Midnight Reliquary CSS variables, 12px+ labels) ----
  V.miniDreadSparkline = (beats) => {
    const W = 300, H = 68, pad = 8;
    const xFor = (i) => pad + (i / Math.max(1, beats.length - 1)) * (W - pad * 2);
    const yFor = (v) => H - pad - (Number(v || 0) / 10) * (H - pad * 2);
    const pl = (k, col) => '<polyline fill="none" stroke="' + col + '" stroke-width="2" stroke-linejoin="round" points="' + beats.map((b, i) => xFor(i).toFixed(1) + ',' + yFor(b[k]).toFixed(1)).join(' ') + '"/>';
    return svgEl('<svg viewBox="0 0 ' + W + ' ' + H + '" class="sparkline-svg" role="img" aria-label="Dread Curve Sparkline">' +
      '<line x1="' + pad + '" y1="' + (H - pad) + '" x2="' + (W - pad) + '" y2="' + (H - pad) + '" stroke="var(--rule)" stroke-width="1"/>' +
      pl('physical', 'var(--bad)') + pl('psych', 'var(--ox)') + pl('complicity', 'var(--warn)') + pl('cage', 'var(--ok)') + '</svg>');
  };

  V.relationshipWebSvg = (chars, rels) => {
    if (!chars.length) return null;
    const W = 680, H = 280, cx = W / 2, cy = H / 2, rx = 210, ry = 90, pos = {};
    chars.forEach((c, i) => { const a = (-Math.PI / 2) + (i / chars.length) * Math.PI * 2; pos[c.id] = { x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry }; });
    const edges = rels.map((r) => {
      const a = pos[r.a], b = pos[r.b]; if (!a || !b) return '';
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, high = (r.tension || 0) >= 4;
      return '<line x1="' + a.x.toFixed(1) + '" y1="' + a.y.toFixed(1) + '" x2="' + b.x.toFixed(1) + '" y2="' + b.y.toFixed(1) + '" stroke="' + (high ? 'var(--bad)' : 'var(--ox)') + '" stroke-width="' + (high ? '2.4' : '1.6') + '" stroke-dasharray="' + (high ? '' : '5 4') + '"/>' +
        '<rect x="' + (mx - 68).toFixed(1) + '" y="' + (my - 11).toFixed(1) + '" width="136" height="22" rx="3" fill="var(--panel)" stroke="var(--rule)"/>' +
        '<text x="' + mx.toFixed(1) + '" y="' + (my + 4).toFixed(1) + '" text-anchor="middle" fill="var(--ink)" font-size="12">' + AOF.esc(String(r.kind || 'bond').slice(0, 20)) + '</text>';
    }).join('');
    const nodes = chars.map((c) => {
      const p = pos[c.id];
      return '<rect x="' + (p.x - 86).toFixed(1) + '" y="' + (p.y - 25).toFixed(1) + '" width="172" height="50" rx="5" fill="var(--panel)" stroke="var(--ox)" stroke-width="1.8"/>' +
        '<text x="' + p.x.toFixed(1) + '" y="' + (p.y - 4).toFixed(1) + '" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="600">' + AOF.esc(String(c.name).slice(0, 22)) + '</text>' +
        '<text x="' + p.x.toFixed(1) + '" y="' + (p.y + 14).toFixed(1) + '" text-anchor="middle" fill="var(--muted)" font-size="12">' + AOF.esc(String(c.role || 'character').slice(0, 24)) + '</text>';
    }).join('');
    return svgEl('<svg viewBox="0 0 ' + W + ' ' + H + '" class="web-svg" role="img" aria-label="Character Relationship Fracture Web">' + edges + nodes + '</svg>');
  };

  // ---------- 1. GUIDED FORGE (Pass 2 Interrogation + Auto-Seed Cast + Triage) ----------
  V.forge = function (main, pid) {
    const ctx = UI.openProject(main, pid, 'forge'); if (!ctx) return;
    const r = repo(), fg = F.get(r, pid, ctx.bid);
    const drills = F.drills(r, pid, ctx.bid);
    const curId = drillFocus[pid] || (drills.find((d) => !(fg.drills[d.id] && fg.drills[d.id].done)) || drills[0]).id;
    const drill = drills.find((d) => d.id === curId) || drills[0];
    const saved = (fg.drills[drill.id] && fg.drills[drill.id].fields) ? AOF.clone(fg.drills[drill.id].fields) : {};
    const doneCount = drills.filter((d) => fg.drills[d.id] && fg.drills[d.id].done).length;
    const chars = S.inBranch(r, 'characters', pid, ctx.bid);
    const proposed = S.inBranch(r, 'facts', pid, ctx.bid).filter((f) => f.status === 'proposed').length;

    const preview = h('blockquote', { class: 'q canon' }, drill.compose(saved));
    const inputs = {};
    const fieldEls = drill.fields.map((fl) => {
      const ta = h('textarea', { rows: 2, placeholder: fl.ph }, saved[fl.key] || '');
      ta.addEventListener('input', () => { saved[fl.key] = ta.value; preview.textContent = drill.compose(saved); });
      inputs[fl.key] = ta;
      return h('div', { class: 'field' }, h('label', null, fl.label), ta);
    });

    async function saveDrill() {
      if (!Object.values(saved).some((v) => String(v || '').trim())) { UI.toast('Write at least one detail (or load an example) before locking.'); return; }
      const composed = drill.compose(saved);
      const nextDrills = Object.assign({}, fg.drills);
      nextDrills[drill.id] = { fields: saved, done: true, updatedAt: AOF.now() };
      await F.save(r, pid, ctx.bid, { drills: nextDrills });

      // Promote linked questionnaire fact(s) to confirmed canon with specific wording
      let updated = false;
      for (let i = 0; i < drill.origins.length; i++) {
        const fct = F.factByOrigin(r, pid, ctx.bid, drill.origins[i]);
        if (fct) {
          const patch = i === 0 ? { statement: composed, value: composed, status: 'canon', statementOverride: true } : { status: 'canon' };
          await S.editFact(r, fct.id, patch, { confirmLocked: true, allowConflict: true, by: 'forge:' + drill.id });
          updated = true;
        }
      }
      if (drill.id === 'moralline' && !F.factByOrigin(r, pid, ctx.bid, 'C-019')) {
        await S.newFact(r, pid, { branchId: ctx.bid, kind: 'character', subject: 'the protagonist', attribute: 'moral line', value: saved.line || composed, statement: composed, status: 'canon' }, { origin: 'author', allowConflict: true });
      } else if (!updated) {
        await S.newFact(r, pid, { branchId: ctx.bid, kind: 'event', subject: ctx.p.title, attribute: drill.title, value: composed, statement: composed, status: 'canon' }, { origin: 'author', allowConflict: true });
      }
      const idx = drills.findIndex((d) => d.id === drill.id);
      if (idx < drills.length - 1) drillFocus[pid] = drills[idx + 1].id;
      UI.toast('Drill #' + drill.num + ' locked into Confirmed Canon!');
      app().rerender();
    }

    UI.put(main,
      h('p', { class: 'lede' }, 'Pass 2 Interrogation turns your broad questionnaire instincts into sharp, premise-grounded canon—then seeds your cast and bonds automatically.'),
      h('div', { class: 'row', style: 'margin-bottom:16px' },
        h('button', { type: 'button', class: 'primary', onclick: async () => {
          const res = await F.seedCast(r, pid, ctx.bid);
          UI.toast('Seeded ' + res.characters.length + ' characters, 3 asymmetric bonds, and bound ' + res.bound + ' facts!');
          app().rerender();
        } }, chars.length ? 'Sync & Bind Cast (' + chars.length + ')' : 'Auto-Seed Cast & Bonds (1-Click)'),
        proposed ? h('button', { type: 'button', onclick: async () => {
          const ps = S.inBranch(r, 'facts', pid, ctx.bid).filter((f) => f.status === 'proposed');
          for (const f of ps) { try { await S.editFact(r, f.id, { status: 'canon' }, { allowConflict: true }); } catch (e) { /* skip */ } }
          UI.toast('Confirmed ' + ps.length + ' possibilities as canon.');
          app().rerender();
        } }, 'Confirm All ' + proposed + ' Possibilities') : null,
        h('a', { class: 'btn', href: '#anatomy-' + pid }, 'Next: Horror Anatomy →')),
      h('div', { class: 'chips', style: 'margin-bottom:16px' }, drills.map((d) => {
        const done = fg.drills[d.id] && fg.drills[d.id].done;
        return h('button', { type: 'button', class: 'chip' + (d.id === drill.id ? ' on' : ''), onclick: () => { drillFocus[pid] = d.id; app().rerender(); } },
          (done ? '✓ ' : d.num + '. ') + d.title.split(':')[0]);
      })),
      h('section', { class: 'qcard' },
        h('p', { class: 'hint' }, h('span', { class: 'badge' + (drill.isRepair ? ' b-unresolved' : ' b-canon') }, drill.badge), ' · ', doneCount + ' of ' + drills.length + ' drills locked'),
        h('h2', null, drill.title),
        h('p', null, drill.prompt),
        fieldEls,
        h('p', { class: 'hint' }, 'Live forged canon statement:'),
        preview,
        h('div', { class: 'row wrap', style: 'margin-bottom:12px' },
          drill.examples.map((ex) => h('button', { type: 'button', onclick: () => { Object.keys(ex.v).forEach((k) => { saved[k] = ex.v[k]; if (inputs[k]) inputs[k].value = ex.v[k]; }); preview.textContent = drill.compose(saved); UI.toast('Loaded example “' + ex.label + '” — adapt it to your story.'); } }, 'Example: ' + ex.label)),
          drill.twists.map((tw) => h('button', { type: 'button', onclick: () => { saved[tw.field] = (saved[tw.field] || '').trim() + tw.add; if (inputs[tw.field]) inputs[tw.field].value = saved[tw.field]; preview.textContent = drill.compose(saved); UI.toast('Escalated: ' + tw.tag); } }, 'Escalate: ' + tw.tag))),
        h('details', null, h('summary', null, 'Horror Craft Coach'), h('p', null, drill.coach)),
        h('div', { class: 'row' },
          h('button', { type: 'button', class: 'primary', onclick: saveDrill }, 'Save & Lock as Canon →'),
          h('button', { type: 'button', onclick: () => UI.copyBox('Copy AI Coach Prompt', 'Paste into your free AI chat (or run live if BYOK/Ollama is enabled in Preferences).', 'Help me sharpen this horror story pillar for “' + ctx.p.title + '” (' + (ctx.p.logline || '') + ').\n\nDRILL: ' + drill.title + '\n' + drill.prompt + '\n\nDRAFT:\n' + drill.compose(saved) + '\n\nGive 3 sharp, uncanny, non-cliché options + 1 ruthless follow-up question.') }, 'Copy / Ask AI Coach')))
    );
  };

  // ---------- 2. HORROR ANATOMY SHEET (Phase 3) ----------
  V.anatomy = function (main, pid) {
    const ctx = UI.openProject(main, pid, 'anatomy'); if (!ctx) return;
    const r = repo(), fg = F.get(r, pid, ctx.bid), a = AOF.clone(fg.anatomy);
    const status = h('span', { class: 'hint', 'aria-live': 'polite' });
    const persist = AOF.debounce(async () => {
      status.textContent = 'Saving…';
      await F.save(r, pid, ctx.bid, { anatomy: a });
      status.textContent = 'Saved';
    }, 500);
    app().onLeave(() => persist.flush());

    const fields = [
      ['surfaceMask', '1. Benign Surface Mask', 'How does the horror or institution look respectable, humane, or ordinary to outsiders?'],
      ['trueMechanism', '2. True Mechanism (Behind Closed Doors)', 'How does the horror actually operate biologically, socially, or procedurally?'],
      ['hardRules', '3. Hard Rules & Limits (What It CANNOT Do)', 'Constraints build suspense: what procedures, biology, or limits bind the horror?'],
      ['steelmanLogic', '4. The True Believers’ Steelman (C-027)', 'Write the single most disturbingly reasonable argument the perpetrators genuinely believe.'],
      ['uncannyTell', '5. The Uncanny Tell', 'What subtle physical or behavioral slip betrays the lie before the reveal?']
    ];

    const euphWrap = h('div');
    function drawEuph() {
      euphWrap.replaceChildren();
      (a.euphemisms || []).forEach((e, idx) => {
        const inpP = h('input', { type: 'text', value: e.polite || '', placeholder: 'Polite institutional term', style: 'flex:1;min-width:180px' });
        const inpR = h('input', { type: 'text', value: e.reality || '', placeholder: 'Plain-English horror underneath', style: 'flex:2;min-width:220px' });
        inpP.addEventListener('input', () => { a.euphemisms[idx].polite = inpP.value; persist(); });
        inpR.addEventListener('input', () => { a.euphemisms[idx].reality = inpR.value; persist(); });
        euphWrap.append(h('div', { class: 'row', style: 'margin-bottom:8px' }, inpP, inpR, h('button', { type: 'button', class: 'danger', onclick: () => { a.euphemisms.splice(idx, 1); persist(); drawEuph(); } }, 'Remove')));
      });
    }
    drawEuph();

    UI.put(main,
      h('p', { class: 'lede' }, 'Dissect the engine behind your horror: its polite disguise, its unbreakable rules, its perpetrators’ steelmanned belief, and the euphemisms people speak aloud.'),
      h('div', { class: 'row', style: 'margin-bottom:16px' },
        h('button', { type: 'button', class: 'primary', onclick: async () => { await F.save(r, pid, ctx.bid, { anatomy: F.tenderAnatomyPreset() }); UI.toast('Loaded starter Horror Anatomy preset — customize every line!'); app().rerender(); } }, 'Load Starter Anatomy Preset'),
        h('button', { type: 'button', onclick: () => UI.copyBox('Audit Horror Anatomy (AI Coach)', 'Paste into ChatGPT, Claude or Gemini (or run live with BYOK/Ollama).', 'Audit the Horror Anatomy of “' + ctx.p.title + '” (' + (ctx.p.logline || '') + ').\nMask: ' + a.surfaceMask + '\nMechanism: ' + a.trueMechanism + '\nRules: ' + a.hardRules + '\nSteelman: ' + a.steelmanLogic + '\nTell: ' + a.uncannyTell + '\n\nPoint out any logical loopholes and suggest 2 uncanny euphemisms.') }, 'Copy / Ask AI Coach'),
        h('a', { class: 'btn', href: '#suspense-' + pid }, 'Next: Suspense & Dread →'), status),
      fields.map(([k, lbl, hint]) => {
        const ta = h('textarea', { rows: 3 }, a[k] || '');
        ta.addEventListener('input', () => { a[k] = ta.value; status.textContent = 'Editing…'; persist(); });
        return h('div', { class: 'field' }, h('label', null, lbl, ' ', h('span', { class: 'hint' }, hint)), ta);
      }),
      h('fieldset', null, h('legend', null, '6. Sensory Signature'),
        [['sensorySmell', 'Recurring smell'], ['sensorySound', 'Recurring sound'], ['sensoryTexture', 'Recurring texture / light']].map(([k, l]) => {
          const inp = h('input', { type: 'text', value: a[k] || '' });
          inp.addEventListener('input', () => { a[k] = inp.value; persist(); });
          return h('div', { class: 'field' }, h('label', null, l), inp);
        })),
      h('fieldset', null, h('legend', null, 'Institutional Euphemism Glossary'),
        h('p', { class: 'hint' }, 'Polite language is how institutions put conscience to sleep.'),
        euphWrap,
        h('button', { type: 'button', onclick: () => { a.euphemisms.push({ polite: '', reality: '' }); persist(); drawEuph(); } }, '+ Add euphemism term'))
    );
  };

  // ---------- 3. EPISTEMIC SUSPENSE MATRIX + 7-BEAT DREAD CURVE (Phase 3 + 5) ----------
  V.suspense = function (main, pid) {
    const ctx = UI.openProject(main, pid, 'suspense'); if (!ctx) return;
    const r = repo(), fg = F.get(r, pid, ctx.bid);
    const tel = F.epistemicTelemetry(fg);
    const beats = fg.dreadBeats;
    const activeBeatId = beatFocus[pid] || beats[0].id;
    const beat = beats.find((b) => b.id === activeBeatId) || beats[0];

    // Full Interactive SVG Dread Curve
    const W = 720, H = 250, padL = 42, padR = 24, padT = 20, padB = 40, plotW = W - padL - padR, plotH = H - padT - padB;
    const xFor = (i) => padL + (i / (beats.length - 1)) * plotW, yFor = (v) => padT + plotH - (Number(v || 0) / 10) * plotH;
    const series = [['physical', 'Physical Threat', 'var(--bad)'], ['psych', 'Psych Erosion', 'var(--ox)'], ['complicity', 'Moral Complicity', 'var(--warn)'], ['cage', 'Cage / No Escape', 'var(--ok)']];
    const grid = [0, 2, 4, 6, 8, 10].map((v) => '<line x1="' + padL + '" y1="' + yFor(v) + '" x2="' + (W - padR) + '" y2="' + yFor(v) + '" stroke="var(--rule)" stroke-dasharray="' + (v === 0 ? '' : '3 4') + '"/><text x="' + (padL - 8) + '" y="' + (yFor(v) + 4) + '" text-anchor="end" fill="var(--muted)" font-size="12">' + v + '</text>').join('');
    const paths = series.map(([k, , col]) => '<polyline fill="none" stroke="' + col + '" stroke-width="2.5" stroke-linejoin="round" points="' + beats.map((b, i) => xFor(i).toFixed(1) + ',' + yFor(b[k]).toFixed(1)).join(' ') + '"/>' +
      beats.map((b, i) => '<circle cx="' + xFor(i).toFixed(1) + '" cy="' + yFor(b[k]).toFixed(1) + '" r="' + (b.id === beat.id ? 5.5 : 4) + '" fill="' + col + '" stroke="var(--panel)" stroke-width="1.5"/>').join('')).join('');
    const xLbl = beats.map((b, i) => '<text x="' + xFor(i) + '" y="' + (H - 16) + '" text-anchor="middle" fill="' + (b.id === beat.id ? 'var(--ink)' : 'var(--muted)') + '" font-size="12" font-weight="' + (b.id === beat.id ? '700' : '400') + '">B' + b.num + ' ' + AOF.esc(b.title.split(' ')[0]) + '</text>').join('');
    const dreadSvg = svgEl('<svg viewBox="0 0 ' + W + ' ' + H + '" class="dread-svg" role="img" aria-label="7-Beat Dread and Escalation Curve">' + grid + paths + xLbl + '</svg>');

    const persist = AOF.debounce(async () => { await F.save(r, pid, ctx.bid, { epistemicRows: fg.epistemicRows, dreadBeats: fg.dreadBeats }); }, 400);
    app().onLeave(() => persist.flush());

    // Epistemic Matrix Table
    const epiTable = h('table', { class: 'ledger epi-table' },
      h('thead', null, h('tr', null, h('th', null, 'Diegetic Secret / Truth'), F.EPISTEMIC_PHASES.map((ph) => h('th', null, ph.short)), h('th', null, ''))),
      h('tbody', null, (fg.epistemicRows || []).map((row, rIdx) => {
        const hasGas = Object.values(row.cells || {}).includes('gaslit');
        const lblInp = h('input', { type: 'text', value: row.label || '' });
        lblInp.addEventListener('input', () => { row.label = lblInp.value; persist(); });
        const lieInp = hasGas ? h('input', { type: 'text', value: row.believedLie || '', placeholder: 'Institutional lie the protagonist believes…', style: 'margin-top:6px' }) : null;
        if (lieInp) lieInp.addEventListener('input', () => { row.believedLie = lieInp.value; persist(); });
        return h('tr', null,
          h('td', null, lblInp, lieInp),
          F.EPISTEMIC_PHASES.map((ph) => {
            const stId = (row.cells && row.cells[ph.id]) || 'hidden';
            const meta = F.EPISTEMIC_STATES.find((s) => s.id === stId) || F.EPISTEMIC_STATES[0];
            return h('td', null, h('button', { type: 'button', class: 'epi-btn ' + meta.cls, title: meta.effect, onclick: async () => {
              const ord = F.EPISTEMIC_STATES.map((x) => x.id);
              row.cells[ph.id] = ord[(ord.indexOf(stId) + 1) % ord.length];
              await F.save(r, pid, ctx.bid, { epistemicRows: fg.epistemicRows });
              app().rerender();
            } }, meta.label));
          }),
          h('td', null, h('button', { type: 'button', class: 'danger', onclick: async () => { fg.epistemicRows.splice(rIdx, 1); await F.save(r, pid, ctx.bid, { epistemicRows: fg.epistemicRows }); app().rerender(); } }, '×')));
      })));

    // Beat Editor Card
    const sliders = series.map(([k, lbl]) => {
      const valEl = h('span', { class: 'badge' }, beat[k] + '/10');
      const sl = h('input', { type: 'range', min: 0, max: 10, value: beat[k], style: 'width:100%' });
      sl.addEventListener('input', async () => { beat[k] = Number(sl.value); valEl.textContent = beat[k] + '/10'; await F.save(r, pid, ctx.bid, { dreadBeats: fg.dreadBeats }); app().rerender(); });
      return h('div', { class: 'card' }, h('div', { class: 'row', style: 'justify-content:space-between' }, h('strong', null, lbl), valEl), sl);
    });
    const sumTa = h('textarea', { rows: 3, placeholder: 'What happens in this beat to escalate dread?' }, beat.summary || '');
    const motTa = h('textarea', { rows: 2, placeholder: 'How does your recurring motif appear or mutate here?' }, beat.motifBeat || '');
    const cmpTa = h('textarea', { rows: 2, placeholder: 'What active choice or compromise pulls the protagonist deeper?' }, beat.complicityChoice || '');
    sumTa.addEventListener('input', () => { beat.summary = sumTa.value; persist(); });
    motTa.addEventListener('input', () => { beat.motifBeat = motTa.value; persist(); });
    cmpTa.addEventListener('input', () => { beat.complicityChoice = cmpTa.value; persist(); });

    const scenes = AOF.M ? AOF.M.ordered(r, pid) : [];

    UI.put(main,
      h('h2', null, 'I. Epistemic Suspense & Gaslight Matrix'),
      h('p', { class: 'hint' }, 'Click any cell to cycle HIDDEN → GASLIT (unlocks Institutional Lie) → SUSPECTED → DREAD (dramatic irony) → REVEALED. Counts: ' + F.EPISTEMIC_STATES.map((s) => s.label + ' ' + tel.counts[s.id]).join(' · ')),
      tel.warnings.length ? h('div', { class: 'banner' }, h('strong', null, 'Suspense Coach: '), tel.warnings.join(' ')) : h('div', { class: 'banner ok' }, 'Balanced knowledge asymmetry across your story phases.'),
      h('div', { class: 'row', style: 'margin-bottom:12px' },
        h('button', { type: 'button', onclick: async () => { fg.epistemicRows.push({ id: AOF.newId('epi'), label: 'New hidden institutional truth…', believedLie: '', cells: { p1: 'hidden', p2: 'suspected', p3: 'dread', p4: 'gaslit', p5: 'revealed' } }); await F.save(r, pid, ctx.bid, { epistemicRows: fg.epistemicRows }); app().rerender(); } }, '+ Add Secret Row')),
      h('div', { class: 'table-scroll' }, epiTable),

      h('h2', { style: 'margin-top:32px' }, 'II. 7-Beat Dread & Escalation Curve'),
      h('div', { class: 'row', style: 'margin-bottom:12px' },
        h('button', { type: 'button', onclick: async () => { await F.save(r, pid, ctx.bid, { dreadBeats: F.tenderBeatsPreset() }); UI.toast('Loaded 7-Beat Escalation Blueprint!'); app().rerender(); } }, 'Load 7-Beat Blueprint Preset'),
        h('button', { type: 'button', class: 'primary', onclick: async () => {
          const n = await F.generateManuscriptScenes(r, pid, ctx.bid);
          UI.toast('Generated ' + n + ' canon-linked scenes in your Manuscript tab!');
          app().rerender();
        } }, scenes.length ? 'Add 7 Escalation Scenes to Manuscript (' + scenes.length + ' exist)' : 'Generate 7 Canon-Linked Scenes in Manuscript')),
      dreadSvg,
      h('div', { class: 'row wrap', style: 'margin:8px 0 14px' }, series.map(([, l, col]) => h('span', { class: 'hint' }, h('span', { style: 'display:inline-block;width:12px;height:6px;margin-right:5px;background:' + col }), l))),
      h('div', { class: 'chips', style: 'margin-bottom:14px' }, beats.map((b) => h('button', { type: 'button', class: 'chip' + (b.id === beat.id ? ' on' : ''), onclick: () => { beatFocus[pid] = b.id; app().rerender(); } }, 'B' + b.num + ': ' + b.title))),
      h('section', { class: 'qcard' },
        h('h3', null, 'Beat ' + beat.num + ': ' + beat.title + ' (' + beat.emotion + ')'),
        h('div', { class: 'cards', style: 'margin-bottom:14px' }, sliders),
        h('div', { class: 'field' }, h('label', null, 'Scene Spine'), sumTa),
        h('div', { class: 'field' }, h('label', null, 'Motif Mutation'), motTa),
        h('div', { class: 'field' }, h('label', null, 'Protagonist’s Complicity / Active Choice'), cmpTa))
    );
  };

  // ---------- 4. DOSSIER & MULTI-FORMAT EXPORT SUITE (Phase 5 + 6) ----------
  V.dossier = function (main, pid) {
    const ctx = UI.openProject(main, pid, 'dossier'); if (!ctx) return;
    const r = repo(), p = ctx.p, fg = F.get(r, pid, ctx.bid), a = fg.anatomy;
    const scenes = AOF.M ? AOF.M.ordered(r, pid) : [];
    const scPick = h('select', { style: 'width:auto;min-width:220px' },
      h('option', { value: '-1' }, 'Full Story Canon'),
      scenes.map((s, i) => h('option', { value: String(i) }, 'Up to Scene ' + (i + 1) + ': ' + s.title)));
    const slug = p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'story';

    UI.put(main,
      h('p', { class: 'lede' }, 'Export your forged horror bible as an Obsidian Vault (.md with [[wikilinks]]), a print-ready Pitch PDF, a scene-scoped Spoiler-Safe AI Co-Writing Pack, or a SHA-256 verified v2 JSON backup.'),
      h('div', { class: 'row wrap', style: 'margin-bottom:16px' },
        h('button', { type: 'button', class: 'primary', onclick: () => app().saveText(slug + '-obsidian-vault.md', F.obsidianMarkdown(r, pid, ctx.bid), 'Obsidian Vault') }, 'Obsidian Vault (.md)'),
        AOF.ExportPro ? h('button', { type: 'button', class: 'primary', onclick: () => { const ep = AOF.ExportPro.buildEpubBytes(r, pid, { author: 'Author' }); AOF.ExportPro.downloadBinary(ep.filename, ep.bytes, ep.mime); UI.toast('Downloaded ' + ep.filename + ' (opens in Apple Books / Kindle).'); } }, 'E-Book (.epub)') : null,
        AOF.ExportPro ? h('button', { type: 'button', onclick: () => { const dx = AOF.ExportPro.buildDocxBytes(r, pid, { author: 'Author' }); AOF.ExportPro.downloadBinary(dx.filename, dx.bytes, dx.mime); UI.toast('Downloaded ' + dx.filename + ' (opens in Word / Google Docs / Pages).'); } }, 'Word Doc (.docx)') : null,
        AOF.M ? h('button', { type: 'button', onclick: () => app().saveText(slug + '-submission.rtf', AOF.M.toSubmissionRtf(r, pid, { author: 'Author Name' }), 'Standard Manuscript RTF') }, 'Submission (.rtf)') : null,
        AOF.buildBetaReaderHtml ? h('button', { type: 'button', onclick: () => app().saveText(slug + '-beta-reader.html', AOF.buildBetaReaderHtml(r, pid, { author: 'Author' }), 'Beta-Reader Edition') }, 'Beta-Reader Edition (.html)') : null,
        h('button', { type: 'button', onclick: () => window.print() }, 'Pitch PDF'),
        h('button', { type: 'button', onclick: () => app().exportBackup({ kind: 'project', projectId: pid, excludeSnapshots: true }) }, 'Lean SHA-256 Backup')),
      h('div', { class: 'qcard' },
        h('h3', null, 'Scene-Scoped Spoiler-Safe AI Co-Writing Pack ($0)'),
        h('p', { class: 'hint' }, 'Includes your locked canon, euphemisms, and tone guardrails—and explicitly tells your AI chat NOT to spoil secrets revealed in later scenes.'),
        h('div', { class: 'row' }, scPick, h('button', { type: 'button', class: 'primary', onclick: () => UI.copyBox('Spoiler-Safe AI Co-Writing Pack', 'Paste into Claude, ChatGPT or Gemini (or run live with BYOK/Ollama).', F.spoilerSafePrompt(r, pid, ctx.bid, Number(scPick.value))) }, 'Open Spoiler-Safe Prompt'))),
      h('article', { class: 'qcard' },
        h('p', { class: 'specimen' }, 'ANATOMY OF FEAR v' + AOF.VERSION + ' · CASE FILE DOSSIER'),
        h('h2', null, p.title),
        p.logline ? h('blockquote', { class: 'q canon' }, p.logline) : null,
        h('h3', null, 'Horror Source Anatomy'),
        h('p', null, h('strong', null, 'Surface Mask: '), a.surfaceMask || '—'),
        h('p', null, h('strong', null, 'True Mechanism: '), a.trueMechanism || '—'),
        h('p', null, h('strong', null, 'Hard Rules: '), a.hardRules || '—'),
        h('p', null, h('strong', null, 'Steelman Logic: '), a.steelmanLogic || '—'),
        h('h3', null, '7-Beat Escalation Blueprint'),
        h('ul', { class: 'hist' }, (fg.dreadBeats || []).map((b) => h('li', null, h('strong', null, 'Beat ' + b.num + ' (' + b.title + '): '), b.summary || 'Not yet written.'))))
    );
  };
})(typeof window !== 'undefined' ? window : globalThis);
