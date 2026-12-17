/* MemoryAdapter: in-memory storage for tests and as a last resort. Nothing survives a reload. */
(function (g) {
  'use strict';
  const AOF = g.AOF;
  AOF.MemoryAdapter = function () {
    const data = new Map(); // coll -> Map(id -> record)
    const bucket = (c) => { if (!data.has(c)) data.set(c, new Map()); return data.get(c); };
    return {
      kind: 'memory',
      label: 'Temporary memory (nothing is kept after you close the page)',
      describe: () => ({ kind: 'memory', persistent: false, syncs: false }),
      init: async () => true,
      loadAll: async (c) => ({ records: Array.from(bucket(c).values()).map(AOF.clone), confirmed: true }),
      put: async (c, r) => { bucket(c).set(r.id, AOF.clone(r)); },
      remove: async (c, id) => { bucket(c).delete(id); },
      _dump: () => data
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
