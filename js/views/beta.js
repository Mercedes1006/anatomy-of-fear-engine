/* Version 5.0 Track 3: Full-Book Diagnostics & Beta-Reader Studio (V.beta).
   I. Planned vs. Drafted Full-Book Dread Overlay (SVG comparing 7-Beat Blueprint against live Microscope prose tension)
   II. Zero-Cost Single-File Beta-Reader Edition (.html) exporter + Margin Feedback (.json) importer & resolver. */
(function (root) {
  'use strict';
  const AOF = root.AOF, UI = AOF.UI, h = UI.h, V = AOF.VIEWS;
  const app = () => AOF.app;
  const repo = () => app().repo;

  function svgEl(tag, attrs, kids) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    if (attrs) Object.keys(attrs).forEach((k) => { if (attrs[k] != null) el.setAttribute(k, String(attrs[k])); });
    const list = Array.isArray(kids) ? kids : (kids != null ? [kids] : []);
    list.forEach((c) => { if (c != null) el.append(typeof c === 'string' ? document.createTextNode(c) : c); });
    return el;
  }

  function escHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // Build a gorgeous, 100% self-contained Read-Only Beta-Reader Edition (.html) where beta readers
  // can click any paragraph to tag reactions (Chilled / Confused / Lost Tension / Love This / Continuity)
  // and export a tiny .json feedback file to send back to the author.
  AOF.buildBetaReaderHtml = function (R, pid, opts) {
    opts = opts || {};
    const p = R.get('projects', pid) || { title: 'Untitled' };
    const chs = AOF.M ? AOF.M.chapters(R, pid) : [];
    const author = String(opts.author || 'Author').trim();
    const sections = chs.map((c) => {
      const scs = AOF.M.scenes(R, pid, c.id);
      const scHtml = scs.map((s) => {
        const paras = String(s.text || '').split(/\n{2,}/).map((x) => x.trim()).filter(Boolean);
        const pHtml = paras.length
          ? paras.map((para, pi) => '<p class="para" data-sid="' + escHtml(s.id) + '" data-stitle="' + escHtml(s.title) + '" data-pidx="' + pi + '">' + escHtml(para).replace(/\n/g, '<br>') + '</p>').join('\n')
          : '<p class="empty-sc">[Scene draft pending: ' + escHtml(s.title) + ']</p>';
        return '<article class="scene"><h3>' + escHtml(s.title) + '</h3>' + pHtml + '</article>';
      }).join('\n');
      return '<section class="chapter"><h2>' + escHtml(c.title) + '</h2>' + scHtml + '</section>';
    }).join('\n');

    return '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>' + escHtml(p.title) + ' — Beta Reader Edition</title>\n<style>' +
      ':root{--bg:#130d1d;--panel:#1d152b;--ink:#ede4d6;--muted:#ae9fb3;--rule:#3c2e4f;--ox:#cfa54e;--bad:#e07a72}' +
      'body.light{--bg:#f6f2eb;--panel:#ffffff;--ink:#1b1715;--muted:#5c534a;--rule:#d8cfc2;--ox:#7c2d12;--bad:#8f1f1b}' +
      '*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:18px/1.75 Georgia,serif}' +
      'header{position:sticky;top:0;background:var(--panel);border-bottom:1px solid var(--rule);padding:12px 18px;display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;z-index:10}' +
      'main{max-width:44rem;margin:0 auto;padding:30px 18px 90px}h1,h2,h3{font-weight:600;color:var(--ox)}h1{margin:0 0 6px}h2{margin:2.2em 0 .6em;border-bottom:1px solid var(--rule);padding-bottom:6px}' +
      '.para{padding:6px 10px;margin:0 -10px .9em;border-left:3px solid transparent;border-radius:2px;cursor:pointer;transition:background .15s,border-color .15s}' +
      '.para:hover{background:rgba(207,165,78,.08);border-left-color:var(--ox)}.para.noted{border-left-color:var(--bad);background:rgba(224,122,114,.09)}' +
      '.note-tag{display:inline-block;font:600 12px/1.2 sans-serif;padding:2px 7px;border-radius:99px;border:1px solid var(--ox);color:var(--ox);margin:0 6px 4px 0}' +
      'button,select,textarea,input{font:15px/1.4 sans-serif;padding:7px 12px;border:1px solid var(--rule);background:var(--panel);color:var(--ink);border-radius:3px}' +
      'button.primary{background:var(--ox);color:#130d1d;border-color:var(--ox);font-weight:700;cursor:pointer}button{cursor:pointer}' +
      '.modal{position:fixed;inset:0;background:rgba(0,0,0,.65);display:none;align-items:center;justify-content:center;padding:16px;z-index:30}.modal.open{display:flex}' +
      '.box{background:var(--panel);border:1px solid var(--ox);max-width:480px;width:100%;padding:18px;border-radius:4px}' +
      '.note-preview{font:14px/1.4 sans-serif;color:var(--muted);margin:-6px 0 14px;padding-left:10px}' +
      '</style>\n</head>\n<body>\n<header>' +
      '<div><strong>' + escHtml(p.title) + '</strong> <span style="opacity:.7;font:13px sans-serif">· Beta Reader Edition by ' + escHtml(author) + '</span></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><input id="reader" placeholder="Your name" style="width:130px"><button type="button" onclick="document.body.classList.toggle(\'light\')">Light/Dark</button><button type="button" class="primary" onclick="exportNotes()">Export Feedback (<span id="cnt">0</span>)</button></div>' +
      '</header>\n<main>' +
      '<h1>' + escHtml(p.title) + '</h1>' +
      '<p style="color:var(--muted);font:15px/1.5 sans-serif;margin-bottom:28px">Tap or click any paragraph below to leave a reaction (Chilled, Confused, Lost Tension, Love This, or Continuity). When finished, click <strong>Export Feedback</strong> and send the tiny .json file back to the author.</p>' +
      sections +
      '</main>\n<div id="m" class="modal"><div class="box"><h3 style="margin-top:0">Add Margin Reaction</h3><p id="snip" style="font-size:14px;color:var(--muted)"></p>' +
      '<div style="margin-bottom:10px"><label style="font:600 13px sans-serif;display:block;margin-bottom:4px">Reaction</label><select id="tag" style="width:100%"><option value="chilled">Chilled / Creepy</option><option value="love">Love This Line</option><option value="confused">Confused</option><option value="slow">Lost Tension / Slow</option><option value="continuity">Continuity Question</option></select></div>' +
      '<div style="margin-bottom:12px"><label style="font:600 13px sans-serif;display:block;margin-bottom:4px">Comment (optional)</label><textarea id="cmt" rows="3" style="width:100%" placeholder="What hit—or pulled you out?"></textarea></div>' +
      '<div style="display:flex;gap:8px;justify-content:flex-end"><button type="button" onclick="closeM()">Cancel</button><button type="button" class="primary" onclick="saveNote()">Save Reaction</button></div></div></div>\n' +
      '<script>\n' +
      'var PID=' + JSON.stringify(pid) + ',TITLE=' + JSON.stringify(p.title) + ',NOTES=[],CUR=null;\n' +
      'document.querySelectorAll(".para").forEach(function(el){el.addEventListener("click",function(){CUR=el;document.getElementById("snip").textContent="“"+el.textContent.slice(0,110)+(el.textContent.length>110?"…":"")+"”";document.getElementById("cmt").value="";document.getElementById("m").classList.add("open");});});\n' +
      'function closeM(){document.getElementById("m").classList.remove("open");CUR=null;}\n' +
      'function saveNote(){if(!CUR)return;var n={id:"bn-"+Date.now()+"-"+Math.random().toString(36).slice(2,6),sceneId:CUR.dataset.sid,sceneTitle:CUR.dataset.stitle,paraIdx:Number(CUR.dataset.pidx),snippet:CUR.textContent.slice(0,110),tag:document.getElementById("tag").value,comment:document.getElementById("cmt").value.trim(),reader:document.getElementById("reader").value.trim()||"Beta Reader",at:new Date().toISOString()};NOTES.push(n);CUR.classList.add("noted");var div=document.createElement("div");div.className="note-preview";div.innerHTML="<span class=note-tag>"+n.tag.toUpperCase()+"</span>"+(n.comment||"Tagged");CUR.after(div);document.getElementById("cnt").textContent=NOTES.length;closeM();}\n' +
      'function exportNotes(){var payload={format:"aof-beta-feedback",version:1,projectId:PID,title:TITLE,reader:document.getElementById("reader").value.trim()||"Beta Reader",exportedAt:new Date().toISOString(),notes:NOTES};var blob=new Blob([JSON.stringify(payload,null,2)],{type:"application/json"});var u=URL.createObjectURL(blob);var a=document.createElement("a");a.href=u;a.download=TITLE.toLowerCase().replace(/[^a-z0-9]+/g,"-")+"-beta-feedback.json";document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(u);}\n' +
      '</script>\n</body>\n</html>';
  };

  function overlaySvg(plannedPts, actualPts) {
    const W = 700, H = 220, padL = 42, padR = 24, padT = 20, padB = 34;
    const iw = W - padL - padR, ih = H - padT - padB;
    const kids = [];
    [0, 50, 100].forEach((v) => {
      const y = padT + ih - (v / 100) * ih;
      kids.push(svgEl('line', { x1: padL, y1: y, x2: W - padR, y2: y, stroke: 'var(--rule)', 'stroke-dasharray': '3 4' }));
      kids.push(svgEl('text', { x: padL - 6, y: y + 4, 'text-anchor': 'end', fill: 'var(--muted)', 'font-size': 10 }, v + '%'));
    });

    // Planned 7-Beat curve (gold dashed)
    if (plannedPts.length > 1) {
      const pStr = plannedPts.map((pt, i) => {
        const x = padL + (i / (plannedPts.length - 1)) * iw;
        const y = padT + ih - (pt.val / 100) * ih;
        return x.toFixed(1) + ',' + y.toFixed(1);
      }).join(' ');
      kids.push(svgEl('polyline', { points: pStr, fill: 'none', stroke: 'var(--ox)', 'stroke-width': 2.4, 'stroke-dasharray': '6 4' }));
      plannedPts.forEach((pt, i) => {
        const x = padL + (i / (plannedPts.length - 1)) * iw;
        const y = padT + ih - (pt.val / 100) * ih;
        kids.push(svgEl('circle', { cx: x, cy: y, r: 4, fill: 'var(--ox)' }, [svgEl('title', null, 'Planned Beat ' + (i + 1) + ' (' + pt.label + '): ' + pt.val + '%')]));
      });
    }

    // Actual Drafted Scene Tension (crimson solid) + Word-count bars underneath
    if (actualPts.length) {
      const maxW = Math.max(200, ...actualPts.map((s) => s.words));
      const step = actualPts.length > 1 ? iw / (actualPts.length - 1) : 0;
      const barW = Math.max(8, Math.min(28, (iw / Math.max(1, actualPts.length)) * 0.45));
      actualPts.forEach((s, i) => {
        const x = actualPts.length > 1 ? padL + i * step : padL + iw / 2;
        const bh = Math.max(3, (s.words / maxW) * (ih * 0.32));
        kids.push(svgEl('rect', { x: (x - barW / 2).toFixed(1), y: (padT + ih - bh).toFixed(1), width: barW.toFixed(1), height: bh.toFixed(1), fill: 'var(--rule)', opacity: '0.55', rx: 2 }, [svgEl('title', null, s.title + ': ' + s.words + ' words')]));
        kids.push(svgEl('text', { x: x.toFixed(1), y: H - 10, 'text-anchor': 'middle', fill: 'var(--muted)', 'font-size': 10 }, 'S' + (i + 1)));
      });
      if (actualPts.length > 1) {
        const aStr = actualPts.map((s, i) => {
          const x = padL + i * step;
          const y = padT + ih - (s.tension / 100) * ih;
          return x.toFixed(1) + ',' + y.toFixed(1);
        }).join(' ');
        kids.push(svgEl('polyline', { points: aStr, fill: 'none', stroke: 'var(--bad)', 'stroke-width': 2.8 }));
      }
      actualPts.forEach((s, i) => {
        const x = actualPts.length > 1 ? padL + i * step : padL + iw / 2;
        const y = padT + ih - (s.tension / 100) * ih;
        kids.push(svgEl('circle', { cx: x, cy: y, r: 5, fill: 'var(--bad)' }, [svgEl('title', null, 'Drafted ' + s.title + ': Tension ' + s.tension + '% (' + s.words + 'w)')]));
      });
    }

    return h('div', { class: 'aof-svg-wrap' },
      svgEl('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'dread-svg', role: 'img', 'aria-label': 'Planned versus drafted full-book dread overlay' }, kids));
  }

  V.beta = function (main, pid) {
    const ctx = UI.openProject(main, pid, 'beta'); if (!ctx) return;
    const R = repo(), F = AOF.Forge;
    const fg = F.get(R, pid, ctx.bid);
    const scenes = AOF.M ? AOF.M.ordered(R, pid) : [];
    const beats = fg.dreadBeats || [];
    const betaNotes = Array.isArray(fg.betaNotes) ? fg.betaNotes : [];

    // Compute Planned vs Actual points
    const plannedPts = beats.map((b) => ({
      label: b.title || ('Beat ' + b.num),
      val: Math.min(100, Math.round(((Number(b.physical || 0) + Number(b.psych || 0) + Number(b.complicity || 0) + Number(b.cage || 0)) / 4) * 10))
    }));
    const actualPts = scenes.map((s) => {
      const rep = AOF.Microscope ? AOF.Microscope.analyze(s.text || '', { repo: R, pid, bid: ctx.bid }) : { scores: { overall: 0 }, senses: { activeChannels: 0 }, wordCount: s.wordCount || 0 };
      return { id: s.id, title: s.title, words: rep.wordCount, tension: rep.scores.overall, senses: rep.senses.activeChannels };
    });

    const warnings = [];
    const drafted = actualPts.filter((s) => s.words >= 40);
    const stubs = actualPts.filter((s) => s.words < 40);
    if (stubs.length) warnings.push(stubs.length + ' scene(s) are still un-drafted stubs (<40 words).');
    if (drafted.length >= 3) {
      const mid = drafted[Math.floor(drafted.length / 2)];
      if (mid.tension < 55) warnings.push('Possible sagging middle: “' + mid.title + '” scores ' + mid.tension + '% prose tension—try the Microscope or Mutation Chamber.');
      const last = drafted[drafted.length - 1], first = drafted[0];
      if (last.tension < first.tension) warnings.push('Climax tension dip: “' + last.title + '” (' + last.tension + '%) currently trails your opening scene (' + first.tension + '%).');
    }

    // Beta feedback importer
    const fileInp = h('input', { type: 'file', accept: '.json,application/json' });
    const pasteTa = h('textarea', { rows: 3, placeholder: 'Or paste a beta reader’s feedback JSON here…' });

    async function importFeedback() {
      let raw = pasteTa.value.trim();
      if (!raw && fileInp.files && fileInp.files[0]) raw = await fileInp.files[0].text();
      if (!raw) { UI.toast('Choose or paste a beta feedback .json file first.'); return; }
      try {
        const parsed = JSON.parse(raw);
        const incoming = Array.isArray(parsed.notes) ? parsed.notes : [];
        if (!incoming.length) { UI.toast('No notes found inside that feedback file.'); return; }
        const existingIds = new Set(betaNotes.map((n) => n.id));
        const merged = betaNotes.concat(incoming.filter((n) => !existingIds.has(n.id)));
        await F.save(R, pid, ctx.bid, { betaNotes: merged });
        UI.toast('Imported ' + (merged.length - betaNotes.length) + ' beta reader note(s)!');
        app().rerender();
      } catch (e) { UI.toast('Could not read feedback JSON: ' + e.message); }
    }

    const slug = ctx.p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'story';
    const openNotes = betaNotes.filter((n) => !n.resolved);

    UI.put(main,
      h('p', { class: 'specimen' }, 'Version 5.0 · Full-Book Diagnostics & Beta-Reader Studio'),
      h('p', { class: 'lede' }, 'Compare your planned 7-Beat Dread Blueprint against actual drafted prose tension across the entire book, and share a standalone Beta-Reader Edition with zero-cost margin feedback.'),

      h('h2', null, 'I. Planned vs. Drafted Full-Book Dread Overlay'),
      warnings.length
        ? h('div', { class: 'banner' }, h('strong', null, 'Book-Level Pacing Coach: '), warnings.join(' '))
        : h('div', { class: 'banner ok' }, drafted.length ? 'Drafted prose tension tracks cleanly with your planned escalation curve!' : 'Draft scenes in the Manuscript tab to see your live prose tension overlay climb alongside your planned blueprint.'),
      overlaySvg(plannedPts, actualPts),
      h('div', { class: 'row wrap', style: 'margin:6px 0 16px' },
        h('span', { class: 'hint' }, h('span', { style: 'display:inline-block;width:14px;height:3px;vertical-align:middle;margin-right:5px;background:var(--ox)' }), 'Planned 7-Beat Dread'),
        h('span', { class: 'hint' }, h('span', { style: 'display:inline-block;width:14px;height:3px;vertical-align:middle;margin-right:5px;background:var(--bad)' }), 'Actual Drafted Tension (Microscope)'),
        h('span', { class: 'hint' }, h('span', { style: 'display:inline-block;width:12px;height:8px;vertical-align:middle;margin-right:5px;background:var(--rule)' }), 'Scene Word Count')),
      actualPts.length ? h('div', { class: 'table-scroll' }, h('table', { class: 'ledger' },
        h('thead', null, h('tr', null, h('th', null, 'Scene'), h('th', null, 'Words'), h('th', null, 'Prose Tension'), h('th', null, 'Senses'), h('th', null, ''))),
        h('tbody', null, actualPts.map((s, i) => h('tr', null,
          h('td', null, h('strong', null, 'S' + (i + 1) + ' · ' + s.title)),
          h('td', null, s.words.toLocaleString()),
          h('td', null, s.words ? h('span', { class: 'badge ' + (s.tension >= 70 ? 'b-canon' : s.tension < 50 ? 'b-unresolved' : '') }, s.tension + '%') : h('span', { class: 'hint' }, 'Draft pending')),
          h('td', null, s.words ? s.senses + '/5' : '—'),
          h('td', null, h('div', { class: 'row' },
            h('button', { type: 'button', style: 'min-height:34px;padding:3px 9px', onclick: () => V.writeOpen && V.writeOpen(pid, s.id) }, 'Write'),
            h('button', { type: 'button', style: 'min-height:34px;padding:3px 9px', onclick: () => V.microscopeOpen && V.microscopeOpen(pid, s.id, (R.get('scenes', s.id) || {}).text || '') }, 'Microscope')))))))) : null,

      h('h2', { style: 'margin-top:32px' }, 'II. Zero-Cost Beta-Reader Edition & Margin Feedback'),
      h('section', { class: 'qcard' },
        h('h3', null, '1. Export Read-Only Beta-Reader Edition (.html)'),
        h('p', { class: 'hint' }, 'Generates one clean, self-contained HTML file you can email or text to beta readers. They click any paragraph to tag reactions (Chilled, Confused, Lost Tension, Love This) and export a tiny .json file back to you.'),
        h('button', { type: 'button', class: 'primary', onclick: () => {
          const htmlStr = AOF.buildBetaReaderHtml(R, pid, { author: 'Author' });
          app().saveText(slug + '-beta-reader.html', htmlStr, 'Beta-Reader Edition');
        } }, 'Download Beta-Reader Edition (.html)')),

      h('section', { class: 'qcard' },
        h('h3', null, '2. Import Beta Reader Feedback (.json)'),
        h('div', { class: 'field' }, h('label', null, 'Choose feedback .json file'), fileInp),
        h('div', { class: 'field' }, pasteTa),
        h('button', { type: 'button', class: 'primary', onclick: importFeedback }, 'Import Margin Notes')),

      h('h3', { style: 'margin-top:20px' }, 'Imported Beta Margin Notes (' + openNotes.length + ' open / ' + betaNotes.length + ' total)'),
      betaNotes.length ? betaNotes.map((n, idx) => h('div', { class: 'fact' + (n.resolved ? ' s-rejected' : ' s-canon'), style: 'margin-bottom:10px' },
        h('div', { class: 'row wrap', style: 'justify-content:space-between' },
          h('div', { class: 'row wrap' },
            h('span', { class: 'badge ' + (n.tag === 'confused' || n.tag === 'slow' || n.tag === 'continuity' ? 'b-unresolved' : 'b-canon') }, String(n.tag || 'note').toUpperCase()),
            h('strong', null, n.sceneTitle || 'Scene'),
            h('span', { class: 'hint' }, 'by ' + (n.reader || 'Beta Reader'))),
          h('div', { class: 'row' },
            n.sceneId ? h('button', { type: 'button', style: 'min-height:34px;padding:3px 9px', onclick: () => V.writeOpen && V.writeOpen(pid, n.sceneId) }, 'Open Scene') : null,
            h('button', { type: 'button', style: 'min-height:34px;padding:3px 9px', onclick: async () => {
              betaNotes[idx].resolved = !betaNotes[idx].resolved;
              await F.save(R, pid, ctx.bid, { betaNotes });
              app().rerender();
            } }, n.resolved ? 'Reopen' : 'Resolve'))),
        n.snippet ? h('blockquote', { class: 'q', style: 'margin:6px 0' }, '“' + n.snippet + '”') : null,
        n.comment ? h('p', { style: 'margin:4px 0 0' }, n.comment) : null))
        : h('div', { class: 'empty' }, 'No beta reader notes imported yet. Export a Beta-Reader Edition above and send it to a trusted reader!'));
  };
})(typeof window !== 'undefined' ? window : globalThis);
