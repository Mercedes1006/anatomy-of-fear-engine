/* IndexedDbAdapter: keeps records in this browser only. One object store keyed "collection/id". */
(function (g) {
  'use strict';
  const AOF = g.AOF;
  const DB_NAME = 'anatomy-of-fear', STORE = 'records';

  function req(r) { return new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); }

  AOF.IndexedDbAdapter = function (idb) {
    idb = idb || (typeof indexedDB !== 'undefined' ? indexedDB : null);
    let db = null;
    function tx(mode) { return db.transaction(STORE, mode).objectStore(STORE); }
    return {
      kind: 'indexeddb',
      label: 'This browser only (not shared with your other devices)',
      describe: () => ({ kind: 'indexeddb', persistent: true, syncs: false }),
      init: async function () {
        if (!idb) throw new Error('IndexedDB is not available here.');
        const open = idb.open(DB_NAME, 1);
        open.onupgradeneeded = () => {
          const s = open.result.createObjectStore(STORE, { keyPath: 'k' });
          s.createIndex('c', 'c', { unique: false });
        };
        db = await req(open);
        try { if (g.navigator && navigator.storage && navigator.storage.persist) await navigator.storage.persist(); } catch (e) { /* optional */ }
        return true;
      },
      loadAll: async function (c) {
        const rows = await req(tx('readonly').index('c').getAll(c));
        return { records: rows.map((row) => row.v), confirmed: true };
      },
      put: async function (c, r) { await req(tx('readwrite').put({ k: c + '/' + r.id, c: c, v: AOF.clone(r) })); },
      remove: async function (c, id) { await req(tx('readwrite').delete(c + '/' + id)); }
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
