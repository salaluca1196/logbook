// Currencies, limits, expiries and smart groups.
const addP = (t, n, u) => { const d = new Date(t); if (u === 'm') d.setUTCMonth(d.getUTCMonth() + n); else if (u === 'y') d.setUTCFullYear(d.getUTCFullYear() + n); else d.setUTCDate(d.getUTCDate() + n); return d.getTime(); };
const iso = (t) => new Date(t).toISOString().slice(0, 10);
const dmy = (t) => { const s = iso(t).split('-'); return s[2] + '/' + s[1] + '/' + s[0]; };
const nowMs = () => Date.now();
const numV = (v) => { const s = String(v == null ? '' : v).trim(); return s.indexOf(':') >= 0 ? dur(s) / 60 : (parseFloat(s.replace(',', '.')) || 0); };
const isReal = (x) => !x.nonFlying && ['flight', 'sim', 'pos'].indexOf(kindOf(x)) >= 0;
const isSimX = (x) => kindOf(x) === 'sim';
// moment of an event: flight date plus the first known clock time (UTC)
const tsOf = (x) => { const c = [x.out, x.off, x.sout].map(clock).find((v) => v != null); return utcMs(x.date) + (c || 0) * 60000; };
const COLR = { g: 'g', o: 'o', r: 'r' };

// ---- currency groups
const critN = (x, op) => op === '*' ? (kindOf(x) === 'flight' && !x.nonFlying ? 1 : 0) : ((x.c || {})[op] || 0);
const certExp = (g) => { let e = g.exp ? utcMs(g.exp) + DAY : null; if (g.renew) DB.flights.forEach((x) => { if (critN(x, g.renew) && utcMs(x.date) <= utcMs(todayIso())) { const t = addP(utcMs(x.date), +g.months || 12, 'm'); if (e == null || t > e) e = t; } }); return e; };
const evalCur = (g, t) => {
  if (g.type === 'cert') { const exp = certExp(g); return { exp, shown: exp == null ? null : exp - DAY, days: exp == null ? null : Math.floor((exp - t) / DAY), res: [] }; }
  if (g.type === 'lim') { const ws = addP(t, -(+g.n || 1), g.unit); const used = DB.flights.reduce((s, x) => { const q = tsOf(x); return q <= t && q > ws ? s + (x.t.total || 0) : s; }, 0) / 60; return { used, left: numV(g.maxH) - used, ws, we: t }; }
  const ws = g.st ? utcMs(g.start) : addP(t, -(+g.n || 1), g.unit), we = g.st ? utcMs(g.end) + DAY - 1 : t;
  const pool = DB.flights.filter((x) => !x.nonFlying && (g.show === 'flight' ? !isSimX(x) : g.show === 'sim' ? isSimX(x) : true));
  const res = (g.crit || []).map((c) => {
    const ev = []; pool.forEach((x) => { const k = critN(x, c.op); if (k) { const q = tsOf(x); if (q <= t) for (let i = 0; i < k; i++) ev.push(q); } });
    ev.sort((a, b) => b - a); const need = Math.max(1, +c.min || 1), inWin = ev.filter((q) => q > ws && q <= we).length;
    const exp = g.st ? (inWin >= need ? utcMs(g.end) + DAY : null) : ev.length >= need ? addP(ev[need - 1], +g.n || 1, g.unit) : null;
    return { c, need, inWin, exp };
  });
  const ok = res.filter((r) => r.exp != null).map((r) => r.exp);
  const exp = !res.length || !ok.length ? null : g.any ? Math.max(...ok) : ok.length === res.length ? Math.min(...ok) : null;
  return { exp, shown: exp == null ? null : g.st ? exp - DAY : exp, days: exp == null ? null : Math.floor((exp - t) / DAY), res, ws, we };
};
const curOut = (e) => e.exp == null || false;
const curColor = (g, e, t) => { const v = g.type === 'lim' ? e.left : e.exp == null || e.exp <= t ? null : e.days; return v == null || v <= numV(g.red) ? 'r' : v <= numV(g.orange) ? 'o' : 'g'; };

