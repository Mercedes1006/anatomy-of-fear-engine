/* ClaudeDbAdapter: saves to the owner's Claude account through the artifact "db" capability.
   Layout: data/users/<uid>/<collection> (document) / r (subcollection) / <recordId> (document).
   The data/users/<uid> subtree is private to the signed-in viewer. */
(function (g) {
  'use strict';
  const AOF = g.AOF;

  AOF.ClaudeDbAdapter = function (db, uid, opts) {
    opts = opts || {};
    const CONFIRM_MS = opts.confirmMs || 10000;
    const queues = new Map(); // one write at a time per document
    const coll = (c) => db.doc('data/users/' + uid + '/' + c).collection('r');

    function friendly(e) {
      const code = e && e.code;
      if (code === 'quota_exceeded') return 'Your Claude storage for this app is full. Export a backup, then empty the recycle bin.';
      if (code === 'revoked' || code === 'not_granted' || code === 'capability_disabled') return 'This page lost its connection to your Claude account. Reopen the page.';
      if (code === 'resource_exhausted') return 'Too many saves at once. Wait a moment and try again.';
      return 'Saving to your Claude account failed (' + (code || 'unknown') + ').';
    }

    async function withRetry(fn) {
      try { return await fn(); }
      catch (e) {
        if (e && e.code === 'unavailable') {
          await new Promise((r) => setTimeout(r, 400 + Math.random() * 800));
          return await fn();
        }
        throw e;
      }
    }

    function enqueue(key, fn) {
      const prev = queues.get(key) || Promise.resolve();
      const next = prev.catch(() => {}).then(() => withRetry(fn));
      queues.set(key, next);
      next.finally(() => { if (queues.get(key) === next) queues.delete(key); }).catch(() => {});
      return next.catch((e) => { const err = new Error(friendly(e)); err.code = e && e.code; throw err; });
    }

    return {
      kind: 'claude',
      label: 'Your Claude account (the same projects on every device you sign in with)',
      describe: () => ({ kind: 'claude', persistent: true, syncs: true }),
      init: async () => true,
      // Waits for a snapshot the store has confirmed (fromCache false). After CONFIRM_MS it returns
      // whatever it has with confirmed:false, so the app can warn instead of assuming "empty".
      loadAll: function (c) {
        return new Promise((resolve, reject) => {
          let last = null, done = false, unsub = null;
          const finish = (confirmed) => {
            if (done) return; done = true; clearTimeout(timer);
            if (unsub) unsub();
            resolve({ records: last ? last.docs.map((d) => AOF.clone(d.data())) : [], confirmed });
          };
          const timer = setTimeout(() => finish(false), CONFIRM_MS);
          unsub = coll(c).onSnapshot((snap) => {
            last = snap;
            if (!snap.metadata.fromCache) finish(true);
          }, (e) => {
            if (done) return; done = true; clearTimeout(timer);
            const err = new Error(friendly(e)); err.code = e && e.code; reject(err);
          });
          if (done && unsub) unsub();
        });
      },
      put: (c, r) => enqueue(c + '/' + r.id, () => coll(c).doc(r.id).set(AOF.clone(r))),
      remove: (c, id) => enqueue(c + '/' + id, () => coll(c).doc(id).delete())
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
