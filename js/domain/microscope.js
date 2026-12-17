/* Version 3.0 Phase 1: The Narrative Microscope (AOF.Microscope).
   100% deterministic, offline prose-level horror diagnostics:
   - Sentence rhythm & breath heartbeat analysis (monotony vs. shock-cut cadence)
   - 5-sense density & sensory starvation radar (augmented by AOF.LEX)
   - Filter-verb, telling-emotion, weak-intensifier, passive-drag, and close-echo X-Ray
   - Live Canon Lock & Epistemic Matrix leak scanner against the active project branch */
(function (root) {
  'use strict';
  const AOF = root.AOF = root.AOF || {};
  const NM = AOF.Microscope = {};

  NM.SAMPLE_PASSAGE = [
    'Mara stood near the intake gate and saw the fluorescent tube flicker above the weighing bay. She felt very afraid as she noticed the wet crimson smear along the stainless drain, and she realized suddenly that Jonah’s badge number had been written on Tuesday’s ledger.',
    'The corridor was cleaned every hour by the night staff. She was terrified. She heard the heavy steel latch click shut behind her. Wait. Something breathed inside the refrigeration locker.',
    'She watched the pale condensation drip down the glass partition and knew the director was lying about the transfer protocol. The air smelled faintly of bleach and warm copper while the brass bell chimed twice.'
  ].join('\n\n');

  const FILTER_WORDS = [
    'saw', 'see', 'seen', 'seeing', 'heard', 'hear', 'hearing', 'felt', 'feel', 'feeling',
    'noticed', 'notice', 'realized', 'realize', 'watched', 'watch', 'watching',
    'seemed', 'seem', 'seeming', 'appeared', 'appear', 'wondered', 'wonder',
    'knew', 'know', 'thought', 'sensed', 'sense', 'looked like', 'sounded like'
  ];

  const TELL_EMOTIONS = {
    terrified: ['cold hollow behind the sternum', 'throat locking dry', 'knees going papery'],
    scared: ['pulse hammering behind the teeth', 'shallow clipped breath', 'palms slick against steel'],
    afraid: ['stomach dropping cold', 'shoulders drawing tight', 'eyes darting for exits'],
    frightened: ['jaw clenched until molars ached', 'breath catching in the ribs'],
    horrified: ['bile rising sharp at the throat', 'hands refusing to obey'],
    panicked: ['vision tunneling white at the edges', 'fingers fumbling the latch'],
    anxious: ['thumb worrying the seam of the coat', 'counting steps under breath'],
    nervous: ['swallowing hard against dry air', 'knuckles bleached white'],
    dreaded: ['a heavy iron certainty settling in the gut', 'feet dragging on the tile'],
    creepy: ['wrongness humming beneath ordinary light', 'skin prickling at the nape'],
    scary: ['quiet menace behind polite walls', 'cold static along the spine'],
    spooky: ['unsettled stillness', 'hollow draft carrying no air'],
    angry: ['heat surging behind the eyes', 'nails biting into palms'],
    sad: ['weight pressing behind the breastbone', 'voice thinning to a whisper'],
    shocked: ['lungs forgetting their next breath', 'sound dropping out of the room']
  };

  const WEAK_WORDS = [
    'very', 'really', 'suddenly', 'just', 'quite', 'somewhat', 'slightly',
    'almost', 'literally', 'completely', 'totally', 'actually', 'basically', 'simply', 'extremely'
  ];

  const PASSIVE_RE = /\b(was|were|is|are|been|be|being)\s+([a-z]{3,}ed|taken|given|seen|heard|found|made|held|kept|left|brought|drawn|driven|broken|torn|cut|hung|written|shut|struck|thrown|bound|hidden)\b/gi;

  const SENSES = {
    sight: {
      label: 'Sight & Light',
      words: ['flicker', 'flickered', 'shadow', 'shadows', 'pale', 'crimson', 'gleam', 'glint', 'dim', 'dark', 'darkness', 'bleach', 'glass', 'stain', 'smear', 'white', 'black', 'fluorescent', 'glow', 'hollow', 'blur', 'haze', 'rust', 'ash', 'bone', 'gray', 'grey', 'silhouette', 'blink', 'glare', 'mirror', 'mist', 'red', 'scar', 'bruise', 'gaze', 'stare', 'window', 'lantern', 'candle', 'lamp', 'silhouette']
    },
    sound: {
      label: 'Sound & Silence',
      words: ['click', 'clicked', 'chime', 'chimed', 'hum', 'hummed', 'buzz', 'whisper', 'whispered', 'scrape', 'scraped', 'drip', 'dripped', 'hiss', 'thud', 'rattle', 'creak', 'groan', 'scream', 'silence', 'silent', 'quiet', 'echo', 'echoed', 'breath', 'breathed', 'breathing', 'footstep', 'footsteps', 'tick', 'bell', 'static', 'murmur', 'clatter', 'snap', 'ring', 'rang', 'sigh', 'rasp', 'wheeze', 'knock', 'bang']
    },
    smell: {
      label: 'Smell & Air',
      words: ['smell', 'smelled', 'scent', 'odor', 'odour', 'stench', 'reek', 'bleach', 'copper', 'iron', 'rot', 'rotten', 'decay', 'mold', 'mould', 'damp', 'musty', 'smoke', 'incense', 'sulfur', 'sulphur', 'ammonia', 'antiseptic', 'formaldehyde', 'sweat', 'earth', 'soil', 'wax', 'ozone', 'stale', 'sour', 'sweet', 'foul', 'acrid', 'putrid', 'rank', 'musk', 'brine']
    },
    touch: {
      label: 'Touch & Visceral Body',
      words: ['wet', 'slick', 'cold', 'warm', 'sticky', 'rough', 'sharp', 'heavy', 'steel', 'stone', 'skin', 'flesh', 'pulse', 'heart', 'throat', 'lungs', 'ribs', 'teeth', 'jaw', 'knuckles', 'spine', 'stomach', 'gut', 'bile', 'blood', 'sweat', 'tremble', 'shiver', 'ache', 'tight', 'clammy', 'damp', 'rough', 'velvet', 'grit', 'splinter', 'claw', 'grip', 'pressure', 'numb', 'tingle', 'throb', 'burn', 'sting', 'itch', 'bruise']
    },
    temp: {
      label: 'Temperature & Taste',
      words: ['cold', 'freezing', 'chill', 'chilled', 'frost', 'ice', 'icy', 'frigid', 'refrigeration', 'warm', 'hot', 'fever', 'feverish', 'scalding', 'tepid', 'lukewarm', 'draft', 'draught', 'bitter', 'metallic', 'copper', 'salt', 'salty', 'sour', 'acid', 'bile', 'dry', 'parched', 'chalk', 'ash', 'sweet', 'sickly', 'metallic', 'swallow', 'tongue', 'mouth', 'saliva']
    }
  };

  const STOPWORDS = new Set([
    'about', 'above', 'after', 'again', 'against', 'along', 'already', 'always', 'around', 'because',
    'before', 'behind', 'below', 'between', 'could', 'every', 'first', 'found', 'great', 'house',
    'inside', 'itself', 'might', 'never', 'other', 'place', 'right', 'shall', 'should', 'since',
    'small', 'still', 'their', 'there', 'these', 'thing', 'things', 'think', 'those', 'though',
    'through', 'under', 'until', 'where', 'which', 'while', 'without', 'would', 'their', 'about'
  ]);

  function splitSentences(text) {
    const clean = String(text || '').trim();
    if (!clean) return [];
    // Protect common abbreviations before splitting on terminal punctuation
    const safe = clean.replace(/\b(Mr|Mrs|Ms|Dr|St|Prof|Sr|Jr|vs)\./g, '$1\u0000');
    const chunks = [];
    const re = /[^.!?\n]+(?:[.!?]+["'”’)]*|\n+|$)/g;
    let m;
    while ((m = re.exec(safe))) {
      const raw = m[0].replace(/\u0000/g, '.').trim();
      if (!raw) continue;
      const words = raw.split(/\s+/).filter((w) => /[a-z0-9]/i.test(w));
      if (!words.length) continue;
      chunks.push({
        index: chunks.length,
        text: raw,
        words: words.length,
        start: m.index,
        end: m.index + m[0].length
      });
    }
    return chunks;
  }

  function escapeRe(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function findRegexHits(text, re, kind, tipFn) {
    const out = [];
    let m;
    re.lastIndex = 0;
    while ((m = re.exec(text))) {
      out.push({
        kind,
        start: m.index,
        end: m.index + m[0].length,
        match: m[0],
        tip: tipFn(m[0])
      });
      if (m[0].length === 0) re.lastIndex++;
    }
    return out;
  }

  function buildLexiconSets() {
    const extra = { sight: new Set(), sound: new Set(), smell: new Set(), touch: new Set(), temp: new Set() };
    if (!AOF.LEX || !Array.isArray(AOF.LEX.entries)) return extra;
    for (const e of AOF.LEX.entries) {
      const t = String(e.term || '').toLowerCase().trim();
      if (!t || t.includes(' ')) continue;
      if (e.library === 'light' || e.library === 'atmos') extra.sight.add(t);
      else if (e.library === 'visceral' || e.library === 'decay' || e.library === 'material') extra.touch.add(t);
      else if (e.library === 'sensory') {
        const sText = (e.sensory || []).join(' ').toLowerCase() + ' ' + String(e.definition || '').toLowerCase();
        if (/sound|hear|noise|voice|ring|hum/.test(sText)) extra.sound.add(t);
        else if (/smell|odor|odour|scent|reek|air/.test(sText)) extra.smell.add(t);
        else if (/taste|cold|heat|warm|chill|bitter/.test(sText)) extra.temp.add(t);
        else extra.touch.add(t);
      }
    }
    return extra;
  }

  function lexiconSuggestionsFor(libraryKeys, limit) {
    if (!AOF.LEX || !Array.isArray(AOF.LEX.entries)) return [];
    const set = new Set(libraryKeys);
    const pool = AOF.LEX.entries.filter((e) => set.has(e.library));
    return pool.slice(0, limit || 6).map((e) => ({ id: e.id, term: e.term, library: e.library, def: e.definition }));
  }

  NM.analyze = function (text, ctx) {
    ctx = ctx || {};
    const raw = String(text || '');
    const words = raw.trim() ? raw.trim().split(/\s+/).filter((w) => /[a-z0-9]/i.test(w)) : [];
    const wordCount = words.length;
    const sentences = splitSentences(raw);

    // 1. Rhythm & Breath Heartbeat
    const lengths = sentences.map((s) => s.words);
    const avgLen = lengths.length ? +(lengths.reduce((a, b) => a + b, 0) / lengths.length).toFixed(1) : 0;
    const variance = lengths.length > 1
      ? Math.sqrt(lengths.reduce((acc, n) => acc + Math.pow(n - avgLen, 2), 0) / lengths.length)
      : 0;
    const rhythmStd = +variance.toFixed(1);
    const shortBeats = sentences.filter((s) => s.words <= 6).length;
    const longBuilds = sentences.filter((s) => s.words >= 20).length;

    // Detect monotony runs (4+ consecutive medium sentences within 5-word spread) & shock-cut pairs
    const monotonyIdx = new Set();
    for (let i = 0; i <= sentences.length - 4; i++) {
      const slice = sentences.slice(i, i + 4).map((s) => s.words);
      const spread = Math.max(...slice) - Math.min(...slice);
      if (spread <= 5 && Math.min(...slice) >= 8 && Math.max(...slice) <= 22) {
        for (let k = i; k < i + 4; k++) monotonyIdx.add(k);
      }
    }
    const shockCuts = [];
    for (let i = 1; i < sentences.length; i++) {
      if (sentences[i - 1].words >= 17 && sentences[i].words <= 6) {
        shockCuts.push(i);
      }
    }
    sentences.forEach((s, i) => {
      s.tag = shockCuts.includes(i) ? 'shock' : monotonyIdx.has(i) ? 'monotony' : s.words <= 6 ? 'short' : s.words >= 20 ? 'long' : 'mid';
    });

    // 2. X-Ray Craft Hits
    const filterRe = new RegExp('\\b(' + FILTER_WORDS.map(escapeRe).join('|') + ')\\b', 'gi');
    const tellRe = new RegExp('\\b(' + Object.keys(TELL_EMOTIONS).map(escapeRe).join('|') + ')\\b', 'gi');
    const weakRe = new RegExp('\\b(' + WEAK_WORDS.map(escapeRe).join('|') + ')\\b', 'gi');

    const filterHits = findRegexHits(raw, filterRe, 'filter', (m) =>
      'Filter verb (“' + m + '”) puts glass between reader and horror. Cut the verb and show the phenomenon directly.'
    );
    const tellHits = findRegexHits(raw, tellRe, 'tell', (m) => {
      const alts = TELL_EMOTIONS[m.toLowerCase()] || ['ground fear in an involuntary body reaction'];
      return 'Emotion label (“' + m + '”). Try somatic grounding: “' + alts[0] + '”.';
    });
    const weakHits = findRegexHits(raw, weakRe, 'weak', (m) =>
      'Weak intensifier/hedge (“' + m + '”). Delete it or upgrade the verb/noun beside it.'
    );
    const passiveHits = findRegexHits(raw, PASSIVE_RE, 'passive', (m) =>
      'Passive construction (“' + m + '”). Unless you want clinical institutional evasion, make the threat or object act directly.'
    );

    // Close-proximity word echoes (same >=5-char non-stopword within 35 words)
    const echoHits = [];
    const tokenRe = /\b[a-zA-Z]{5,}\b/g;
    const seenAt = new Map();
    let tm, wIdx = 0;
    while ((tm = tokenRe.exec(raw))) {
      const lw = tm[0].toLowerCase();
      wIdx++;
      if (!STOPWORDS.has(lw)) {
        const prev = seenAt.get(lw);
        if (prev && wIdx - prev.wIdx <= 32) {
          echoHits.push({
            kind: 'echo',
            start: tm.index,
            end: tm.index + tm[0].length,
            match: tm[0],
            tip: 'Close echo: “' + tm[0] + '” appeared ' + (wIdx - prev.wIdx) + ' content words earlier. Swap with a sharper synonym unless repeating for hypnosis.'
          });
        }
        seenAt.set(lw, { wIdx, at: tm.index });
      }
    }

    // 3. 5-Sense Density & Sensory Starvation Radar
    const lexExtra = buildLexiconSets();
    const senseCounts = {};
    const senseMatches = {};
    const lowerWords = words.map((w) => w.toLowerCase().replace(/[^a-z'-]/g, '')).filter(Boolean);
    Object.keys(SENSES).forEach((k) => {
      const dict = new Set(SENSES[k].words);
      lexExtra[k].forEach((w) => dict.add(w));
      const found = [];
      lowerWords.forEach((w) => { if (dict.has(w)) found.push(w); });
      senseCounts[k] = found.length;
      senseMatches[k] = Array.from(new Set(found)).slice(0, 8);
    });
    const totalSensory = Object.values(senseCounts).reduce((a, b) => a + b, 0);
    const activeChannels = Object.values(senseCounts).filter((n) => n > 0).length;

    // Paragraph-level sensory starvation
    const paragraphs = raw.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
    const starvedParagraphs = [];
    const allSenseWords = new Set();
    Object.keys(SENSES).forEach((k) => { SENSES[k].words.forEach((w) => allSenseWords.add(w)); lexExtra[k].forEach((w) => allSenseWords.add(w)); });
    paragraphs.forEach((p, idx) => {
      const pw = p.split(/\s+/).filter((w) => /[a-z0-9]/i.test(w));
      if (pw.length < 35) return;
      const hits = pw.filter((w) => allSenseWords.has(w.toLowerCase().replace(/[^a-z'-]/g, ''))).length;
      if (hits <= 1) starvedParagraphs.push({ index: idx + 1, words: pw.length, hits, snippet: p.slice(0, 95) + (p.length > 95 ? '…' : '') });
    });

    // Missing sensory prescriptions from Lexicon
    const missingSenses = Object.keys(SENSES).filter((k) => senseCounts[k] === 0);
    const lexPrescriptions = [];
    if (missingSenses.includes('smell') || missingSenses.includes('sound') || missingSenses.includes('temp')) {
      lexPrescriptions.push(...lexiconSuggestionsFor(['sensory', 'atmos'], 5));
    }
    if (missingSenses.includes('touch') || tellHits.length > 0) {
      lexPrescriptions.push(...lexiconSuggestionsFor(['visceral', 'fear'], 5));
    }
    if (filterHits.length > 1) {
      lexPrescriptions.push(...lexiconSuggestionsFor(['verbs'], 4));
    }
    const dedupPrescriptions = [];
    const seenLex = new Set();
    for (const item of lexPrescriptions) {
      if (!seenLex.has(item.id)) { seenLex.add(item.id); dedupPrescriptions.push(item); }
    }

    // 4. Live Canon & Epistemic Leak Scanner
    const canonReport = { placeholders: [], leaks: [], anchored: [], castPresent: [] };
    const placeholderRe = /\b(the protagonist|TODO|TBD|TK|\[insert[^\]]*\])\b/gi;
    let pm;
    while ((pm = placeholderRe.exec(raw))) canonReport.placeholders.push(pm[0]);

    if (ctx.repo && ctx.pid && AOF.Story) {
      const bid = ctx.bid || AOF.Story.activeBranch(ctx.repo, ctx.pid);
      const chars = AOF.Story.inBranch(ctx.repo, 'characters', ctx.pid, bid);
      const facts = AOF.Story.inBranch(ctx.repo, 'facts', ctx.pid, bid).filter((f) => f.status === 'canon' && !AOF.Story.isCraftFact(f));
      const lowerRaw = raw.toLowerCase();

      chars.forEach((c) => {
        const first = String(c.name || '').trim().split(/\s+/)[0];
        if (first && first.length >= 3 && new RegExp('\\b' + escapeRe(first) + '\\b', 'i').test(raw)) {
          canonReport.castPresent.push(c.name);
        }
      });

      // Check epistemic secrets that are hidden/gaslit for possible accidental leaks
      const fg = AOF.Forge ? AOF.Forge.get(ctx.repo, ctx.pid, bid) : null;
      const hiddenFacts = facts.filter((f) => {
        if (f.readerKnows === 'hidden' || f.readerKnows === 'unknown') return true;
        if (fg && fg.epistemic && fg.epistemic[f.id]) {
          const vals = Object.values(fg.epistemic[f.id]);
          return vals.some((v) => v === 'hidden' || v === 'gaslit') && !vals.every((v) => v === 'revealed');
        }
        return false;
      });

      facts.forEach((f) => {
        const anchors = String(f.statement || '').toLowerCase()
          .replace(/[^a-z0-9\s]/g, ' ')
          .split(/\s+/)
          .filter((w) => w.length >= 6 && !STOPWORDS.has(w));
        const matched = anchors.filter((w) => lowerRaw.includes(w));
        if (matched.length >= 2) {
          canonReport.anchored.push({ id: f.id, statement: f.statement, matched: matched.slice(0, 4) });
          if (hiddenFacts.some((hf) => hf.id === f.id)) {
            canonReport.leaks.push({
              id: f.id,
              statement: f.statement,
              matched: matched.slice(0, 4),
              note: 'This Canon fact is still marked hidden/gaslit for at least one perspective—confirm you intend to hint or reveal it here.'
            });
          }
        }
      });
    }

    // 5. Composite Horror Prose Tension Score (0–100)
    const per100 = (n) => wordCount ? (n / wordCount) * 100 : 0;
    const rhythmScore = !sentences.length ? 0
      : Math.max(20, Math.min(100, Math.round(55 + Math.min(35, rhythmStd * 5) + shockCuts.length * 8 - monotonyIdx.size * 6)));
    const sensoryScore = !wordCount ? 0
      : Math.max(15, Math.min(100, Math.round(activeChannels * 15 + Math.min(25, per100(totalSensory) * 3) - starvedParagraphs.length * 12)));
    const distancePenalty = per100(filterHits.length * 2 + tellHits.length * 3 + weakHits.length * 1.2 + passiveHits.length * 1);
    const immediacyScore = !wordCount ? 0 : Math.max(15, Math.min(100, Math.round(100 - distancePenalty * 4.2)));
    const canonScore = !wordCount ? 0
      : Math.max(20, Math.min(100, 82 + Math.min(18, canonReport.anchored.length * 6) - canonReport.placeholders.length * 15 - canonReport.leaks.length * 10));
    const overall = !wordCount ? 0 : Math.round((rhythmScore + sensoryScore + immediacyScore + canonScore) / 4);

    // 6. Top 3 Hand-Holding Surgical Fixes
    const fixes = [];
    if (filterHits.length >= 2) {
      fixes.push({
        sev: 'warn',
        title: 'Strip ' + filterHits.length + ' filter verb(s) to close psychic distance',
        detail: 'Phrases like “' + filterHits[0].match + '” remind the reader someone is watching instead of trapping them inside the room. Try the Surgical Strip lens in the Mutation Chamber.',
        lens: 'strip'
      });
    }
    if (tellHits.length >= 1) {
      fixes.push({
        sev: 'bad',
        title: 'Replace ' + tellHits.length + ' emotion label(s) with visceral body cues',
        detail: 'Naming fear (“' + tellHits[0].match + '”) deflates dread. Ground it in breath, throat, skin, or temperature using the Visceral Grounding lens.',
        lens: 'visceral'
      });
    }
    if (missingSenses.length >= 2) {
      fixes.push({
        sev: 'warn',
        title: 'Anchor missing sensory channels (' + missingSenses.map((k) => SENSES[k].label).join(', ') + ')',
        detail: 'Horror hits hardest through smell, sound, and temperature—the senses the reader cannot look away from.',
        lens: 'visceral'
      });
    }
    if (monotonyIdx.size >= 4 || (sentences.length >= 5 && rhythmStd < 3.5)) {
      fixes.push({
        sev: 'warn',
        title: 'Break rhythmic monotony (variance ' + rhythmStd + ' words)',
        detail: 'Vary long hypnotic dread sentences (20+ words) with sudden 3–5 word shock cuts. Try Staccato Panic Cut or Gothic Slow-Burn.',
        lens: avgLen > 16 ? 'staccato' : 'slowburn'
      });
    }
    if (canonReport.placeholders.length) {
      fixes.push({
        sev: 'bad',
        title: 'Replace ' + canonReport.placeholders.length + ' unreplaced placeholder(s)',
        detail: 'Found “' + canonReport.placeholders[0] + '” in prose. Bind your protagonist’s real name from Cast.',
        lens: null
      });
    }
    if (canonReport.leaks.length) {
      fixes.push({
        sev: 'warn',
        title: 'Verify ' + canonReport.leaks.length + ' potential Epistemic secret leak(s)',
        detail: 'Your draft touches locked secret terms (“' + canonReport.leaks[0].matched.join(', ') + '”). Confirm whether the reader or POV character should know this yet.',
        lens: 'gaslight'
      });
    }
    if (!fixes.length && wordCount > 0) {
      fixes.push({
        sev: 'ok',
        title: 'Strong dread mechanics—ready to push register even further',
        detail: 'Immediacy, rhythm, and sensory grounding look sharp. Experiment with Clinical Sterility or Gaslight Doubt in the Mutation Chamber to test alternate tones.',
        lens: 'clinical'
      });
    }

    const allHits = []
      .concat(filterHits, tellHits, weakHits, passiveHits, echoHits)
      .sort((a, b) => a.start - b.start || (b.end - b.start) - (a.end - a.start));

    return {
      wordCount,
      sentenceCount: sentences.length,
      paragraphCount: paragraphs.length,
      sentences,
      rhythm: { avgLen, rhythmStd, shortBeats, longBuilds, monotonyCount: monotonyIdx.size, shockCuts: shockCuts.length },
      senses: { counts: senseCounts, matches: senseMatches, total: totalSensory, activeChannels, missingSenses, starvedParagraphs, meta: SENSES },
      hits: { filter: filterHits, tell: tellHits, weak: weakHits, passive: passiveHits, echo: echoHits, all: allHits },
      canon: canonReport,
      prescriptions: dedupPrescriptions.slice(0, 8),
      scores: {
        overall,
        pillars: [
          { key: 'rhythm', label: 'Rhythm Variance', pct: rhythmScore },
          { key: 'sensory', label: 'Sensory Grounding', pct: sensoryScore },
          { key: 'immediacy', label: 'Psychic Immediacy', pct: immediacyScore },
          { key: 'canon', label: 'Canon & Epistemic Fit', pct: canonScore }
        ]
      },
      fixes: fixes.slice(0, 4)
    };
  };

  // Merge non-overlapping highlights for clean annotated DOM rendering
  NM.buildSegments = function (text, hits, enabledKinds) {
    const raw = String(text || '');
    const filtered = (hits || []).filter((x) => !enabledKinds || enabledKinds[x.kind]);
    const clean = [];
    let cursor = 0;
    for (const hit of filtered) {
      if (hit.start < cursor) continue;
      if (hit.start > cursor) clean.push({ type: 'text', text: raw.slice(cursor, hit.start) });
      clean.push({ type: 'hit', kind: hit.kind, text: raw.slice(hit.start, hit.end), tip: hit.tip });
      cursor = hit.end;
    }
    if (cursor < raw.length) clean.push({ type: 'text', text: raw.slice(cursor) });
    return clean;
  };
})(typeof window !== 'undefined' ? window : globalThis);
