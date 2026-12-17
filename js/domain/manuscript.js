/* Manuscript (AOF.M) and fragments (AOF.F). Deterministic; no AI.
   Chapters and scenes belong to the project (not to a version). Revisions protect scene text:
   an automatic revision is kept before the first change after a pause, before a replace,
   before inserting a fragment and before restoring an older revision.
   Fragments stay separate from the manuscript until the author approves and inserts them. */
(function (root) {
  'use strict';
  const AOF = root.AOF;
  const M = (AOF.M = {});
  const F = (AOF.F = {});
  const err = (code, msg) => Object.assign(new Error(msg), { code });
  const byOrder = (a, b) => (a.order || 0) - (b.order || 0) || String(a.createdAt).localeCompare(String(b.createdAt));

  M.AUTO_GAP_MS = 10 * 60 * 1000; // a new automatic revision at most every ten minutes of editing
  M.AUTO_KEEP = 20;               // automatic revisions kept per scene; manual ones are never pruned

  M.chapters = (repo, pid) => repo.list('chapters').filter((c) => c.projectId === pid).sort(byOrder);
  M.scenes = (repo, pid, chId) => repo.list('scenes').filter((s) => s.projectId === pid && (!chId || s.chapterId === chId)).sort(byOrder);
  M.ordered = (repo, pid) => M.chapters(repo, pid).flatMap((c) => M.scenes(repo, pid, c.id));
  const nextOrder = (rows) => rows.reduce((m, r) => Math.max(m, r.order || 0), 0) + 1;

  M.addChapter = (repo, pid, title) => repo.save('chapters', { id: AOF.newId('chp'), type: 'chapter', projectId: pid, title: String(title || '').trim() || 'Untitled chapter', synopsis: '', order: nextOrder(M.chapters(repo, pid)) });
  M.addScene = async (repo, pid, chId, title) => {
    if (!repo.get('chapters', chId)) throw err('missing', 'Choose a chapter first.');
    return repo.save('scenes', { id: AOF.newId('scn'), type: 'scene', projectId: pid, chapterId: chId, title: String(title || '').trim() || 'Untitled scene', text: '', notes: '', wordCount: 0, order: nextOrder(M.scenes(repo, pid, chId)) });
  };

  async function patch(repo, c, id, fn) {
    const r = repo.get(c, id);
    if (!r) throw err('missing', 'That item no longer exists.');
    const x = AOF.clone(r); fn(x); return repo.save(c, x);
  }
  M.rename = (repo, c, id, title) => patch(repo, c, id, (r) => { r.title = String(title || '').trim() || r.title; });
  M.setField = (repo, c, id, field, value) => patch(repo, c, id, (r) => { r[field] = value; });

  // Swap order with the neighbour above (-1) or below (+1).
  M.move = async function (repo, c, id, dir) {
    const r = repo.get(c, id);
    const sibs = c === 'chapters' ? M.chapters(repo, r.projectId) : M.scenes(repo, r.projectId, r.chapterId);
    const i = sibs.findIndex((x) => x.id === id), j = i + dir;
    if (j < 0 || j >= sibs.length) return false;
    // renumber so equal orders cannot block a swap
    const seq = sibs.map((x) => x.id); [seq[i], seq[j]] = [seq[j], seq[i]];
    for (let k = 0; k < seq.length; k++) { const x = repo.get(c, seq[k]); if (x.order !== k + 1) await patch(repo, c, x.id, (y) => { y.order = k + 1; }); }
    return true;
  };
  M.moveSceneTo = (repo, sceneId, chId) => patch(repo, 'scenes', sceneId, (s) => {
    if (!repo.get('chapters', chId)) throw err('missing', 'That chapter no longer exists.');
    s.chapterId = chId; s.order = nextOrder(M.scenes(repo, s.projectId, chId));
  });
  M.duplicateScene = async function (repo, sceneId) {
    const s = repo.get('scenes', sceneId);
    const copy = AOF.clone(s);
    copy.id = AOF.newId('scn'); copy.title = s.title + ' (copy)'; copy.order = (s.order || 0) + 0.5; copy.createdAt = undefined; copy.updatedAt = undefined;
    const saved = await repo.save('scenes', copy);
    const sibs = M.scenes(repo, s.projectId, s.chapterId);
    for (let k = 0; k < sibs.length; k++) if (sibs[k].order !== k + 1) await patch(repo, 'scenes', sibs[k].id, (y) => { y.order = k + 1; });
    return repo.get('scenes', saved.id);
  };
  // Trashing a chapter trashes its scenes too; restore them from the recycle bin.
  M.trashChapter = async function (repo, chId) {
    const ch = repo.get('chapters', chId);
    for (const s of M.scenes(repo, ch.projectId, chId)) await repo.trash('scenes', s.id);
    return repo.trash('chapters', chId);
  };

  // ---------- revisions ----------
  M.revisions = (repo, sceneId) => repo.list('revisions').filter((r) => r.sceneId === sceneId).sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
  M.saveRevision = async function (repo, sceneId, label, auto, textOverride) {
    const s = repo.get('scenes', sceneId);
    const text = textOverride != null ? textOverride : s.text;
    const rev = await repo.save('revisions', { id: AOF.newId('rev'), type: 'revision', projectId: s.projectId, sceneId, text: text || '', wordCount: AOF.countWords(text), label: String(label || '').trim() || (auto ? 'Automatic' : 'Saved by you'), auto: !!auto });
    const autos = M.revisions(repo, sceneId).filter((r) => r.auto);
    for (const old of autos.slice(M.AUTO_KEEP)) await repo.purge('revisions', old.id);
    return rev;
  };
  M.restoreRevision = async function (repo, revId) {
    const rev = repo.get('revisions', revId);
    const s = repo.get('scenes', rev.sceneId);
    if (!s) throw err('missing', 'The scene for this revision no longer exists.');
    if ((s.text || '') !== (rev.text || '')) await M.saveRevision(repo, s.id, 'Before restoring an older revision', true);
    return patch(repo, 'scenes', s.id, (x) => { x.text = rev.text; x.wordCount = AOF.countWords(rev.text); x.lastAutoRevAt = AOF.now(); });
  };

  // Save scene text. Before the first change after a pause, the previous text is kept as an automatic revision.
  M.saveText = async function (repo, sceneId, text, nowMs) {
    const s = repo.get('scenes', sceneId);
    if (!s) throw err('missing', 'That scene no longer exists.');
    if ((s.text || '') === text) return s;
    const now = nowMs || Date.now();
    const last = s.lastAutoRevAt ? new Date(s.lastAutoRevAt).getTime() : 0;
    let stamp = s.lastAutoRevAt;
    if ((s.text || '').trim() && now - last > M.AUTO_GAP_MS) { await M.saveRevision(repo, sceneId, 'Automatic, before editing', true); stamp = new Date(now).toISOString(); }
    return patch(repo, 'scenes', sceneId, (x) => { x.text = text; x.wordCount = AOF.countWords(text); x.lastAutoRevAt = stamp; });
  };

  M.counts = function (repo, pid) {
    const chapters = M.chapters(repo, pid).map((c) => {
      const scenes = M.scenes(repo, pid, c.id);
      return { id: c.id, words: scenes.reduce((n, s) => n + (s.wordCount || 0), 0), scenes: scenes.length };
    });
    return { chapters, words: chapters.reduce((n, c) => n + c.words, 0), scenes: chapters.reduce((n, c) => n + c.scenes, 0) };
  };

  // ---------- search and replace ----------
  const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  M.pattern = (term, opts) => {
    opts = opts || {};
    const core = escapeRe(String(term));
    return new RegExp(opts.wholeWord ? '(?<![\\p{L}\\p{N}])' + core + '(?![\\p{L}\\p{N}])' : core, 'gu' + (opts.caseSensitive ? '' : 'i'));
  };
  M.search = function (repo, pid, term, opts) {
    if (!String(term || '').length) return [];
    const re = M.pattern(term, opts);
    const out = [];
    for (const s of M.ordered(repo, pid)) {
      const text = s.text || '';
      const hits = [];
      let m;
      re.lastIndex = 0;
      while ((m = re.exec(text))) {
        hits.push({ at: m.index, snippet: (m.index > 40 ? '…' : '') + text.slice(Math.max(0, m.index - 40), m.index + m[0].length + 40).replace(/\s+/g, ' ') + (m.index + m[0].length + 40 < text.length ? '…' : '') });
        if (m[0].length === 0) re.lastIndex++;
      }
      if (hits.length) out.push({ sceneId: s.id, title: s.title, count: hits.length, hits });
    }
    return out;
  };
  M.replaceAll = async function (repo, pid, term, replacement, opts) {
    const found = M.search(repo, pid, term, opts);
    let n = 0;
    for (const f of found) {
      const s = repo.get('scenes', f.sceneId);
      await M.saveRevision(repo, s.id, 'Before replacing “' + String(term).slice(0, 40) + '”', true);
      const text = s.text.replace(M.pattern(term, opts), () => replacement);
      await patch(repo, 'scenes', s.id, (x) => { x.text = text; x.wordCount = AOF.countWords(text); });
      n += f.count;
    }
    return { replaced: n, scenes: found.length };
  };

  // ---------- assembly and export ----------
  M.assemble = function (repo, pid, format) {
    const p = repo.get('projects', pid);
    const md = format === 'md';
    const parts = [md ? '# ' + p.title : p.title.toUpperCase(), ''];
    M.chapters(repo, pid).forEach((c, ci) => {
      parts.push(md ? '## ' + c.title : 'Chapter ' + (ci + 1) + ': ' + c.title, '');
      M.scenes(repo, pid, c.id).forEach((s, si) => {
        if (si > 0) parts.push(md ? '* * *' : '*', '');
        if (md) parts.push('### ' + s.title, '');
        parts.push((s.text || '').trim(), '');
      });
    });
    return parts.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
  };
  M.sceneText = (s, format) => (format === 'md' ? '## ' + s.title + '\n\n' : s.title + '\n\n') + (s.text || '').trim() + '\n';
  M.filename = (title, ext) => (String(title || 'untitled').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50) || 'untitled') + '.' + ext;

  // Phase 4: Shunn-style Standard Manuscript Submission Format (.rtf — opens cleanly in Word, Pages, Docs, Scrivener)
  function rtfEsc(s) {
    return String(s || '').replace(/\\/g, '\\\\').replace(/\{/g, '\\{').replace(/\}/g, '\\}')
      .replace(/[\u0080-\uffff]/g, (ch) => '\\u' + ch.charCodeAt(0) + '?');
  }
  M.toSubmissionRtf = function (repo, pid, opts) {
    opts = opts || {};
    const p = repo.get('projects', pid) || { title: 'Untitled' };
    const cnt = M.counts(repo, pid);
    const approx = Math.max(100, Math.round(cnt.words / 100) * 100);
    const author = String(opts.author || 'Author Name').trim();
    const shortTitle = String(p.title || 'UNTITLED').toUpperCase().slice(0, 32);
    const out = [
      '{\\rtf1\\ansi\\deff0{\\fonttbl{\\f0\\fmodern\\fcharset0 Courier New;}{\\f1\\froman\\fcharset0 Times New Roman;}}',
      '\\margl1440\\margr1440\\margt1440\\margb1440\\f0\\fs24\\sl480\\slmult1',
      '{\\header \\pard\\qr\\f0\\fs24 ' + rtfEsc(author.split(/\s+/).slice(-1)[0] || 'Author') + ' / ' + rtfEsc(shortTitle) + ' / {\\field{\\*\\fldinst PAGE}}\\par}',
      '\\pard\\ql ' + rtfEsc(author) + '\\line ' + rtfEsc(opts.contact || 'Email / Contact') + '\\par',
      '\\pard\\qr Approx. ' + approx.toLocaleString() + ' words\\par\\par\\par\\par\\par',
      '\\pard\\qc\\b ' + rtfEsc(p.title.toUpperCase()) + '\\b0\\line by ' + rtfEsc(author) + '\\par\\page'
    ];
    M.chapters(repo, pid).forEach((c, ci) => {
      if (ci > 0) out.push('\\page');
      out.push('\\pard\\qc\\par\\par\\b ' + rtfEsc(c.title.toUpperCase()) + '\\b0\\par\\par');
      M.scenes(repo, pid, c.id).forEach((s, si) => {
        if (si > 0) out.push('\\pard\\qc #\\par');
        const paras = String(s.text || '').split(/\n{2,}/).map((x) => x.trim()).filter(Boolean);
        if (!paras.length) out.push('\\pard\\fi720 [Scene draft pending: ' + rtfEsc(s.title) + ']\\par');
        paras.forEach((para) => {
          out.push('\\pard\\fi720 ' + rtfEsc(para.replace(/\n/g, ' ')) + '\\par');
        });
      });
    });
    out.push('\\par\\pard\\qc ###\\par\\pard\\qc END\\par}');
    return out.join('\n');
  };

  // Phase 4: Clean ePub/Reader-Ready XHTML Manuscript
  function xmlEsc(s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  M.toCleanXhtml = function (repo, pid) {
    const p = repo.get('projects', pid) || { title: 'Untitled' };
    const body = M.chapters(repo, pid).map((c) => {
      const scHtml = M.scenes(repo, pid, c.id).map((s, si) => {
        const sep = si > 0 ? '    <p class="scene-break" aria-hidden="true">* * *</p>\n' : '';
        const paras = String(s.text || '').split(/\n{2,}/).map((x) => x.trim()).filter(Boolean)
          .map((para) => '    <p>' + xmlEsc(para).replace(/\n/g, '<br/>') + '</p>').join('\n');
        return sep + '    <section class="scene" data-title="' + xmlEsc(s.title) + '">\n' + (paras || '      <p><em>[Draft pending]</em></p>') + '\n    </section>';
      }).join('\n');
      return '  <section class="chapter">\n    <h2>' + xmlEsc(c.title) + '</h2>\n' + scHtml + '\n  </section>';
    }).join('\n');
    return '<?xml version="1.0" encoding="utf-8"?>\n<!DOCTYPE html>\n<html xmlns="http://www.w3.org/1999/xhtml" lang="en">\n<head>\n  <meta charset="utf-8"/>\n  <title>' + xmlEsc(p.title) + '</title>\n  <style>body{font-family:Georgia,serif;max-width:38em;margin:2.5em auto;padding:0 1.2em;line-height:1.7;color:#1b1715}h1,h2{text-align:center;font-weight:600;letter-spacing:.05em}h2{margin-top:3em;page-break-before:always}p{text-indent:1.5em;margin:0 0 .4em}section.scene>p:first-of-type{text-indent:0}.scene-break{text-align:center;text-indent:0;margin:1.5em 0;letter-spacing:.35em}</style>\n</head>\n<body>\n  <h1>' + xmlEsc(p.title) + '</h1>\n' + (p.logline ? '  <p style="text-align:center;text-indent:0;font-style:italic;margin-bottom:2em">' + xmlEsc(p.logline) + '</p>\n' : '') + body + '\n</body>\n</html>\n';
  };

  // ---------- fragments ----------
  F.STATUS = { candidate: 'Candidate', approved: 'Approved', rejected: 'Rejected' };
  F.ORIGIN = { author: 'Written by you', scaffold: 'Written with a scaffold', wildcard: 'From a wildcard', 'ai-import': 'Pasted back from your AI chat' };
  F.list = (repo, pid) => repo.list('fragments').filter((f) => f.projectId === pid).sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
  F.add = async (repo, pid, data) => {
    const text = String(data.text || '').trim();
    if (!text) throw err('empty', 'Write something first.');
    return repo.save('fragments', { id: AOF.newId('frg'), type: 'fragment', projectId: pid, kind: data.kind || 'other', text, status: 'candidate', origin: data.origin || 'author', level: data.level || null, note: data.note || '', insertedSceneId: null, insertedAt: null });
  };
  F.setStatus = (repo, id, status) => patch(repo, 'fragments', id, (f) => { f.status = status; });
  F.edit = (repo, id, text) => patch(repo, 'fragments', id, (f) => {
    const t = String(text || '').trim();
    if (!t) throw err('empty', 'A fragment needs some text.');
    f.text = t;
  });

  // Split into sentences, keeping punctuation and closing quotes. Paragraph breaks become their own boundaries.
  F.sentences = function (text) {
    const out = [];
    String(text || '').split(/\n\s*\n/).forEach((para, pi) => {
      const re = /[^.!?…]+(?:[.!?…]+["'”’)\]]*|$)/g;
      const bits = (para.match(re) || []).map((s) => s.trim()).filter(Boolean);
      bits.forEach((s, i) => out.push({ text: s, para: pi, first: i === 0 }));
    });
    return out;
  };

  // Insert an approved fragment (or chosen sentences of it) at the start or end of a scene.
  F.insert = async function (repo, fragId, sceneId, opts) {
    opts = opts || {};
    const f = repo.get('fragments', fragId);
    if (!f) throw err('missing', 'That fragment no longer exists.');
    if (f.status !== 'approved') throw err('unapproved', 'Approve the fragment before putting it into the manuscript.');
    const s = repo.get('scenes', sceneId);
    if (!s) throw err('missing', 'Choose a scene.');
    const all = F.sentences(f.text);
    const pick = opts.sentences ? all.filter((_, i) => opts.sentences.includes(i)) : all;
    if (!pick.length) throw err('empty', 'Choose at least one sentence.');
    let chunk = '';
    pick.forEach((x, i) => { chunk += (i === 0 ? '' : x.para !== pick[i - 1].para ? '\n\n' : ' ') + x.text; });
    if ((s.text || '').trim()) await M.saveRevision(repo, s.id, 'Before inserting a fragment', true);
    const base = (s.text || '').replace(/\s+$/, '');
    const text = !base ? chunk : opts.position === 'start' ? chunk + '\n\n' + (s.text || '').replace(/^\s+/, '') : base + '\n\n' + chunk;
    await patch(repo, 'scenes', s.id, (x) => { x.text = text; x.wordCount = AOF.countWords(text); });
    return patch(repo, 'fragments', fragId, (x) => { x.insertedSceneId = s.id; x.insertedAt = AOF.now(); });
  };
})(typeof window !== 'undefined' ? window : globalThis);