// ---- smart groups
const inR = (x, a, b) => { const q = utcMs(x.date); return (a == null || q >= a) && (b == null || q <= b); };
const txtCmp = (a, op, b) => { a = String(a || '').toUpperCase(); b = String(b || '').trim().toUpperCase(); return op === 'is' ? a === b : op === 'is not' ? a !== b : op === 'begins with' ? a.indexOf(b) === 0 : op === 'contains' ? a.indexOf(b) >= 0 : false; };
const numCmp = (a, op, b) => op === '>=' ? a >= b : op === '>' ? a > b : op === '<=' ? a <= b : a < b;
const critTest = (x, c) => {
  const c0 = c.cat;
  if (c0 === 'time') return numCmp((x.t[c.key] || 0) / 60, c.op, numV(c.val));
  if (c0 === 'landings' || c0 === 'operations') return numCmp((x.c || {})[c.key] || 0, c.op, numV(c.val));
  if (c0 === 'type') return txtCmp(x.type, c.op, c.val);
  if (c0 === 'aircraft') return txtCmp(x.ac, c.op, c.val);
  if (c0 === 'place') { const l = c.key === 'from' ? [x.from] : c.key === 'to' ? [x.to] : [x.from, x.to].concat(String(x.route || '').split(/[\s,\-]+/)); const hit = l.some((p) => txtCmp(p, 'is', c.val)); return c.op === 'is not' ? !hit : hit; }
  if (c0 === 'crew') { const cr = x.crew || {}, l = c.key === 'any' ? Object.values(cr) : [cr[c.key]]; const hit = l.some((p) => p && txtCmp(p, 'contains', c.val)); return c.op === 'is not' ? !hit : hit; }
  if (c0 === 'notes') return txtCmp(x.remarks, c.op, c.val);
  return true;
};
const isTimeD = (d) => String(d || '').indexOf('time:') === 0;
const agg = (l, d) => d === 'count' ? l.length : isTimeD(d) ? l.reduce((s, x) => s + (x.t[d.slice(5)] || 0), 0) / 60 : l.reduce((s, x) => s + ((x.c || {})[String(d).slice(4)] || 0), 0);
const winOf = (g) => {
  if (g.per === 'static') return [utcMs(g.start), utcMs(g.end)];
  if (g.per === 'linked') { const c = DB.groups.find((z) => z.id === g.cert), e = c ? certExp(c) : null; return e == null ? null : [addP(e, -(numV(g.months) || 12), 'm'), e - DAY]; }
  const t = utcMs(todayIso()); return [addP(t, -(numV(g.n) || 1), g.unit) + DAY, t];
};
const matchOf = (g) => { const w = winOf(g); if (!w) return []; const cr = g.crit || []; return DB.flights.filter((x) => isReal(x) && inR(x, w[0], w[1]) && (g.show === 'flight' ? !isSimX(x) : g.show === 'sim' ? isSimX(x) : true) && (!cr.length || (g.any ? cr.some((c) => critTest(x, c)) : cr.every((c) => critTest(x, c))))); };
const capAbs = (cap, base) => { const s = String(cap == null ? '' : cap).trim(); return !s ? Infinity : s.slice(-1) === '%' ? (parseFloat(s) || 0) * base / 100 : numV(s); };
const EPS = 1e-6;
const evalSG = (g) => {
  const own = agg(matchOf(g), g.disp), G = numV(g.green), O = numV(g.orange);
  if (!(g.children || []).length) return { val: own, color: own >= G - EPS ? 'g' : own >= O - EPS ? 'o' : 'r', met: own >= G - EPS, kids: [] };
  const kids = g.children.map((ch) => { const e = evalSG(ch); return { ch, e, min: numV(ch.green), val: e.val, cov: 0 }; }), used = {};
  kids.forEach((k) => { const from = (g.rule || {})[k.ch.id], src = from && kids.find((z) => z.ch.id === from), def = Math.max(0, k.min - k.val); if (!def || !src) return; k.cov = Math.min(def, Math.max(0, src.val - src.min - (used[from] || 0))); used[from] = (used[from] || 0) + k.cov; });
  const okK = (k) => k.val + k.cov >= k.min - EPS, all = kids.every(okK);
  const val = g.src === 'sum' ? kids.reduce((s, k) => s + Math.min(k.val, capAbs((g.caps || {})[k.ch.id], G)), 0) : own;
  const met = val >= G - EPS && all;
  return { val, met, kids, color: met ? 'g' : val >= O - EPS && val > 0 ? 'o' : 'r' };
};
const fmtG = (g, v) => isTimeD(g.src === 'sum' && (g.children || []).length ? g.children[0].disp : g.disp) ? hm(Math.round(v * 60)) : String(Math.round(v * 100) / 100);
const folderEval = (f) => { const gs = f.children.filter((c) => c.kind !== 'folder'), n = gs.filter((c) => evalSG(c).met).length; return { n, of: gs.length, color: n >= numV(f.green) ? 'g' : n >= numV(f.orange) && n > 0 ? 'o' : 'r' }; };
const findT = (arr, id) => { for (const n of arr) { if (n.id === id) return n; const f = n.children && findT(n.children, id); if (f) return f; } return null; };
const parentT = (arr, id) => { if (arr.some((n) => n.id === id)) return arr; for (const n of arr) { const f = n.children && parentT(n.children, id); if (f) return f; } return null; };
const uid = (p) => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
const newSG = (name, from) => Object.assign({ id: uid('n'), kind: 'group', name, per: 'last', cert: '', months: 12, start: todayIso().slice(0, 4) + '-01-01', end: todayIso().slice(0, 4) + '-12-31', n: 12, unit: 'm', show: 'all', disp: 'count', green: 1, orange: 1, red: 0, any: false, crit: [], children: [], rule: {}, caps: {}, src: 'own' }, from ? { per: from.per, cert: from.cert, months: from.months, start: from.start, end: from.end, n: from.n, unit: from.unit } : {});

