/* Version 5.0 Track 5: Optional Zero-Cost Private GitHub Gist Cross-Device Sync (AOF.Sync).
   Stores your GitHub Personal Access Token (gist scope only) and private Gist ID strictly
   in this browser's localStorage—never touches any third-party server ($0 forever). */
(function (root) {
  'use strict';
  const AOF = root.AOF = root.AOF || {};
  const KEY = 'aof-gist-sync-v1';
  const FILE = 'anatomy-of-fear-sync.json';

  const Sync = AOF.Sync = {};

  Sync.load = function () {
    try {
      const raw = root.localStorage && root.localStorage.getItem(KEY);
      if (raw) return Object.assign({ token: '', gistId: '', lastSyncAt: null }, JSON.parse(raw));
    } catch (e) { /* ignore */ }
    return { token: '', gistId: '', lastSyncAt: null };
  };

  Sync.save = function (patch) {
    const next = Object.assign(Sync.load(), patch || {});
    try { if (root.localStorage) root.localStorage.setItem(KEY, JSON.stringify(next)); } catch (e) { /* ignore */ }
    return next;
  };

  Sync.clear = function () {
    try { if (root.localStorage) root.localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
  };

  Sync.push = async function (repo, opts) {
    opts = opts || {};
    const cfg = Sync.load();
    if (!cfg.token) throw new Error('Enter a GitHub Personal Access Token (with gist scope) first.');
    const backup = AOF.buildBackupAsync
      ? await AOF.buildBackupAsync(repo, { kind: 'all', excludeSnapshots: opts.excludeSnapshots !== false })
      : AOF.buildBackup(repo, { kind: 'all', excludeSnapshots: opts.excludeSnapshots !== false });
    const content = JSON.stringify(backup, null, 2);
    const url = cfg.gistId ? 'https://api.github.com/gists/' + encodeURIComponent(cfg.gistId) : 'https://api.github.com/gists';
    const method = cfg.gistId ? 'PATCH' : 'POST';
    const body = {
      description: 'The Anatomy of Fear Engine — Private Sync Backup (' + AOF.formatDate(AOF.now()) + ')',
      public: false,
      files: { [FILE]: { content } }
    };
    const res = await fetch(url, {
      method,
      headers: {
        'Authorization': 'Bearer ' + cfg.token,
        'Accept': 'application/vnd.github+json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(body)
    });
    if (!res.ok) {
      const txt = await res.text().catch(() => '');
      throw new Error('GitHub Gist push failed (HTTP ' + res.status + '). ' + txt.slice(0, 140));
    }
    const data = await res.json();
    const saved = Sync.save({ gistId: data.id || cfg.gistId, lastSyncAt: AOF.now() });
    return { gistId: saved.gistId, htmlUrl: data.html_url, bytes: content.length, updatedAt: saved.lastSyncAt };
  };

  Sync.pull = async function () {
    const cfg = Sync.load();
    if (!cfg.token || !cfg.gistId) throw new Error('Enter both your GitHub token and Private Gist ID to pull.');
    const res = await fetch('https://api.github.com/gists/' + encodeURIComponent(cfg.gistId), {
      headers: {
        'Authorization': 'Bearer ' + cfg.token,
        'Accept': 'application/vnd.github+json'
      }
    });
    if (!res.ok) throw new Error('GitHub Gist pull failed (HTTP ' + res.status + '). Check your token and Gist ID.');
    const data = await res.json();
    const entry = data.files && (data.files[FILE] || Object.values(data.files)[0]);
    if (!entry) throw new Error('No sync backup file found inside that Gist.');
    let content = entry.content;
    if (entry.truncated && entry.raw_url) {
      const r2 = await fetch(entry.raw_url);
      content = await r2.text();
    }
    const parsed = AOF.readBackup(content);
    if (!parsed.ok) throw new Error(parsed.error);
    return parsed;
  };
})(typeof window !== 'undefined' ? window : globalThis);
