/* Version 4.0 Phase 1: Deep Horror Craft Engines (AOF.CraftLab).
   100% offline, deterministic literary-horror diagnostics stored seamlessly in the active branch's Forge record:
   1. Monster / Threat Autopsy Lab + "Too Much Light" Over-Exposure Meter
   2. Motif & Symbolism Echo Tracker (scans full Manuscript for planted/corrupted/ghost motifs)
   3. Dialogue & Subtext Dissector (Voice Distinctiveness per character + On-the-Nose detector) */
(function (root) {
  'use strict';
  const AOF = root.AOF = root.AOF || {};
  const CL = AOF.CraftLab = {};

  CL.THREAT_CATEGORIES = [
    ['institution', 'Hostile Institution / Bureaucracy'],
    ['entity', 'Physical Entity / Predator'],
    ['contagion', 'Biological / Body-Horror Contagion'],
    ['curse', 'Ritual / Supernatural Rule'],
    ['architecture', 'Uncanny Architecture / Place'],
    ['double', 'Psychological / Identity Double']
  ];

  CL.REVEAL_PHASES = [
    ['never', 'Never Fully Shown (Pure Uncanny Shadow)'],
    ['climax', 'Act III Climax Only (Classic Slow Burn)'],
    ['midpoint', 'Midpoint Partial Glimpse'],
    ['early', 'Shown Early in Full Light (High Exposure Risk)']
  ];

  CL.defaultThreat = () => ({
    name: '',
    euphemism: '',
    category: 'institution',
    sensoryTells: '',
    rulesAndCosts: '',
    falseDefeat: '',
    cannotTolerate: '',
    revealPhase: 'climax',
    explanationDepth: 2
  });

  CL.tenderThreatPreset = () => ({
    name: 'The Reclassification Charter',
    euphemism: 'Compassionate Stewardship & Yield Optimization',
    category: 'institution',
    sensoryTells: 'Warm copper under industrial bleach; two chimes of the brass bell at shift change; fluorescent ballast hum dropping a half-step before doors lock.',
    rulesAndCosts: 'Every transfer requires a signed ledger line from someone who knew the subject’s ordinary name. Refusal transfers the signer into intake review.',
    falseDefeat: 'Destroying Tuesday’s intake ledger appears to halt a transfer—until the clerk calmly pulls the carbon duplicate from the director’s locked cabinet.',
    cannotTolerate: 'Unlogged tenderness, unmeasured grief, or witnesses speaking a converted person’s pre-charter name aloud in front of new staff.',
    revealPhase: 'climax',
    explanationDepth: 2
  });

  CL.defaultMotifs = () => [
    { id: 'mt-1', term: 'Brass Bell', aliases: 'bell, chime, chimed, bronze', openMeaning: 'Orderly shift rhythm', midCorruption: 'Warning of an intake transfer', finalHorror: 'Pavlovian consent to atrocity' },
    { id: 'mt-2', term: 'White Coat / Smock', aliases: 'coat, smock, linen, sleeve, sterile', openMeaning: 'Cleanliness and care', midCorruption: 'Hides faint copper stains', finalHorror: 'Armor of complicity' },
    { id: 'mt-3', term: 'Ledger & Ink', aliases: 'ledger, log, ink, manifest, signature, signed', openMeaning: 'Neutral record-keeping', midCorruption: 'Erases human names into numbers', finalHorror: 'Protagonist’s own signature sealing the cage' }
  ];

  CL.SAMPLE_DIALOGUE = [
    '“You look pale, Mara,” Director Sallow said, folding her hands over the manifest. “Did you sleep?”',
    '“I am very terrified about what happened in the weighing bay yesterday,” Mara blurted out. “I feel guilty because Jonah’s name is on Tuesday’s sheet.”',
    '“Now, Mara, as you know, our facility has maintained strict compliance standards since the winter charter,” Sallow replied smoothly. “Wouldn’t you agree that calm hands serve everyone best?”',
    '“Don’t touch the ledger—” Jonah stepped into the doorway, knuckles white. “Wait. Why is the latch bolted from outside?”',
    '“It’s just a draft,” Sallow murmured. “Sign the duplicate and go rest.”'
  ].join('\n\n');

  CL.get = function (repo, pid, bid) {
    const fg = AOF.Forge ? AOF.Forge.get(repo, pid, bid) : {};
    return {
      threat: Object.assign(CL.defaultThreat(), fg.threatAutopsy || {}),
      motifs: Array.isArray(fg.motifs) && fg.motifs.length ? fg.motifs : CL.defaultMotifs()
    };
  };

  CL.saveThreat = async function (repo, pid, bid, threat) {
    if (!AOF.Forge) return threat;
    await AOF.Forge.save(repo, pid, bid, { threatAutopsy: threat });
    return threat;
  };

  CL.saveMotifs = async function (repo, pid, bid, motifs) {
    if (!AOF.Forge) return motifs;
    await AOF.Forge.save(repo, pid, bid, { motifs });
    return motifs;
  };

  // ---------- 1. "Too Much Light" Over-Exposure Meter ----------
  CL.evaluateExposure = function (threat, scenes) {
    threat = threat || CL.defaultThreat();
    scenes = scenes || [];
    let risk = 18;
    const notes = [];

    if (threat.revealPhase === 'early') {
      risk += 34;
      notes.push('Revealing the threat in full light early burns away mystery—keep at least one layer of its true mechanism obscured until Act III.');
    } else if (threat.revealPhase === 'midpoint') {
      risk += 16;
      notes.push('Midpoint reveal works best as a partial silhouette or single undeniable artifact, never the full rulebook.');
    } else if (threat.revealPhase === 'never') {
      risk -= 8;
    }

    const depth = Number(threat.explanationDepth) || 2;
    if (depth >= 4) {
      risk += (depth - 2) * 14;
      notes.push('Explanation depth is high (' + depth + '/5). Horror thrives in the gap between strict rules and an unexplainable core.');
    }

    if (!String(threat.sensoryTells || '').trim()) {
      risk += 14;
      notes.push('Missing Sensory Tells: add 2–3 non-visual cues (smell, hum, temperature drop) so the threat arrives before anyone sees it.');
    } else {
      risk -= 6;
    }

    if (!String(threat.falseDefeat || '').trim()) {
      notes.push('Add a False Defeat: letting the protagonist think they stopped it—only for the trap to snap harder—doubles Act II dread.');
    }

    // Check early scenes for heavy explicit naming of the threat
    const keyName = String(threat.name || '').trim().toLowerCase();
    if (keyName.length >= 4 && scenes.length >= 2) {
      const firstText = String(scenes[0].text || '').toLowerCase();
      const hits = firstText.split(keyName).length - 1;
      if (hits >= 3) {
        risk += 15;
        notes.push('Scene 1 names “' + threat.name + '” ' + hits + ' times—consider substituting your polite euphemism or sensory tells early on.');
      }
    }

    const score = Math.max(5, Math.min(100, Math.round(risk)));
    const zone = score <= 35 ? { id: 'shadow', label: 'Optimal Dread Shadow', cls: 'ok' }
      : score <= 65 ? { id: 'balanced', label: 'Balanced Uncanny Tension', cls: '' }
      : { id: 'exposed', label: 'Over-Exposed (Too Much Light!)', cls: 'bad' };

    if (!notes.length) {
      notes.push('Strong shadow discipline: sensory foreshadowing leads, rules feel inescapable, and mystery stays intact.');
    }
    return { score, zone, notes };
  };

  CL.threatPrompt = function (repo, pid, bid, threat) {
    const p = repo && pid ? repo.get('projects', pid) : null;
    return [
      'You are a horror story architect inside The Anatomy of Fear Engine.',
      p ? 'PROJECT: ' + p.title + (p.logline ? ' — ' + p.logline : '') : '',
      'THREAT NAME: ' + (threat.name || '(unnamed)'),
      'POLITE EUPHEMISM / MASK: ' + (threat.euphemism || '—'),
      'CATEGORY: ' + threat.category,
      'SENSORY TELLS (BEFORE SIGHT): ' + (threat.sensoryTells || '—'),
      'RULES & COSTS: ' + (threat.rulesAndCosts || '—'),
      'FALSE DEFEAT: ' + (threat.falseDefeat || '—'),
      'WHAT IT CANNOT TOLERATE: ' + (threat.cannotTolerate || '—'),
      '\nTASK: Stress-test this horror threat without over-explaining its origin. Suggest:',
      '1) Two subtler non-visual sensory tells that work in ordinary daylight.',
      '2) One loophole a clever protagonist might try—and the horrific hidden cost of trying it.',
      '3) One quiet detail that makes the threat feel older and more inevitable than the protagonist realized.'
    ].filter(Boolean).join('\n');
  };

  // ---------- 2. Motif & Symbolism Echo Tracker ----------
  function escapeRe(s) { return String(s || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  CL.scanMotifs = function (motifs, scenes) {
    const scs = scenes || [];
    const list = (motifs || []).map((m) => {
      const terms = [m.term].concat(String(m.aliases || '').split(','))
        .map((x) => x.trim().toLowerCase())
        .filter((x) => x.length >= 2);
      const re = terms.length ? new RegExp('\\b(' + terms.map(escapeRe).join('|') + ')\\b', 'gi') : null;
      const counts = scs.map((s) => {
        if (!re) return 0;
        const txt = String(s.text || '') + '\n' + String(s.notes || '');
        const matches = txt.match(re);
        return matches ? matches.length : 0;
      });
      const total = counts.reduce((a, b) => a + b, 0);
      const firstIdx = counts.findIndex((c) => c > 0);
      const lastIdx = counts.reduce((acc, c, i) => (c > 0 ? i : acc), -1);
      let health = 'healthy', note = 'Echoes cleanly across scenes.';
      if (total === 0) {
        health = 'unplanted'; note = 'Not yet detected in any scene text or notes.';
      } else if (scs.length >= 4 && firstIdx >= 0 && firstIdx <= 1 && lastIdx <= 1) {
        health = 'ghost'; note = 'Ghost motif: planted early (Scene ' + (firstIdx + 1) + ') then disappears before midpoint/climax.';
      } else if (total > Math.max(12, scs.length * 4)) {
        health = 'heavy'; note = 'Appears ' + total + ' times—make sure each return mutates its meaning rather than repeating.';
      }
      return { motif: m, counts, total, firstIdx, lastIdx, health, note };
    });
    return { scenes: scs, rows: list };
  };

  // ---------- 3. Dialogue & Subtext Dissector ----------
  const ON_THE_NOSE_RE = [
    [/\b(i am|i'm|i feel|i felt)\s+(so\s+|very\s+)?(terrified|scared|afraid|angry|furious|guilty|sad|ashamed|nervous|anxious|horrified)\b/i, 'Direct emotion announcement (“I am/feel [emotion]”). Let the character deflect, change the subject, or betray it through an action instead.'],
    [/\b(as you know|as we both know|remember when we|you know that i)\b/i, '“As you know” exposition leak. Cut the shared backstory—let characters argue over a concrete present detail instead.'],
    [/\b(i hate you|i don't trust you|you are lying|you're lying|i'm sorry i hurt)\b/i, 'On-the-nose confrontation. In psychological/institutional horror, politeness masking hostility cuts twice as deep.']
  ];
  const HEDGE_RE = /\b(just|perhaps|maybe|actually|simply|wouldn't you|don't you think|of course|naturally|merely|please|surely)\b/gi;

  CL.analyzeDialogue = function (text, castNames) {
    const raw = String(text || '');
    const names = (castNames || []).map((n) => String(n || '').trim()).filter(Boolean);
    const quoteRe = /[“"]([^”"\n]{2,500})[”"]/g;
    const lines = [];
    let m;
    while ((m = quoteRe.exec(raw))) {
      const spoken = m[1].trim();
      const words = spoken.split(/\s+/).filter((w) => /[a-z0-9]/i.test(w));
      if (!words.length) continue;
      // Context window around quote to guess speaker
      const ctx = raw.slice(Math.max(0, m.index - 70), Math.min(raw.length, m.index + m[0].length + 70));
      let speaker = 'Unattributed';
      for (const full of names) {
        const parts = full.split(/\s+/).filter((w) => w.length >= 3);
        if (parts.some((p) => new RegExp('\\b' + escapeRe(p) + '\\b', 'i').test(ctx))) {
          speaker = full; break;
        }
      }
      if (speaker === 'Unattributed') {
        const capM = ctx.match(/\b([A-Z][a-z]{2,15})\s+(said|asked|replied|whispered|murmured|blurted|snapped|muttered|answered|stepped|smiled)\b/);
        if (capM) speaker = capM[1];
      }

      const flags = [];
      for (const [re, tip] of ON_THE_NOSE_RE) {
        if (re.test(spoken)) flags.push(tip);
      }
      const hedges = (spoken.match(HEDGE_RE) || []).length;
      const isQuestion = /\?/.test(spoken);
      const isInterrupted = /—|--|\.{3}|…/.test(spoken);

      lines.push({
        index: lines.length + 1,
        speaker,
        text: spoken,
        words: words.length,
        isQuestion,
        isInterrupted,
        hedges,
        flags
      });
    }

    // Aggregate Voice Distinctiveness per speaker
    const bySpk = {};
    lines.forEach((l) => {
      if (!bySpk[l.speaker]) bySpk[l.speaker] = { speaker: l.speaker, count: 0, words: 0, questions: 0, hedges: 0, interrupted: 0, flags: 0 };
      const b = bySpk[l.speaker];
      b.count++; b.words += l.words;
      if (l.isQuestion) b.questions++;
      b.hedges += l.hedges;
      if (l.isInterrupted) b.interrupted++;
      b.flags += l.flags.length;
    });
    const voices = Object.values(bySpk).map((v) => ({
      speaker: v.speaker,
      lines: v.count,
      avgWords: +(v.words / v.count).toFixed(1),
      questionPct: Math.round((v.questions / v.count) * 100),
      hedgeRate: +(v.hedges / v.count).toFixed(2),
      interrupted: v.interrupted,
      flags: v.flags
    })).sort((a, b) => b.lines - a.lines);

    // Check if top 2 named speakers sound too similar in cadence
    const namedVoices = voices.filter((v) => v.speaker !== 'Unattributed' && v.lines >= 2);
    let voiceWarning = null;
    if (namedVoices.length >= 2) {
      const a = namedVoices[0], b = namedVoices[1];
      if (Math.abs(a.avgWords - b.avgWords) <= 2.2 && Math.abs(a.hedgeRate - b.hedgeRate) < 0.35) {
        voiceWarning = a.speaker + ' (avg ' + a.avgWords + 'w) and ' + b.speaker + ' (avg ' + b.avgWords + 'w) share a nearly identical spoken cadence. Give one clipped fragments and the other smooth institutional politeness.';
      }
    }

    const totalFlags = lines.reduce((n, l) => n + l.flags.length, 0);
    return { lines, voices, totalFlags, voiceWarning };
  };
})(typeof window !== 'undefined' ? window : globalThis);