// ---- nearest airport and local times
const dist = (a, b) => { const r = RAD, x = (b.lon - a.lon) * r * Math.cos((a.lat + b.lat) / 2 * r), y = (b.lat - a.lat) * r; return Math.sqrt(x * x + y * y) * 6371; };
const nearestAp = (pos) => {
  let best = null, m = 1e9; const test = (id, p) => { if (!isFinite(p.lat) || !isFinite(p.lon) || (!p.lat && !p.lon)) return; if (Math.abs(p.lat - pos.lat) > 5) return; const d = dist(pos, p); if (d < m) { m = d; best = id; } };
  Object.keys(DB.places).forEach((id) => { if (/^[A-Z]{4}$/.test(id)) test(id, DB.places[id]); });
  AP.forEach((p, id) => { if (p.iata && /^[A-Z]{4}$/.test(id)) test(id, p); });
  return best;
};
const devTz = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) { return 'UTC'; } })();
const tzCache = {};
const tzOf = (icao) => { if (!icao) return devTz; if (tzCache[icao]) return tzCache[icao]; const a = AP.get(icao); if (a) return (tzCache[icao] = a.tz); const p = DB.places[icao]; if (p && isFinite(p.lat) && AP.size) { let b = null, m = 300; AP.forEach((q) => { if (Math.abs(q.lat - p.lat) < 3) { const d = dist(p, q); if (d < m) { m = d; b = q; } } }); if (b) return (tzCache[icao] = b.tz); } return devTz; };
const tzInfo = (ms, tz) => { try { const p = {}; new Intl.DateTimeFormat('en-GB', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', timeZoneName: 'short' }).formatToParts(new Date(ms)).forEach((q) => { p[q.type] = q.value; }); const loc = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute); return { off: Math.round((loc - Math.floor(ms / 60000) * 60000) / 60000), name: p.timeZoneName }; } catch (e) { return { off: 0, name: 'UTC' }; } };
