// Carnet : tout reste sur le téléphone (IndexedDB).
let db;
const open = () => db ??= new Promise((ok, ko) => {
  const r = indexedDB.open("sentiers-insolites", 1);
  r.onupgradeneeded = () => r.result.createObjectStore("carnet", { keyPath: "id" });
  r.onsuccess = () => ok(r.result);
  r.onerror = () => { db = null; ko(r.error); };
});
const run = async (mode, action) => {
  const base = await open();
  return new Promise((ok, ko) => {
    const t = base.transaction("carnet", mode), q = action(t.objectStore("carnet"));
    t.oncomplete = () => ok(q.result); t.onerror = t.onabort = () => ko(t.error);
  });
};
export const all = async () => (await run("readonly", s => s.getAll())).sort((a, b) => b.created - a.created);
export const save = item => run("readwrite", s => s.put({ created: Date.now(), ...item }));
export const remove = id => run("readwrite", s => s.delete(id));
