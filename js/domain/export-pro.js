/* Version 5.0 Track 5: Pure-JS In-Browser Native .epub (EPUB 3.0) & .docx (OOXML Word) Exporters.
   Zero external libraries, 100% offline. Uses an RFC-1951/PKZIP Store ZIP builder with IEEE CRC-32. */
(function (root) {
  'use strict';
  const AOF = root.AOF = root.AOF || {};
  const EP = AOF.ExportPro = {};

  // ---------- IEEE 802.3 CRC-32 ----------
  const CRC_TABLE = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    CRC_TABLE[i] = c >>> 0;
  }
  function crc32(bytes) {
    let c = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }

  function utf8(str) {
    if (typeof TextEncoder !== 'undefined') return new TextEncoder().encode(String(str));
    const s = unescape(encodeURIComponent(String(str)));
    const a = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i);
    return a;
  }

  function u16(v) { return [v & 0xff, (v >>> 8) & 0xff]; }
  function u32(v) { return [v & 0xff, (v >>> 8) & 0xff, (v >>> 16) & 0xff, (v >>> 24) & 0xff]; }

  // Build valid PKZIP (Store / compression method 0 — strictly compliant with EPUB mimetype & OOXML DOCX)
  EP.buildZip = function (files) {
    const locals = [];
    const centrals = [];
    let offset = 0;

    for (const f of files) {
      const nameBytes = utf8(f.name);
      const dataBytes = f.data instanceof Uint8Array ? f.data : utf8(f.data);
      const crc = crc32(dataBytes);
      const size = dataBytes.length;

      const localHdr = new Uint8Array([
        0x50, 0x4b, 0x03, 0x04, // Local file header signature
        20, 0,                  // Version needed 2.0
        0, 0,                   // Flags
        0, 0,                   // Method: Store (0)
        0, 0, 0, 0,             // Mod time/date
        ...u32(crc),
        ...u32(size),
        ...u32(size),
        ...u16(nameBytes.length),
        0, 0                    // Extra field length
      ]);
      locals.push(localHdr, nameBytes, dataBytes);

      const centralHdr = new Uint8Array([
        0x50, 0x4b, 0x01, 0x02, // Central file header signature
        20, 0, 20, 0,           // Version made by / needed
        0, 0,                   // Flags
        0, 0,                   // Method: Store (0)
        0, 0, 0, 0,             // Time/date
        ...u32(crc),
        ...u32(size),
        ...u32(size),
        ...u16(nameBytes.length),
        0, 0, 0, 0, 0, 0,       // Extra, comment, disk start
        0, 0, 0, 0, 0, 0,       // Internal/external attrs
        ...u32(offset)
      ]);
      centrals.push(centralHdr, nameBytes);
      offset += localHdr.length + nameBytes.length + size;
    }

    const centralSize = centrals.reduce((n, b) => n + b.length, 0);
    const eocd = new Uint8Array([
      0x50, 0x4b, 0x05, 0x06,   // End of central directory signature
      0, 0, 0, 0,               // Disk numbers
      ...u16(files.length),
      ...u16(files.length),
      ...u32(centralSize),
      ...u32(offset),
      0, 0                      // Comment length
    ]);

    const total = offset + centralSize + eocd.length;
    const out = new Uint8Array(total);
    let pos = 0;
    for (const part of locals.concat(centrals, [eocd])) {
      out.set(part, pos);
      pos += part.length;
    }
    return out;
  };

  function xmlEsc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function slug(s) {
    return String(s || 'manuscript').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50) || 'manuscript';
  }

  // ---------- 1. Native EPUB 3.0 E-Book Packager (.epub) ----------
  EP.buildEpubBytes = function (repo, pid, opts) {
    opts = opts || {};
    const p = repo.get('projects', pid) || { title: 'Untitled' };
    const author = String(opts.author || 'Author').trim();
    const chs = AOF.M ? AOF.M.chapters(repo, pid) : [];
    const uid = 'urn:uuid:aof-' + (p.id || 'book');
    const mod = new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');

    const css = 'body{font-family:Georgia,serif;line-height:1.65;margin:1.2em}h1,h2{text-align:center;font-weight:600;letter-spacing:.05em}h2{margin:2em 0 1em}p{text-indent:1.4em;margin:0 0 .35em}p.first,p.break,p.sub{text-indent:0}p.break{text-align:center;margin:1.4em 0;letter-spacing:.35em}p.sub{text-align:center;font-style:italic;color:#555}';

    const titleXhtml = '<?xml version="1.0" encoding="utf-8"?>\n<!DOCTYPE html>\n<html xmlns="http://www.w3.org/1999/xhtml" lang="en"><head><meta charset="utf-8"/><title>' + xmlEsc(p.title) + '</title><link rel="stylesheet" href="style.css"/></head><body><h1>' + xmlEsc(p.title) + '</h1><p class="sub">by ' + xmlEsc(author) + '</p>' + (p.logline ? '<p class="sub">' + xmlEsc(p.logline) + '</p>' : '') + '</body></html>';

    const chapterFiles = chs.map((c, idx) => {
      const num = String(idx + 1).padStart(2, '0');
      const scs = AOF.M.scenes(repo, pid, c.id);
      const body = scs.map((s, si) => {
        const sep = si > 0 ? '<p class="break">* * *</p>' : '';
        const paras = String(s.text || '').split(/\n{2,}/).map((x) => x.trim()).filter(Boolean);
        if (!paras.length) return sep + '<p class="first"><em>[' + xmlEsc(s.title) + ' — draft pending]</em></p>';
        return sep + paras.map((para, pi) => '<p' + (pi === 0 ? ' class="first"' : '') + '>' + xmlEsc(para).replace(/\n/g, '<br/>') + '</p>').join('\n');
      }).join('\n');
      return {
        id: 'ch' + num,
        href: 'ch-' + num + '.xhtml',
        title: c.title,
        xhtml: '<?xml version="1.0" encoding="utf-8"?>\n<!DOCTYPE html>\n<html xmlns="http://www.w3.org/1999/xhtml" lang="en"><head><meta charset="utf-8"/><title>' + xmlEsc(c.title) + '</title><link rel="stylesheet" href="style.css"/></head><body><h2>' + xmlEsc(c.title) + '</h2>\n' + body + '\n</body></html>'
      };
    });

    const navItems = ['<li><a href="title.xhtml">Title Page</a></li>']
      .concat(chapterFiles.map((c) => '<li><a href="' + c.href + '">' + xmlEsc(c.title) + '</a></li>')).join('\n      ');
    const navXhtml = '<?xml version="1.0" encoding="utf-8"?>\n<!DOCTYPE html>\n<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" lang="en"><head><meta charset="utf-8"/><title>Contents</title><link rel="stylesheet" href="style.css"/></head><body><nav epub:type="toc" id="toc"><h2>Contents</h2><ol>\n      ' + navItems + '\n    </ol></nav></body></html>';

    const manifestItems = [
      '<item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>',
      '<item id="css" href="style.css" media-type="text/css"/>',
      '<item id="title" href="title.xhtml" media-type="application/xhtml+xml"/>'
    ].concat(chapterFiles.map((c) => '<item id="' + c.id + '" href="' + c.href + '" media-type="application/xhtml+xml"/>')).join('\n    ');

    const spineItems = ['<itemref idref="title"/>']
      .concat(chapterFiles.map((c) => '<itemref idref="' + c.id + '"/>')).join('\n    ');

    const opf = '<?xml version="1.0" encoding="utf-8"?>\n<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="pub-id">\n  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">\n    <dc:identifier id="pub-id">' + xmlEsc(uid) + '</dc:identifier>\n    <dc:title>' + xmlEsc(p.title) + '</dc:title>\n    <dc:creator>' + xmlEsc(author) + '</dc:creator>\n    <dc:language>en</dc:language>\n    <meta property="dcterms:modified">' + mod + '</meta>\n  </metadata>\n  <manifest>\n    ' + manifestItems + '\n  </manifest>\n  <spine>\n    ' + spineItems + '\n  </spine>\n</package>';

    const containerXml = '<?xml version="1.0" encoding="utf-8"?>\n<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>';

    const files = [
      { name: 'mimetype', data: 'application/epub+zip' },
      { name: 'META-INF/container.xml', data: containerXml },
      { name: 'OEBPS/content.opf', data: opf },
      { name: 'OEBPS/nav.xhtml', data: navXhtml },
      { name: 'OEBPS/style.css', data: css },
      { name: 'OEBPS/title.xhtml', data: titleXhtml }
    ].concat(chapterFiles.map((c) => ({ name: 'OEBPS/' + c.href, data: c.xhtml })));

    return { filename: slug(p.title) + '.epub', bytes: EP.buildZip(files), mime: 'application/epub+zip' };
  };

  // ---------- 2. Native Microsoft Word OOXML Packager (.docx) ----------
  EP.buildDocxBytes = function (repo, pid, opts) {
    opts = opts || {};
    const p = repo.get('projects', pid) || { title: 'Untitled' };
    const author = String(opts.author || 'Author').trim();
    const chs = AOF.M ? AOF.M.chapters(repo, pid) : [];

    const pXml = (text, style, optsP) => {
      optsP = optsP || {};
      const pPr = [];
      if (style) pPr.push('<w:pStyle w:val="' + style + '"/>');
      if (optsP.center) pPr.push('<w:jc w:val="center"/>');
      if (optsP.pageBreak) pPr.push('<w:pageBreakBefore/>');
      if (optsP.indent) pPr.push('<w:ind w:firstLine="720"/>');
      pPr.push('<w:spacing w:line="480" w:lineRule="auto"/>');
      return '<w:p><w:pPr>' + pPr.join('') + '</w:pPr><w:r><w:t xml:space="preserve">' + xmlEsc(text) + '</w:t></w:r></w:p>';
    };

    const bodyParts = [
      pXml(p.title.toUpperCase(), 'Title', { center: true }),
      pXml('by ' + author, 'Normal', { center: true })
    ];
    if (p.logline) bodyParts.push(pXml(p.logline, 'Normal', { center: true }));

    chs.forEach((c) => {
      bodyParts.push(pXml(c.title, 'Heading1', { center: true, pageBreak: true }));
      const scs = AOF.M.scenes(repo, pid, c.id);
      scs.forEach((s, si) => {
        if (si > 0) bodyParts.push(pXml('#', 'Normal', { center: true }));
        const paras = String(s.text || '').split(/\n{2,}/).map((x) => x.trim()).filter(Boolean);
        if (!paras.length) bodyParts.push(pXml('[' + s.title + ' — draft pending]', 'Normal', { indent: true }));
        paras.forEach((para) => bodyParts.push(pXml(para.replace(/\n/g, ' '), 'Normal', { indent: true })));
      });
    });
    bodyParts.push(pXml('###', 'Normal', { center: true }));

    const documentXml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>' + bodyParts.join('') + '<w:sectPr><w:pgSz w:w="12240" w:h="15840"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440"/></w:sectPr></w:body></w:document>';
    const stylesXml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/><w:sz w:val="24"/></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Title"><w:name w:val="Title"/><w:rPr><w:b/><w:sz w:val="36"/></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:rPr><w:b/><w:sz w:val="28"/></w:rPr></w:style></w:styles>';
    const contentTypes = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>';
    const rootRels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>';
    const docRels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>';

    const files = [
      { name: '[Content_Types].xml', data: contentTypes },
      { name: '_rels/.rels', data: rootRels },
      { name: 'word/_rels/document.xml.rels', data: docRels },
      { name: 'word/styles.xml', data: stylesXml },
      { name: 'word/document.xml', data: documentXml }
    ];

    return {
      filename: slug(p.title) + '.docx',
      bytes: EP.buildZip(files),
      mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    };
  };

  EP.downloadBinary = function (filename, bytes, mime) {
    const blob = new Blob([bytes], { type: mime || 'application/octet-stream' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  };
})(typeof window !== 'undefined' ? window : globalThis);
