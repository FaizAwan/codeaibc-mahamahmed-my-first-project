/* data.js — the ONLY file that talks to storage.
   Later this can be replaced with an API (fetch calls) without touching the screens. */
const Store = (function () {
  const PREFIX = "hms.v1.";
  const PROTECTED = ["admissions", "bills", "payments", "birthDeath", "subscriptions", "subPayments"];
  const READONLY = ["auditLog"];

  function read(mod) {
    try { return JSON.parse(localStorage.getItem(PREFIX + mod)) || []; }
    catch (e) { return []; }
  }
  function write(mod, arr) { localStorage.setItem(PREFIX + mod, JSON.stringify(arr)); }

  function nextId(mod) {
    const rows = read(mod);
    return rows.reduce((m, r) => Math.max(m, r.id || 0), 0) + 1;
  }

  function currentUser() {
    try { return (JSON.parse(localStorage.getItem("hms.user")) || {}).name || "demo user"; }
    catch (e) { return "demo user"; }
  }

  function audit(action, mod, id, detail) {
    const rows = read("auditLog");
    rows.unshift({
      id: nextId("auditLog"), time: new Date().toISOString(), user: currentUser(),
      action: action, module: mod, recordId: id || "-", detail: detail || ""
    });
    write("auditLog", rows.slice(0, 500));
  }

  /* list(mod, {q, sortBy, sortDir, page, perPage, filters:{field:value}}) */
  function list(mod, opts) {
    opts = opts || {};
    let rows = read(mod).slice();
    const q = (opts.q || "").trim().toLowerCase();
    if (q) rows = rows.filter(r => Object.values(r).some(v => String(v).toLowerCase().includes(q)));
    const f = opts.filters || {};
    Object.keys(f).forEach(k => { if (f[k]) rows = rows.filter(r => String(r[k]) === String(f[k])); });
    if (opts.sortBy) {
      const dir = opts.sortDir === "desc" ? -1 : 1;
      rows.sort((a, b) => {
        const x = a[opts.sortBy], y = b[opts.sortBy];
        if (typeof x === "number" && typeof y === "number") return (x - y) * dir;
        return String(x ?? "").localeCompare(String(y ?? ""), undefined, { numeric: true }) * dir;
      });
    }
    const perPage = opts.perPage || 8;
    const total = rows.length;
    const pages = Math.max(1, Math.ceil(total / perPage));
    const page = Math.min(Math.max(1, opts.page || 1), pages);
    return { rows: rows.slice((page - 1) * perPage, page * perPage), total, page, pages };
  }

  function get(mod, id) { return read(mod).find(r => r.id === Number(id)) || null; }
  function count(mod) { return read(mod).length; }

  function create(mod, obj) {
    if (READONLY.includes(mod)) throw new Error("This register is read-only.");
    const rows = read(mod);
    const rec = Object.assign({}, obj, {
      id: nextId(mod), createdAt: new Date().toISOString(), status: obj.status || "Active"
    });
    rows.unshift(rec); write(mod, rows);
    audit("create", mod, rec.id, "");
    return rec;
  }

  function update(mod, id, obj) {
    if (READONLY.includes(mod)) throw new Error("This register is read-only.");
    const rows = read(mod);
    const i = rows.findIndex(r => r.id === Number(id));
    if (i < 0) throw new Error("Record not found.");
    rows[i] = Object.assign({}, rows[i], obj, { id: rows[i].id, createdAt: rows[i].createdAt });
    write(mod, rows);
    audit("update", mod, id, "");
    return rows[i];
  }

  /* hard delete — blocked for protected / read-only modules */
  function remove(mod, id) {
    if (READONLY.includes(mod) || PROTECTED.includes(mod)) return false;
    const rows = read(mod);
    const next = rows.filter(r => r.id !== Number(id));
    if (next.length === rows.length) return false;
    write(mod, next);
    audit("delete", mod, id, "");
    return true;
  }

  /* soft actions for protected records: never erased, only cancelled or reversed */
  function cancel(mod, id, reason) {
    const rec = update(mod, id, { status: "Cancelled", reason: reason || "" });
    audit("cancel", mod, id, reason || "");
    return rec;
  }
  function reverse(mod, id, reason) {
    const rec = update(mod, id, { status: "Reversed", reason: reason || "" });
    audit("reverse", mod, id, reason || "");
    return rec;
  }

  function exportJSON() {
    const out = { exportedAt: new Date().toISOString(), data: {} };
    (window.MODS ? Object.keys(window.MODS) : []).forEach(m => { out.data[m] = read(m); });
    return JSON.stringify(out, null, 2);
  }
  function importJSON(text) {
    const parsed = JSON.parse(text);
    if (!parsed || !parsed.data) throw new Error("Not a valid HMS export file.");
    Object.keys(parsed.data).forEach(m => write(m, parsed.data[m]));
    audit("import", "system", "-", "data imported from JSON");
    return Object.keys(parsed.data).length;
  }

  function reset() { seedAll(true); }

  return { list, get, count, create, update, remove, cancel, reverse, audit, exportJSON, importJSON, reset, PROTECTED, READONLY };
})();