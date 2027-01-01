// Screens and interaction.
const VERSION = '2.0';
const IC = {
  plan: '<circle cx="12" cy="12" r="9.3"/><path d="M12 15.6V8.5"/><circle cx="12" cy="16.3" r="1.5" fill="currentColor"/><path d="M6.6 11.4h.01M8.3 8h.01M15.7 8h.01M17.4 11.4h.01" stroke-width="2.4"/>',
  analyze: '<rect x="2.5" y="11.5" width="4.6" height="9" rx="1.3"/><rect x="9.7" y="7.5" width="4.6" height="13" rx="1.3"/><rect x="16.9" y="3.5" width="4.6" height="17" rx="1.3"/>',
  new: '<circle cx="12" cy="12" r="9.3"/><path d="M12 7.5v9M7.5 12h9"/>', log: '<path d="M12 6.2C10 4.5 6.500 4 2.500 4.600v14.200c4-.6 7.500-.1 9.500 1.500 2-1.600 5.500-2.100 9.500-1.500V4.600C17.500 4 14 4.500 12 6.200zM12 6.200v14"/>',
  menu: '<path d="M3 6.500h18M3 12h18M3 17.500h18"/>', plus: '<path d="M12 4v16M4 12h16"/>', back: '<path d="M15 4.500L7.500 12l7.500 7.500"/>', chev: '<path d="M9 4.500l7.500 7.500L9 19.500"/>', dots: '<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3.400"/>',
  cal: '<rect x="3" y="4" width="18" height="16.500" rx="2.500"/><path d="M3 7.200h18" stroke-width="4"/><path d="M7.500 12.500h.01M12 12.500h.01M16.500 12.500h.01M7.500 16.500h.01M12 16.500h.01" stroke-width="2.200"/>',
  folder: '<path d="M2.500 18V6.300c0-1 .8-1.800 1.800-1.800h4.500l2.200 2.300h8.700c1 0 1.800.8 1.800 1.800V18c0 1-.8 1.800-1.800 1.800H4.300c-1 0-1.800-.8-1.800-1.800zM2.500 10h19"/>', find: '<circle cx="10.500" cy="10.500" r="7"/><path d="M15.800 15.800L21 21"/>',
  gear: '<circle cx="12" cy="12" r="3.200"/><path d="M12 2.800v3M12 18.200v3M2.800 12h3M18.200 12h3M5.500 5.500l2.100 2.100M16.400 16.400l2.100 2.100M18.500 5.500l-2.100 2.100M7.600 16.400l-2.100 2.100"/><circle cx="12" cy="12" r="7"/>',
  info: '<circle cx="12" cy="12" r="9.300"/><path d="M12 11v5.500M12 7.500h.01" stroke-width="2.200"/>', map: '<path d="M3 6.500l6-2.500 6 2.500 6-2.500v13.500l-6 2.500-6-2.500-6 2.500zM9 4v13.500M15 6.500V20"/>', list: '<path d="M4 7h16M4 12h16M4 17h16"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', check: '<path d="M4.500 12.500l5 5L19.500 7"/>', up: '<path d="M5 15l7-7 7 7"/>', down: '<path d="M5 9l7 7 7-7"/>',
  flight: '<path d="M21.500 12c0-1-1.300-1.600-2.600-1.600h-4.300L9.300 3.500H7.200l2.600 6.900H5.900L4.100 8H2.500l1.200 4-1.200 4h1.600l1.800-2.400h3.900l-2.600 6.900h2.100l5.300-6.900h4.300c1.300 0 2.600-.6 2.600-1.600z"/>',
  sim: '<path d="M4 8.500L16.500 5.500v13L4 15.500zM1.500 12H4M16.500 12h6M4 12h12.500"/>', non: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.500 7.500h7M8.500 11h7M8.500 14.500h4"/>', pos: '<circle cx="6" cy="5.500" r="2"/><circle cx="18" cy="18.500" r="2"/><path d="M8 5.500h5a3.200 3.200 0 010 6.500h-2a3.200 3.200 0 000 6.500h5"/>', road: '<path d="M7 4L3 20M17 4l4 16M12 4.500v2.500M12 10.700v2.600M12 17v2.500"/>', home: '<path d="M3 11.500L12 4l9 7.500M5.500 9.700V20h13V9.700M10 20v-5.500h4V20"/>', warn: '<path d="M12 3.500c.5 0 .9.300 1.200.7l8.300 14.300c.5.900-.1 2-1.200 2H3.700c-1.100 0-1.700-1.100-1.200-2l8.300-14.300c.3-.4.700-.7 1.200-.7z" fill="currentColor"/><path d="M12 9v5M12 17.300h.01" stroke="#fff" stroke-width="2.200"/>', loc: '<path d="M21 3L3 10.500l7.500 3L13.500 21z"/>'
};
const ic = (n, c) => '<svg class="i' + (n === 'flight' ? ' f' : '') + (c ? ' ' + c : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + IC[n] + '</svg>';
const KIC = { flight: 'flight', pos: 'pos', non: 'non', sim: 'sim', ares: 'road', asby: 'road', hres: 'home', hsby: 'home' };
const TABS = ['plan', 'analyze', 'new', 'log', 'menu'];
const ui = { tab: 'plan', stacks: { plan: [], analyze: [], log: [], menu: [] }, scroll: {}, q: '', shown: 100, t: null, curOpen: null, anaOpen: {}, sgOpen: {}, reorder: '', geo: null, msg: {}, pq: '', pseg: 'mine' };
const V = {}, A = {}, I = {}, H = {};
const stack = () => ui.stacks[ui.tab], topV = () => stack()[stack().length - 1] || null;
const keyOf = () => ui.tab + ':' + stack().map((v) => v.v + (v.id || '')).join('/');
const scr = () => $('main');
const capz = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const monS = (m) => new Date(Date.UTC(2024, m, 1)).toLocaleString(DB.settings.lang, { month: 'short', timeZone: 'UTC' }).replace('.', '');
const monL = (m) => capz(new Date(Date.UTC(2024, m, 1)).toLocaleString(DB.settings.lang, { month: 'long', timeZone: 'UTC' }));
const dShort = (d) => { const p = d.split('-'); return p[2] + '-' + capz(monS(+p[1] - 1)) + '-' + p[0].slice(2); };
const dDay = (d) => capz(new Date(utcMs(d)).toLocaleString(DB.settings.lang, { weekday: 'short', timeZone: 'UTC' }).replace('.', '')) + ' ' + dShort(d);
let toastT; const toast = (s) => { const el = $('toast'); el.textContent = s; el.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { el.hidden = true; }, 3200); };
const act = (a, x) => ' data-a="' + a + '"' + (x != null ? ' data-x="' + esc(x) + '"' : '');
const hb = (a, html, label, cls, x) => '<button type="button" class="hb ' + (cls || '') + '"' + act(a, x) + (label ? ' aria-label="' + esc(label) + '"' : '') + '>' + html + '</button>';
const ldLabel = (t) => t.custom || !LDN[t.id] ? t.name : LDN[t.id][li()];
const opLabel = (id) => id === '*' ? L().anyFlight : (() => { const o = DB.opTypes.find((z) => z.id === id); if (o) return o.name; const l = DB.ldTypes.find((z) => z.id === id); return l ? ldLabel(l) : id; })();
const crewLabel = (k) => { const s = L(); return { cmd: s.cmd, instr: s.instr, p1: s.p1, p2: s.p2, obs: s.obs }[k] || s.lm + ' ' + k.slice(2) + (k === 'lm5' ? ' / CV' : ''); };
const cnt1 = () => DB.ldTypes.filter((t) => t.on).map((t) => [t.id, ldLabel(t)]), cnt2 = () => DB.opTypes.filter((t) => t.on).map((t) => [t.id, t.name]);
const opts = (l, v) => l.map(([a, b]) => '<option value="' + esc(a) + '"' + (String(a) === String(v) ? ' selected' : '') + '>' + esc(b) + '</option>').join('');
const objE = (o) => Object.keys(o).map((k) => [k, o[k]]);

// ---------- navigation ----------
const draw = (keep) => {
  const s = L(), v = topV(), name = v ? v.v : ui.tab, h = H[name] || (() => ({ t: '' })), hd = h(v || {}), y = scr().scrollTop;
  document.documentElement.lang = DB.settings.lang;
  $('hd').className = hd.white ? 'w' : '';
  $('hd').innerHTML = '<span>' + (hd.l != null ? hd.l : v ? hb('back', ic('back'), s.back, 'b') : '') + '</span><h1>' + esc(hd.t) + (hd.s ? '<small>' + esc(hd.s) + '</small>' : '') + '</h1><span>' + (hd.r || '') + '</span>';
  $('nav').innerHTML = TABS.map((t) => '<button type="button"' + act('tab', t) + (t === ui.tab ? ' aria-current="page"' : '') + '>' + ic(t) + esc(s[t]) + '</button>').join('');
  $('main').innerHTML = V[name](v || {});
  scr().scrollTop = keep ? y : ui.scroll[keyOf()] || 0;
  if (V[name].after) V[name].after(v || {});
};
const saveScroll = () => { ui.scroll[keyOf()] = scr().scrollTop; };
const push = (v) => { saveScroll(); stack().push(v); delete ui.scroll[keyOf()]; ui.reorder = ''; draw(); };
const pop = () => { const v = stack().pop(); if (v && v.onPop) v.onPop(); draw(); };
A.back = () => pop();
A.tab = (t) => { leaveFlight(); saveScroll(); Object.keys(ui.stacks).forEach((k) => { const i = ui.stacks[k].findIndex((z) => z.v === 'flight'); if (i >= 0) ui.stacks[k].length = i; }); if (t === 'new') { ui.tab = 'log'; ui.stacks.log = []; openFlight(newFlight()); return; } if (ui.tab === t) ui.stacks[t] = []; ui.tab = t; draw(); };
const sheet = (items) => { const s = L(); $('sheet').innerHTML = '<div>' + items.map(([l, a, x, c]) => '<button type="button" class="' + (c || '') + '"' + act(a, x) + '>' + esc(l) + '</button>').join('') + '</div><div><button type="button"' + act('sheetx') + '><b>' + esc(s.cancel) + '</b></button></div>'; $('sheet').hidden = false; };
A.sheetx = () => { $('sheet').hidden = true; };

// ---------- plan ----------
const PX = 120, planT = () => ui.t == null ? nowMs() : ui.t;
const curRows = (t) => DB.groups.map((g) => ({ g, e: evalCur(g, t) }));
const curSort = (o, t) => o.g.type === 'lim' ? 1e9 + o.e.left : o.e.exp == null ? -1e12 : (o.e.exp - t) / DAY;
H.plan = () => ({ t: L().plan, white: 1, l: hb('planadd', ic('plus'), L().tAdd), r: hb('now', esc(L().now), '', 't') });
V.plan = () => '<div style="position:sticky;top:0;z-index:2"><div class="strip" id="strip" role="slider" tabindex="0" aria-label="' + esc(L().plan) + '"></div><button type="button" class="wt" id="wt"' + act('warn') + ' aria-label="' + esc(L().warnJump) + '">' + ic('warn') + '</button><div class="clk" id="clk"></div></div><div id="curs"></div>';
V.plan.after = () => { planStrip(); planList(); bindStrip(); };
const nextExp = (t) => { const l = DB.groups.filter((g) => g.type !== 'lim').map((g) => evalCur(g, nowMs()).exp).filter((e) => e != null); const f = l.filter((e) => e > t + 60000).sort((a, b) => a - b); return { l, n: f.length ? f[0] : null }; };
let expCache = null;
const planStrip = () => {
  const el = $('strip'); if (!el) return; const t = planT(), W = el.clientWidth || 390, d0 = Math.floor(t / DAY) * DAY, N = Math.ceil(W / PX / 2) + 1;
  if (!expCache) expCache = nextExp(-1e15).l;
  let h = ''; for (let i = -N; i <= N; i++) { const q = d0 + i * DAY, D = new Date(q); h += '<div class="dy">' + esc(monS(D.getUTCMonth()).toUpperCase() + ' ' + D.getUTCDate()) + expCache.filter((e) => e >= q && e < q + DAY).map((e) => '<span class="w" style="left:' + ((e - q) / DAY * PX).toFixed(1) + 'px">' + ic('warn') + '</span>').join('') + '</div>'; }
  el.innerHTML = '<div class="yr">' + new Date(t).getUTCFullYear() + '</div><div class="tr" style="transform:translateX(' + (W / 2 - N * PX - (t - d0) / DAY * PX).toFixed(1) + 'px)">' + h + '</div><div class="nd"></div>';
  const z = tzInfo(t, devTz), D = new Date(t), m = D.getUTCHours() * 60 + D.getUTCMinutes(); $('clk').textContent = hhmm(m) + ' UTC / ' + hhmm((m + z.off + 1440) % 1440) + ' ' + z.name;
  $('wt').hidden = !expCache.some((e) => e > t + 60000);
};
const ring = (c, p, full) => { const R = 26.500, C = 2 * Math.PI * R; return '<svg viewBox="0 0 60 60" aria-hidden="true">' + (full ? '<circle cx="30" cy="30" r="29" fill="currentColor"/>' : '<circle cx="30" cy="30" r="29" fill="none" stroke="currentColor" stroke-width="1.300"/><circle cx="30" cy="30" r="' + R + '" fill="none" stroke="currentColor" stroke-width="5" stroke-dasharray="' + (C * Math.max(0, Math.min(1, p))).toFixed(1) + ' ' + C.toFixed(1) + '" transform="matrix(0 -1 -1 0 60 60)"/>') + '</svg>'; };
const curInfo = (o, t) => {
  const s = L(), { g, e } = o, c = curColor(g, e, t);
  if (g.type === 'lim') { const l = Math.max(0, e.left); return { c, big: hm(Math.round(l * 60)), p: l / (numV(g.maxH) || 1), sub: fill(s.limSub, hm(Math.round(e.used * 60)), g.maxH, g.n + ' ' + s.units[g.unit].toLowerCase()), out: l <= 0, lines: [[s.maxH + ' ' + g.maxH, fill(s.limLeft, hm(Math.round(l * 60)))]] }; }
  const out = e.exp == null || e.exp <= t, one = (x, q) => x == null ? s.notMet : x <= t ? s.ooc : fill(s.left, Math.floor((x - t) / DAY), dmy(q));
  return { c, out, big: out ? 0 : e.days, p: out ? 0 : e.days / (numV(g.green) || 365), sub: out ? s.ooc + (e.exp != null ? ' ' + fill(s.expd, dmy(e.shown)) : '') : fill(s.rem, e.days, dmy(e.shown)), lines: g.type === 'cert' ? [[g.name, one(e.exp, e.shown)]] : e.res.map((r) => [opLabel(r.c.op) + ' (' + r.inWin + '/' + r.need + ')', one(r.exp, g.st && r.exp ? r.exp - DAY : r.exp)]) };
};
const planList = () => {
  const el = $('curs'), s = L(), t = planT(); if (!el) return;
  if (!DB.groups.length) { el.innerHTML = '<p class="note" style="padding-top:20px">' + esc(s.emptyPlan) + '</p><div class="stack"><button type="button" class="btn"' + act('goimport') + '>' + esc(s.mImport) + '</button></div>'; return; }
  el.innerHTML = curRows(t).sort((a, b) => curSort(a, t) - curSort(b, t)).map((o) => { const g = o.g, i = curInfo(o, t), op = ui.curOpen === g.id;
    return '<div class="cur c' + i.c + (op ? ' op' : '') + '"><div class="l"><button type="button" class="m"' + act('curop', g.id) + ' aria-expanded="' + op + '"><span class="ring">' + ring(i.c, i.p, i.out) + '<span style="position:relative;' + (i.out ? 'color:#fff' : '') + (String(i.big).length > 4 ? ';font-size:14px' : '') + '">' + esc(i.big) + '</span></span><span><span class="n">' + esc(g.name) + '</span><small>' + esc(i.sub) + '</small></span></button><button type="button" class="ib"' + act('curinfo', g.id) + ' aria-label="Info ' + esc(g.name) + '">' + ic('info') + '</button></div>' + (op ? '<div class="ex">' + i.lines.map((l) => '<div><span>' + esc(l[0]) + '</span><span>' + esc(l[1]) + '</span></div>').join('') + '<button type="button" class="c' + i.c + '"' + act('curedit', g.id) + '>' + esc(s.edit) + '</button></div>' : '') + '</div>'; }).join('');
};
let raf = 0; const planMove = () => { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; planStrip(); planList(); }); };
const bindStrip = () => {
  const el = $('strip'); let x0 = null, t0, v = 0, lx, lt, an = 0;
  const stop = () => { cancelAnimationFrame(an); };
  el.onpointerdown = (e) => { stop(); x0 = lx = e.clientX; t0 = planT(); lt = e.timeStamp; v = 0; try { el.setPointerCapture(e.pointerId); } catch (er) {} };
  el.onpointermove = (e) => { if (x0 == null) return; const dt = e.timeStamp - lt; if (dt > 0) v = .7 * v + .3 * (e.clientX - lx) / dt; lx = e.clientX; lt = e.timeStamp; ui.t = t0 - (e.clientX - x0) / PX * DAY; planMove(); };
  el.onpointerup = el.onpointercancel = (e) => { if (x0 == null) return; x0 = null; if (e.timeStamp - lt > 80) v = 0; let p = performance.now(); const step = (n) => { const dt = Math.min(40, n - p); p = n; v *= Math.pow(.996, dt); if (Math.abs(v) < .02 || !$('strip')) return; ui.t -= v * dt / PX * DAY; planMove(); an = requestAnimationFrame(step); }; if (Math.abs(v) > .05) an = requestAnimationFrame(step); };
  el.onkeydown = (e) => { const k = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (k) { ui.t = planT() + k * DAY; planMove(); } };
  ui.stopStrip = stop;
};
const glide = (to, end) => { ui.stopStrip && ui.stopStrip(); const a = planT(), t0 = performance.now(), D = matchMedia('(prefers-reduced-motion:reduce)').matches ? 1 : 380; const st = (n) => { const f = Math.min(1, (n - t0) / D), q = 1 - Math.pow(1 - f, 3); ui.t = a + (to - a) * q; if (f >= 1) { ui.t = end; } planStrip(); if (f < 1 && $('strip')) requestAnimationFrame(st); else planList(); }; requestAnimationFrame(st); };
A.now = () => glide(nowMs(), null);
A.warn = () => { const t = planT(), n = (expCache || []).filter((e) => e > t + 60000).sort((a, b) => a - b)[0]; if (n) glide(n, n); };
A.curop = (id) => { ui.curOpen = ui.curOpen === id ? null : id; planList(); };
A.planadd = () => { const s = L(); sheet([[s.newCur, 'curnew', 'cur'], [s.newLim, 'curnew', 'lim'], [s.newCert, 'curnew', 'cert']]); };
A.curnew = (ty) => { const s = L(), g = ty === 'cert' ? { id: uid('g'), type: ty, name: s.nCert, exp: iso(addP(utcMs(todayIso()), 1, 'y')), green: 365, orange: 90, red: 30, renew: '', months: 12 } : ty === 'lim' ? { id: uid('g'), type: ty, name: s.nLimit, n: 30, unit: 'd', maxH: 100, green: 100, orange: 20, red: 5 } : { id: uid('g'), type: ty, name: s.nGroup, st: false, n: 365, unit: 'd', start: todayIso(), end: iso(addP(utcMs(todayIso()), 1, 'y')), show: 'all', any: false, green: 365, orange: 90, red: 30, crit: [{ op: '*', min: 1 }] }; DB.groups.push(g); changed(); push({ v: 'curedit', id: g.id }); };
A.curedit = (id) => push({ v: 'curedit', id });
A.curinfo = (id) => push({ v: 'curinfo', id });
const changed = () => { expCache = null; persist(); };
H.curinfo = (v) => { const g = DB.groups.find((z) => z.id === v.id) || {}; return { t: g.name || '', r: hb('curedit', esc(L().edit), '', 't', v.id) }; };
V.curinfo = (v) => {
  const s = L(), g = DB.groups.find((z) => z.id === v.id); if (!g) return ''; const t = ui.tab === 'plan' ? planT() : nowMs(), e = evalCur(g, t); let l, p = '';
  if (g.type === 'cert') { l = g.renew ? DB.flights.filter((x) => critN(x, g.renew)) : []; p = '<p class="note">' + esc(curInfo({ g, e }, t).sub) + '</p>'; if (!l.length) return p; }
  else { l = DB.flights.filter((x) => { const q = tsOf(x); return !x.nonFlying && q > e.ws && q <= e.we && (g.type === 'lim' ? x.t.total : (g.show === 'flight' ? !isSimX(x) : g.show === 'sim' ? isSimX(x) : true) && g.crit.some((c) => critN(x, c.op))); }); p = '<p class="note">' + esc(fill(s.period, dmy(e.ws), dmy(e.we))) + '</p>'; }
  return p + (l.length ? '<div class="list">' + byDate(l).map(flRow).join('') + '</div>' : '<p class="note">' + esc(s.noFl) + '</p>');
};
// edit forms work on a live object: data-i="o:<field>"
const fRow = (l, f, v, a) => '<div class="row"><label class="k" for="o-' + f + '">' + esc(l) + '</label><input id="o-' + f + '" data-i="obj" data-x="' + f + '" value="' + esc(v == null ? '' : v) + '" ' + (a || 'type="text"') + '></div>';
const sRow = (l, f, v, list) => '<div class="row"><label class="k" for="o-' + f + '">' + esc(l) + '</label><select id="o-' + f + '" data-i="obj" data-x="' + f + '">' + opts(list, v) + '</select></div>';
const swRow = (l, f, on) => '<div class="row"><span class="k">' + esc(l) + '</span><button type="button" class="sw" role="switch" aria-checked="' + !!on + '" aria-label="' + esc(l) + '"' + act('objsw', f) + '></button></div>';
const thrRows = (g, lab) => ['green', 'orange', 'red'].map((k) => '<div class="row"><span class="dot ' + { green: 'g', orange: 'o', red: 'r' }[k] + '" style="width:24px;height:24px;border-radius:12px"></span><label class="k mu" for="o-' + k + '">' + esc(lab[k]) + '</label><input id="o-' + k + '" data-i="obj" data-x="' + k + '" value="' + esc(g[k]) + '" type="text" inputmode="decimal"></div>').join('');
const delBtn = (v) => '<div class="stack"><button type="button" class="btn d"' + act('objdel') + '>' + esc(v.arm ? L().delSure : L().del) + '</button></div>';
const curObj = () => { const v = topV(); return v && v.v === 'curedit' ? DB.groups.find((z) => z.id === v.id) : v && v.id ? findT(DB.sgTree, v.id) : null; };
const REDRAW = ['type', 'per', 'src', 'unit', 'cert', 'start', 'end', 'renew'];
I.obj = (val, f, el, ev) => { const o = curObj(); if (!o) return; o[f] = val; changed(); if (f === 'name') $('hd').querySelector('h1').textContent = val; else if (ev === 'change' && REDRAW.indexOf(f) >= 0) draw(1); };
A.objsw = (f) => { const o = curObj(); o[f] = !o[f]; changed(); draw(1); };
A.objdel = () => { const v = topV(); if (!v.arm) { v.arm = 1; draw(1); return; } if (v.v === 'curedit') DB.groups = DB.groups.filter((z) => z.id !== v.id); else { const p = parentT(DB.sgTree, v.id); p.splice(p.findIndex((z) => z.id === v.id), 1); } const id = v.id; changed(); while (topV() && topV().id === id) stack().pop(); draw(); };
H.curedit = (v) => ({ t: (DB.groups.find((z) => z.id === v.id) || {}).name || '' });
V.curedit = (v) => {
  const s = L(), g = DB.groups.find((z) => z.id === v.id); if (!g) return ''; const all = [['*', s.anyFlight]].concat(cnt1(), cnt2());
  let h = fRow(s.name, 'name', g.name);
  if (g.type === 'cert') h += fRow(s.expiry, 'exp', g.exp, 'type="date"') + sRow(s.renew, 'renew', g.renew || '', [['', s.none]].concat(cnt2())) + (g.renew ? fRow(s.renewM, 'months', g.months, 'type="text" inputmode="numeric"') : '');
  else { if (g.type === 'cur') h += swRow(s.staticR, 'st', g.st); if (g.st) h += fRow(s.start, 'start', g.start, 'type="date"') + fRow(s.end, 'end', g.end, 'type="date"'); else h += fRow(s.inLast, 'n', g.n, 'type="text" inputmode="numeric"') + sRow('', 'unit', g.unit, objE(s.units)); if (g.type === 'lim') h += fRow(s.maxH, 'maxH', g.maxH, 'type="text" inputmode="decimal"'); else h += sRow(s.show, 'show', g.show || 'all', objE(s.shows)); }
  h += thrRows(g, s.thr) + (g.type === 'cur' ? swRow(s.matchAny, 'any', g.any) : '');
  return '<div style="height:12px"></div><div class="card">' + h + '</div>' + (g.type === 'cert' ? '<p class="note">' + esc(s.renewHelp) + '</p>' : '') + (g.type === 'cur' ? '<div class="sec">' + esc(s.criteria) + '</div><div class="card">' + g.crit.map((c, i) => '<div class="row"><select aria-label="' + esc(s.criteria) + '" style="text-align-last:left" data-i="cc" data-x="op:' + i + '">' + opts(all, c.op) + '</select><span>≥</span><input aria-label="min" style="max-width:50px" type="text" inputmode="numeric" data-i="cc" data-x="min:' + i + '" value="' + esc(c.min) + '"><button type="button" class="ib" style="color:var(--bad)"' + act('ccdel', i) + ' aria-label="' + esc(s.tRemove) + '">' + ic('x') + '</button></div>').join('') + '<button type="button" class="row" style="color:var(--acc)"' + act('ccadd') + '>' + esc(s.addCrit) + '</button></div>' : '') + delBtn(v);
};
I.cc = (val, x) => { const [f, i] = x.split(':'); curObj().crit[+i][f] = val; changed(); };
A.ccadd = () => { curObj().crit.push({ op: '*', min: 1 }); changed(); draw(1); };
A.ccdel = (i) => { curObj().crit.splice(+i, 1); changed(); draw(1); };

// ---------- logbook ----------
const byDate = (l) => l.slice().sort((a, b) => tsOf(b) - tsOf(a) || (b.date < a.date ? -1 : 1));
const flRow = (x) => {
  const s = L(), p = x.date.split('-'), k = kindOf(x), nf = x.nonFlying, sch = schedOf(x), sim = k === 'sim';
  const d = '<span class="d"><b>' + esc(p[2]) + '</b><small>' + esc(monS(+p[1] - 1).toUpperCase() + ' ' + p[0].slice(2)) + '</small></span>', no = '<span>' + (x.no ? 'Flt ' + esc(x.no) : '') + '</span>';
  const main = nf ? '<span class="p">' + esc(s.kinds[k]) + '</span><span class="s"><span>' + ic(KIC[k]) + esc(x.type || x.ac) + '</span>' + no + '</span>' : (() => { const has = x.t.sim || x.t.total || x.t.pos, lab = has ? hm(has) + (sim ? ' sim' : ' hrs') : sch ? hm(sch) + ' sched' : ''; return '<span class="t"><span>' + esc(x.out || x.off || x.sout || '') + '</span><i></i><em>' + esc(lab) + '</em><i></i><span>' + esc(x.inn || x.on || x.sin || '') + '</span></span><span class="p"><span>' + esc(x.from) + '</span><span>' + esc(x.to) + '</span></span><span class="s"><span>' + ic(KIC[k]) + esc([x.ac, x.type].filter(Boolean).join(', ')) + '</span>' + no + '</span>'; })();
  return '<button type="button" class="fl' + (nf ? ' nf' : '') + '"' + act('open', x.id) + '><span class="a">' + d + '<span class="c">' + main + '</span></span><span class="r"><span>' + esc((x.remarks || '').split('\n')[0]) + '</span><span>' + esc(ldCode2(x)) + '</span></span></button>';
};
const ldCode2 = (x) => [x.c.dld ? x.c.dld + 'D' : '', x.c.nld ? x.c.nld + 'N' : ''].filter(Boolean).join(' ');
const searchBox = (id, ph, v) => '<div class="srch"><label>' + ic('find') + '<input id="' + id + '" data-i="' + id + '" type="search" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="' + esc(ph) + '" aria-label="' + esc(ph) + '" value="' + esc(v) + '"></label>';
H.log = () => ({ t: L().flightsDuties, r: hb('tab', ic('plus'), L().newFlight, '', 'new') });
const logList = () => { const q = ui.q.trim().toUpperCase(); return byDate(DB.flights).filter((x) => !q || [x.from, x.to, x.ac, x.type, x.no, x.remarks, x.route, x.date].concat(Object.values(x.crew || {})).join(' ').toUpperCase().indexOf(q) >= 0); };
const logRows = () => { const l = logList(); return l.length ? l.slice(0, ui.shown).map(flRow).join('') : '<p class="note">' + esc(DB.flights.length ? L().noFl : L().noFlights) + '</p>'; };
V.log = () => searchBox('lq', L().search, ui.q) + '</div><div class="list" id="ll">' + logRows() + '</div>';
I.lq = (v, x, el, ev) => { if (ev === 'change') return; ui.q = v; ui.shown = 100; $('ll').innerHTML = logRows(); };
A.open = (id) => { const x = DB.flights.find((z) => z.id === id); if (x) openFlight(x); };

// ---------- flight form ----------
let F = null; // flight being edited, its original copy
const newFlight = (o) => { const last = byDate(DB.flights).find((x) => kindOf(x) === 'flight' && !x.nonFlying), me = myName(), crew = {}; if (last && me) CREWK.forEach((k) => { if ((last.crew || {})[k] === me) crew[k] = me; }); return Object.assign({ id: uid('f'), date: new Date().toISOString().slice(0, 10), kind: 'flight', no: '', ac: '', type: last ? last.type : '', from: '', route: '', to: '', sout: '', sin: '', out: '', inn: '', off: '', on: '', t: {}, crew, c: {}, app: [], pax: '', payload: '', fuelA: '', fuelR: '', remarks: '', man: {}, cT: false, isNew: true }, o || {}); };
const openFlight = (x) => {
  const d = JSON.parse(JSON.stringify(x)); d.crew = d.crew || {}; d.c = d.c || {}; d.app = d.app || [];
  if (!d.isNew) { d.kind = kindOf(d); const a = autoOf(d); d.man = {}; TIMEK.forEach((k) => { if ((d.t[k] || 0) !== (a[k] || 0)) d.man[k] = d.t[k] || 0; }); const ac = autoCounts(d); d.cT = ['dto', 'nto', 'dld', 'nld'].some((k) => (d.c[k] || 0) !== (ac[k] || 0)); }
  F = { d, orig: d.isNew ? null : JSON.stringify(x), cal: null }; push({ v: 'flight', onPop: () => { flush(); F = null; } }); askGeo(false);
};
const fT = (k) => k in F.d.man ? F.d.man[k] : autoOf(F.d)[k] || 0;
const fC = () => { const d = F.d; if (d.cT) return d.c; const a = autoCounts(d), c = Object.assign({}, d.c); ['dto', 'nto', 'dld', 'nld'].forEach((k) => { if (a[k]) c[k] = a[k]; else delete c[k]; }); return c; };
const blankF = (d) => d.isNew && !['from', 'to', 'no', 'ac', 'route', 'sout', 'sin', 'out', 'inn', 'off', 'on', 'remarks', 'pax'].some((k) => d[k]) && !Object.keys(d.man).length && !Object.keys(d.c).length;
const flush = () => {
  if (!F) return; clearTimeout(F.timer); F.timer = 0; const d = F.d; if (!F.dirty || blankF(d)) return;
  const x = {}; ['id', 'date', 'kind', 'no', 'ac', 'type', 'from', 'route', 'to', 'sout', 'sin', 'out', 'inn', 'off', 'on', 'pax', 'payload', 'fuelA', 'fuelR', 'remarks'].forEach((k) => { x[k] = d[k]; });
  x.t = {}; TIMEK.forEach((k) => { const v = fT(k); if (v) x.t[k] = v; }); x.c = {}; const c = fC(); Object.keys(c).forEach((k) => { if (c[k]) x.c[k] = c[k]; });
  x.crew = {}; CREWK.forEach((k) => { if (d.crew[k]) x.crew[k] = d.crew[k]; }); x.app = d.app.filter(Boolean); x.isSim = d.kind === 'sim'; x.nonFlying = ['flight', 'sim', 'pos'].indexOf(d.kind) < 0;
  if (d.ac) DB.aircraft[d.ac] = Object.assign({}, DB.aircraft[d.ac], d.type ? { type: d.type } : {}); if (d.type && !DB.types[d.type]) DB.types[d.type] = { mp: false };
  [d.from, d.to].forEach((p) => { if (p && !DB.places[p]) { const a = AP.get(p); DB.places[p] = a ? { iata: a.iata, name: a.name, city: a.city, country: a.country, lat: a.lat, lon: a.lon } : { name: '' }; } });
  const i = DB.flights.findIndex((z) => z.id === x.id); if (i >= 0) DB.flights[i] = x; else DB.flights.push(x);
  F.dirty = false; DB.check = null; changed();
};
const touch = () => { F.dirty = true; clearTimeout(F.timer); F.timer = setTimeout(flush, 500); };
const leaveFlight = () => { if (F) { flush(); F = null; } };
addEventListener('pagehide', flush); document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); });
H.flight = () => { const d = F.d, s = L(); return { t: d.from || d.to ? (d.from || '…') + (d.to ? ' → ' + d.to : '') : s.kinds[d.kind], s: dShort(d.date), r: hb('fmenu', ic('dots'), 'Menu') }; };
const pickRow = (l, kind, v, extra) => '<div class="row"><button type="button" class="main"' + act('pick', kind) + '><span class="k">' + esc(l) + '</span></button>' + (extra || '') + '<button type="button"' + act('pick', kind) + ' style="display:flex;align-items:center;gap:8px;min-height:46px;max-width:60%" aria-label="' + esc(l) + '"><span class="v">' + esc(v) + '</span><span class="chev">' + ic('chev') + '</span></button></div>';
const TMK = [['sout', 'from'], ['sin', 'to'], ['out', 'from'], ['inn', 'to'], ['off', 'from'], ['on', 'to']];
const tmLabel = (k) => ({ sout: L().sout, sin: L().sin, out: 'Out', inn: 'In', off: 'Off', on: 'On' }[k]);
const tmZone = (k) => { const d = F.d, m = clock(d[k]); return tzInfo(utcMs(d.date) + (m == null ? 720 : m) * 60000, tzOf(d[TMK.find((z) => z[0] === k)[1]])); };
const tmLocal = (k) => { const m = clock(F.d[k]); return m == null ? '' : hhmm((m + tmZone(k).off + 2880) % 1440); };
const tmRow = (k) => { const z = tmZone(k), l = tmLabel(k); return '<div class="tm"><span>' + esc(l) + '</span><label><input id="u-' + k + '" data-i="tm" data-x="u:' + k + '" type="text" inputmode="numeric" maxlength="5" autocomplete="off" aria-label="' + esc(l) + ' UTC" value="' + esc(F.d[k]) + '"><small>UTC</small></label><label><input id="l-' + k + '" data-i="tm" data-x="l:' + k + '" type="text" inputmode="numeric" maxlength="5" autocomplete="off" aria-label="' + esc(l + ' ' + L().local) + '" value="' + esc(tmLocal(k)) + '"><small id="z-' + k + '">' + esc(z.name) + '</small></label></div>'; };
const useVal = () => blockOf(F.d) || schedOf(F.d) || fT('total') || fT('sim');
const timeRow = (k) => { const v = fT(k), man = k in F.d.man, u = useVal(); return '<div class="row" id="tr-' + k + '"><label class="k" for="t-' + k + '">' + esc(L()[k]) + '</label><input id="t-' + k + '" data-i="ft" data-x="' + k + '" type="text" inputmode="numeric" autocomplete="off" class="' + (man ? '' : 'auto') + '" value="' + esc(v ? hm(v) : '') + '">' + (!v && u ? '<button type="button" class="use"' + act('use', k) + '>' + esc(fill(L().use, hm(u))) + '</button>' : '') + '</div>'; };
const cntRow = (id, l, c) => { const n = c[id] || 0; return '<div class="row"><span class="k">' + esc(l) + '</span><span class="cnt">' + (n ? '<button type="button" class="m"' + act('cnt', id + ':-1') + ' aria-label="−1 ' + esc(l) + '">−</button><b>' + n + '</b>' : '') + '<button type="button"' + act('cnt', id + ':1') + ' aria-label="+1 ' + esc(l) + '">+</button></span></div>'; };
const placeRow = (l, k) => { const v = F.d[k], s = L(); return pickRow(l, k, v, v ? '<button type="button" class="ib"' + act('placei', v) + ' aria-label="Info ' + esc(v) + '">' + ic('info') + '</button>' : '<button type="button" class="use"' + act('near', k) + '>' + (ui.geo && ui.geo.id ? esc(fill(s.use, ui.geo.id)) : esc(s.near)) + '</button>'); };
const txRow = (l, k, a) => '<div class="row"><label class="k" for="f-' + k + '">' + esc(l) + '</label><input id="f-' + k + '" data-i="fx" data-x="' + k + '" autocomplete="off" value="' + esc(F.d[k] || '') + '" ' + (a || 'type="text"') + '></div>';
const fTimes = () => TIMEK.map(timeRow).join('');
const fCounts = () => { const c = fC(), s = L(); return '<div class="sec">' + esc(s.sLand) + '</div><div class="card">' + cnt1().map(([i, l]) => cntRow(i, l, c)).join('') + '<div class="row"><span class="k">' + esc(s.totApp) + '</span><span class="v" style="color:var(--acc)">' + ((c.r || 0) + (c.d3 || 0) + (c.d2 || 0)) + '</span></div></div><div class="sec">' + esc(s.sOps) + '</div><div class="card">' + cnt2().map(([i, l]) => cntRow(i, l, c)).join('') + '<button type="button" class="row" style="color:var(--acc)"' + act('view', 'types') + '>' + esc(s.tNew) + '</button></div>'; };
V.flight = () => {
  const s = L(), d = F.d, na = Math.max(1, Math.min(10, d.app.length + 1));
  return '<div class="sec">' + esc(s.sFlight) + '</div><div class="card"><button type="button" class="row"' + act('pick', 'kind') + '>' + ic(KIC[d.kind]) + '<span class="k">' + esc(s.kinds[d.kind]) + '</span><span class="chev">' + ic('chev') + '</span></button><div id="dt">' + dateBlock() + '</div>' + txRow(s.fno, 'no', 'type="text" autocapitalize="characters"') + pickRow(s.ac, 'ac', d.ac) + pickRow(s.acType, 'type', d.type) + placeRow(s.from, 'from') + txRow(s.route, 'route', 'type="text" autocapitalize="characters"') + placeRow(s.to, 'to') + TMK.map((z) => tmRow(z[0])).join('') + '</div><div class="sec">' + esc(s.sTime) + '</div><div class="card" id="ftimes">' + fTimes() + '</div><p class="note">' + esc(myName() ? s.autoNote : s.setMe) + '</p><div class="sec">' + esc(s.sCrew) + '</div><div class="card">' + CREWK.map((k) => pickRow(crewLabel(k), 'crew:' + k, d.crew[k] || '')).join('') + '</div><div id="fcnt">' + fCounts() + '</div><div class="sec">' + esc(s.approaches) + '</div><div class="card">' + Array.from({ length: na }, (_, i) => '<button type="button" class="row"' + act('appr', i) + '><span class="k">' + esc(s.app + ' ' + (i + 1)) + '</span><span class="v">' + esc(apText(d.app[i])) + '</span><span class="chev">' + ic('chev') + '</span></button>').join('') + '</div><div class="sec">' + esc(s.sNotes) + '</div><div class="card">' + txRow(s.pax, 'pax', 'type="text" inputmode="numeric"') + txRow(s.payload, 'payload', 'type="text" inputmode="decimal"') + txRow(s.fuelA, 'fuelA', 'type="text" inputmode="decimal"') + txRow(s.fuelR, 'fuelR', 'type="text" inputmode="decimal"') + '</div><div class="sec">' + esc(s.sRem) + '</div><div class="card"><textarea data-i="fx" data-x="remarks" aria-label="' + esc(s.sRem) + '" placeholder="' + esc(s.remHint) + '">' + esc(d.remarks) + '</textarea></div><div style="height:20px"></div>';
};
const headOnly = () => { const h = H.flight(); $('hd').querySelector('h1').innerHTML = esc(h.t) + '<small>' + esc(h.s) + '</small>'; };
const refresh = (skip) => { TIMEK.forEach((k) => { if (k === skip) return; const r = $('tr-' + k); if (r && !r.contains(document.activeElement)) { const n = document.createElement('div'); n.innerHTML = timeRow(k); const q = n.firstChild; if (q.outerHTML !== r.outerHTML || q.querySelector('input').value !== r.querySelector('input').value) r.replaceWith(q); } }); const ch = JSON.stringify(fC()); if (!F.d.cT && ch !== F.ch) { F.ch = ch; $('fcnt').innerHTML = fCounts(); } };
I.fx = (v, k) => { F.d[k] = k === 'route' || k === 'no' ? v.toUpperCase() : v; touch(); };
const jump = (el) => { const l = Array.from(document.querySelectorAll('.tm input[id^="' + el.id.slice(0, 2) + '"]')), i = l.indexOf(el); if (l[i + 1]) l[i + 1].focus(); else el.blur(); };
I.tm = (v, x, el, ev) => {
  const [w, k] = x.split(':'), d = F.d, s = v.replace(/\D/g, ''); if (ev !== 'change' && s.length < 4 && s) return;
  const m = s ? clock(s.length < 3 ? s + '00' : s) : null, oth = $((w === 'u' ? 'l-' : 'u-') + k);
  if (s && m == null) { d[k] = ''; el.value = ''; oth.value = ''; toast(fill(L().badTime, s)); }
  else { d[k] = s ? hhmm(w === 'u' ? m : (m - tmZone(k).off + 2880) % 1440) : ''; if (s && w === 'l') { const z = tmZone(k).off; d[k] = hhmm((m - z + 2880) % 1440); } if (ev === 'change' || s.length === 4) el.value = s ? hhmm(m) : ''; oth.value = w === 'u' ? tmLocal(k) : d[k]; $('z-' + k).textContent = tmZone(k).name; if (s.length === 4 && ev === 'input') jump(el); }
  touch(); refresh();
};
// typed durations: "2" = 2:00, "130" = 1:30, "1:30" and "1,5" also work
const durIn = (v) => { const s = v.trim(); if (!s) return null; if (/^\d{3,4}$/.test(s)) { const m = +s.slice(-2); return m < 60 ? +s.slice(0, -2) * 60 + m : NaN; } const r = dur(s); return r == null ? NaN : r; };
I.ft = (v, k, el, ev) => { if (ev !== 'change') return; const d = F.d, m = durIn(v); if (Number.isNaN(m)) { toast(fill(L().badTime, v)); } else if (m == null) { if (k in d.man && autoOf(d)[k]) delete d.man[k]; else if (autoOf(d)[k]) d.man[k] = 0; else delete d.man[k]; } else d.man[k] = m; touch(); setTimeout(() => { if (F && $('ftimes')) refresh(); }, 0); };
A.use = (k) => { F.d.man[k] = useVal(); touch(); $('tr-' + k).outerHTML = timeRow(k); };
A.cnt = (x) => { const i = x.lastIndexOf(':'), id = x.slice(0, i), d = F.d; d.c = Object.assign({}, fC()); if (['dto', 'nto', 'dld', 'nld'].indexOf(id) >= 0) d.cT = true; d.c[id] = Math.max(0, (d.c[id] || 0) + +x.slice(i + 1)); if (!d.c[id]) delete d.c[id]; touch(); $('fcnt').innerHTML = fCounts(); };
// date with inline calendar and month/year wheels
const dateBlock = () => {
  const s = L(), d = F.d, c = F.cal; let h = '<button type="button" class="row"' + act('cal') + ' aria-expanded="' + !!c + '"><span class="k">' + esc(s.date) + '</span><span class="v" style="line-height:1.1">' + esc(dDay(d.date)) + '<small style="display:block;font-size:11px;color:var(--mute)">UTC</small></span></button>';
  if (!c) return h;
  const y = c.y, m = c.m, f = (new Date(Date.UTC(y, m, 1)).getUTCDay() + 6) % 7, n = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  h += '<div class="cal"><div class="h"><button type="button"' + act('calw') + ' style="' + (c.w ? '' : 'color:var(--ink)') + '">' + esc(monL(m) + ' ' + y) + ic(c.w ? 'down' : 'chev') + '</button>' + (c.w ? '' : '<span style="display:flex"><button type="button"' + act('calm', -1) + ' aria-label="−1">' + ic('back') + '</button><button type="button"' + act('calm', 1) + ' aria-label="+1">' + ic('chev') + '</button></span>') + '</div>';
  if (c.w) { const yr = Array.from({ length: 40 }, (_, i) => new Date().getFullYear() - 29 + i); h += '<div class="wh"><div id="wm">' + Array.from({ length: 12 }, (_, i) => '<button type="button"' + act('whl', 'wm:' + i) + '>' + esc(monL(i)) + '</button>').join('') + '</div><div id="wy" data-y="' + yr[0] + '">' + yr.map((q, i) => '<button type="button"' + act('whl', 'wy:' + i) + '>' + q + '</button>').join('') + '</div></div>'; }
  else h += '<div class="g">' + Array.from({ length: 7 }, (_, i) => '<small>' + esc(new Date(Date.UTC(2024, 0, 1 + i)).toLocaleString(DB.settings.lang, { weekday: 'short', timeZone: 'UTC' }).toUpperCase().replace('.', '')) + '</small>').join('') + '<span></span>'.repeat(f) + Array.from({ length: n }, (_, i) => { const q = y + '-' + pad(m + 1) + '-' + pad(i + 1); return '<button type="button" class="' + (q === todayIso() ? 'td' : '') + '"' + act('cald', q) + ' aria-pressed="' + (q === d.date) + '">' + (i + 1) + '</button>'; }).join('') + '</div>';
  return h + '</div>';
};
const drawDate = () => { $('dt').innerHTML = dateBlock(); const c = F.cal; if (c && c.w) { const a = $('wm'), b = $('wy'); a.scrollTop = c.m * 36; b.scrollTop = (c.y - +b.dataset.y) * 36; let t; const fn = () => { clearTimeout(t); t = setTimeout(() => { if (!F || !F.cal || !$('wm')) return; const m = Math.max(0, Math.min(11, Math.round(a.scrollTop / 36))), y = +b.dataset.y + Math.round(b.scrollTop / 36); if (m === F.cal.m && y === F.cal.y) return; F.cal.m = m; F.cal.y = y; const day = Math.min(+F.d.date.slice(8), new Date(Date.UTC(y, m + 1, 0)).getUTCDate()); setDate(y + '-' + pad(m + 1) + '-' + pad(day)); $('dt').querySelector('.cal .h button').firstChild.textContent = monL(m) + ' ' + y; $('dt').querySelector('.v').firstChild.textContent = dDay(F.d.date); }, 120); }; a.onscroll = b.onscroll = fn; } };
const setDate = (q) => { F.d.date = q; touch(); headOnly(); TMK.forEach(([k]) => { $('l-' + k).value = tmLocal(k); $('z-' + k).textContent = tmZone(k).name; }); refresh(); };
A.cal = () => { const d = F.d.date; F.cal = F.cal ? null : { y: +d.slice(0, 4), m: +d.slice(5, 7) - 1, w: false }; drawDate(); };
A.calw = () => { F.cal.w = !F.cal.w; drawDate(); };
A.calm = (n) => { const q = F.cal.y * 12 + F.cal.m + +n; F.cal.y = Math.floor(q / 12); F.cal.m = q % 12; drawDate(); };
A.cald = (q) => { setDate(q); F.cal = null; drawDate(); };
A.whl = (x) => { const [w, i] = x.split(':'); $(w).scrollTo({ top: +i * 36, behavior: 'smooth' }); };
// menu of the flight
A.fmenu = () => { const s = L(), e = F && blankF(F.d); sheet((e ? [] : [[s.nextF, 'fnext', 'n'], [s.retF, 'fnext', 'r'], [s.dupF, 'fnext', 'd']]).concat(F.orig ? [[s.undoF, 'fundo']] : [], [[s.delF, 'fdelq', null, 'd']])); };
A.fnext = (m) => { flush(); const d = F.d, crew = Object.assign({}, d.crew), base = { date: d.date, kind: d.kind, type: d.type, ac: d.ac, no: d.no, crew }; if (m === 'n') base.from = d.to; if (m === 'r') { base.from = d.to; base.to = d.from; } if (m === 'd') { ['from', 'to', 'route', 'sout', 'sin', 'out', 'inn', 'off', 'on', 'remarks', 'pax', 'payload', 'fuelA', 'fuelR'].forEach((k) => { base[k] = d[k]; }); base.man = Object.assign({}, d.man); base.c = Object.assign({}, d.c); base.cT = d.cT; base.app = d.app.slice(); } F = null; stack().length = 0; openFlight(newFlight(base)); F.dirty = m === 'd'; if (m === 'd') touch(); };
A.fundo = () => { const o = JSON.parse(F.orig), i = DB.flights.findIndex((z) => z.id === o.id); clearTimeout(F.timer); if (i >= 0) DB.flights[i] = o; changed(); F = null; stack().pop(); openFlight(o); toast(L().undone); };
A.fdelq = () => sheet([[L().delQ, 'fdel', null, 'd']]);
A.fdel = () => { const id = F.d.id; clearTimeout(F.timer); F = null; DB.flights = DB.flights.filter((z) => z.id !== id); DB.check = null; changed(); stack().pop(); draw(); };
// nearest airport
const askGeo = (force, then) => {
  if (!navigator.geolocation) { if (force) toast(L().geoNo); return; } if (!force && !DB.settings.geo) return; if (ui.geo && ui.geo.id && Date.now() - ui.geo.at < 600000) { if (then) then(ui.geo.id); return; } if (force) toast(L().geoWait);
  navigator.geolocation.getCurrentPosition(async (p) => { await apReady; $('toast').hidden = true; const id = nearestAp({ lat: p.coords.latitude, lon: p.coords.longitude }); ui.geo = { id, at: Date.now() }; if (!DB.settings.geo) { DB.settings.geo = true; persist(); } if (then && id) then(id); else if (topV() && topV().v === 'flight' && !document.querySelector('#main input:focus, #main textarea:focus')) draw(1); }, () => { if (force) toast(L().geoNo); }, { maximumAge: 600000, timeout: 15000 });
};
A.near = (k) => askGeo(true, (id) => { if (!F) return; F.d[k] = id; touch(); if (topV() && topV().v === 'flight') draw(1); });
// approaches are stored like LogTen: number;type;runway;airport
const apP = (s) => { const p = String(s || '').split(';'); return { n: p[0] || '', ty: p[1] || '', rw: p[2] || '', ap: p[3] || '' }; };
const apText = (s) => { const p = apP(s); return s ? (+p.n > 1 ? p.n + ' × ' : '') + [p.ty, p.rw, p.ap].filter(Boolean).join(' ') : ''; };
A.appr = (i) => { const d = F.d; if (!d.app[+i]) { d.app[+i] = '1;ILS;;' + (d.to || ''); touch(); } push({ v: 'appr', i: +i }); };
H.appr = (v) => ({ t: L().app + ' ' + (v.i + 1) });
V.appr = (v) => { const s = L(), p = apP(F.d.app[v.i]), ty = {}; ['ILS', 'LOC', 'PAR', 'SRA', 'VOR', 'VOR/DME', 'NDB', 'TACAN', 'RNAV (GPS)', 'RNP', 'VISUAL'].forEach((k) => { ty[k] = 1; }); DB.flights.forEach((x) => (x.app || []).forEach((a) => { const t = apP(a).ty; if (t) ty[t] = 1; })); if (p.ty) ty[p.ty] = 1; const r = (l, k, a) => '<div class="row"><label class="k" for="a-' + k + '">' + esc(l) + '</label><input id="a-' + k + '" data-i="ap" data-x="' + k + '" value="' + esc(p[k]) + '" ' + a + '></div>'; return '<div style="height:12px"></div><div class="card">' + r(s.appN, 'n', 'type="text" inputmode="numeric"') + '<div class="row"><label class="k" for="a-ty">' + esc(s.appType) + '</label><select id="a-ty" data-i="ap" data-x="ty">' + opts(Object.keys(ty).map((k) => [k, k]), p.ty) + '</select></div>' + r(s.appRw, 'rw', 'type="text" autocapitalize="characters"') + r(s.appAp, 'ap', 'type="text" autocapitalize="characters"') + '</div><div class="stack"><button type="button" class="btn d"' + act('apdel', v.i) + '>' + esc(s.del) + '</button></div>'; };
I.ap = (val, k) => { const i = topV().i, p = apP(F.d.app[i]); p[k] = val.replace(/;/g, '').toUpperCase(); F.d.app[i] = [p.n || 1, p.ty, p.rw, p.ap].join(';'); touch(); };
A.apdel = (i) => { F.d.app.splice(+i, 1); touch(); pop(); };

// ---------- pickers ----------
A.pick = (k) => { ui.pq = ''; ui.pseg = 'mine'; push({ v: 'pick', id: k }); };
const pTitle = (k) => { const s = L(); return k === 'kind' ? s.kind : k === 'ac' ? s.acFor : k === 'type' ? s.acTypes : k === 'from' || k === 'to' ? s.places : k === 'me' ? s.meName : crewLabel(k.slice(5)); };
H.pick = (v) => ({ t: pTitle(v.id) });
const recentOf = (get, n) => { const r = [], l = byDate(DB.flights); for (const x of l) { for (const q of [].concat(get(x))) if (q && r.indexOf(q) < 0) r.push(q); if (r.length >= n) break; } return r.slice(0, n); };
const hit = (q, a) => a.some((z) => String(z || '').toUpperCase().indexOf(q) >= 0);
const grp = (l, f) => { const g = {}; l.forEach((x) => { const k = f(x) || '—'; (g[k] = g[k] || []).push(x); }); return Object.keys(g).sort().map((k) => [k, g[k]]); };
const placeItem = (id, rc) => { const p = DB.places[id] || AP.get(id) || {}, a = AP.get(id) || {}, ia = p.iata || a.iata; return '<button type="button" class="pk' + (rc ? ' rc' : '') + '"' + act('pk', id) + '><big>' + esc(id) + '</big><span class="q"><small>' + esc((ia ? '(' + ia + ') ' : '') + (p.name || a.name || '')) + '</small><small class="x">' + esc([p.city || a.city, p.country || a.country].filter(Boolean).join(', ')) + '</small></span></button>'; };
const pickBody = (k) => {
  const s = L(), q = ui.pq.trim().toUpperCase(); let h = '', az = [];
  const sec = (t, b, id) => '<div class="gh"' + (id ? ' id="gh-' + esc(id) + '"' : '') + '>' + esc(t) + '</div>' + b;
  const mk = (exists) => q && !exists ? '<button type="button" class="mk"' + act('pknew') + '>' + ic('new') + esc(fill(s.create, ui.pq.trim())) + '</button>' : '';
  const cur = k === 'me' ? DB.settings.me : k.indexOf('crew:') === 0 ? F.d.crew[k.slice(5)] : F && F.d[k];
  const clr = cur && !q && k !== 'kind' ? '<button type="button" class="mk"' + act('pk', '') + '>' + ic('x') + esc(s.clear + ': ' + cur) + '</button>' : '';
  if (k === 'ac') {
    const all = Object.keys(DB.aircraft).sort(), it = (a, rc) => '<button type="button" class="pk' + (rc ? ' rc' : '') + '"' + act('pk', a) + '><span class="ph">' + ic('flight') + '</span><span class="q">' + esc(a) + (rc ? '<small style="color:var(--mute)">' + esc(DB.aircraft[a].type) + '</small>' : '') + '</span></button>';
    const l = all.filter((a) => !q || hit(q, [a, DB.aircraft[a].type])), rc = q ? [] : recentOf((x) => DB.aircraft[x.ac] ? x.ac : '', 5); h = mk(DB.aircraft[q]) + clr + (rc.length ? sec(s.recent, rc.map((a) => it(a, 1)).join('')) : '') + grp(l.filter((a) => rc.indexOf(a) < 0), (a) => DB.aircraft[a].type).map(([t, g]) => sec(t, g.map((a) => it(a)).join(''))).join('');
  } else if (k === 'type') {
    const it = (a, rc) => '<button type="button" class="pk' + (rc ? ' rc' : '') + '"' + act('pk', a) + '><span class="ph">' + ic('flight') + '</span><span class="q">' + esc(a) + '<small class="x">' + esc([DB.types[a].make, DB.types[a].model].filter(Boolean).join(', ')) + '</small></span></button>', rc = q ? [] : recentOf((x) => DB.types[x.type] ? x.type : '', 5);
    h = mk(DB.types[q]) + (rc.length ? sec(s.recent, rc.map((a) => it(a, 1)).join('')) : '') + grp(Object.keys(DB.types).filter((a) => rc.indexOf(a) < 0 && (!q || hit(q, [a, DB.types[a].make, DB.types[a].model]))), (a) => a[0]).map(([t, g]) => sec(t, g.map((a) => it(a)).join(''))).join('');
  } else if (k === 'from' || k === 'to') {
    const m = ui.pseg, mine = Object.keys(DB.places).sort(); h = mk(DB.places[q] || AP.has(q));
    if (m === 'mine') { const l = mine.filter((a) => !q || hit(q, [a, DB.places[a].iata, DB.places[a].name, DB.places[a].city])), rc = q ? [] : recentOf((x) => [x.to, x.from], 5), g = grp(l, (a) => a[0]); if (q) l.sort((a, b) => (b.indexOf(q) === 0) - (a.indexOf(q) === 0)); az = q ? [] : g.map((z) => z[0]); h += clr + (rc.length ? sec(s.recent, rc.map((a) => placeItem(a, 1)).join('')) : '') + (q ? l.map((a) => placeItem(a)).join('') : g.map(([t, z]) => sec(t, z.map((a) => placeItem(a)).join(''), t)).join('')); }
    else if (q.length > 1) { const r = [], r2 = []; AP.forEach((p, id) => { if (m === 'icao' ? id.indexOf(q) === 0 : m === 'iata' ? p.iata && p.iata.indexOf(q) === 0 : id.indexOf(q) === 0 || p.iata === q) r.push(id); else if (m === 'all' && r2.length < 60 && hit(q, [p.name, p.city])) r2.push(id); }); h += r.slice(0, 60).concat(r2).slice(0, 80).map((a) => placeItem(a)).join(''); }
  } else if (k === 'kind') h = '<div style="height:20px"></div><div class="card">' + KINDS.map((z) => '<button type="button" class="row"' + act('pk', z) + '>' + ic(KIC[z]) + '<span class="k">' + esc(s.kinds[z]) + '</span>' + (F.d.kind === z ? ic('check') : '') + '</button>').join('') + '</div>';
  else { const n = Object.assign({}, DB.people); DB.flights.forEach((x) => Object.values(x.crew || {}).forEach((p) => { n[p] = 1; })); const all = Object.keys(n).sort((a, b) => a.localeCompare(b)), l = all.filter((a) => !q || hit(q, [a])), rc = q || k === 'me' ? [] : recentOf((x) => [(x.crew || {})[k.slice(5)], ...Object.values(x.crew || {})], 8), it = (a, r) => '<button type="button" class="pk' + (r ? ' rc' : '') + '"' + act('pk', a) + '><span class="q">' + esc(a) + '</span></button>', g = grp(l, (a) => a[0].toUpperCase()); az = q ? [] : g.map((z) => z[0]); h = mk(all.some((a) => a.toUpperCase() === q)) + clr + (rc.length ? sec(s.recent, rc.map((a) => it(a, 1)).join('')) : '') + g.map(([t, z]) => sec(t, z.map((a) => it(a)).join(''), t)).join(''); }
  return h + (az.length > 3 ? '<div class="az" aria-hidden="true">' + az.map((z) => '<button type="button" tabindex="-1"' + act('az', z) + '>' + esc(z) + '</button>').join('') + '</div>' : '');
};
V.pick = (v) => { const s = L(), k = v.id, pl = k === 'from' || k === 'to'; return (k === 'kind' ? '' : searchBox('pq', s.search, ui.pq) + (pl ? '<div class="seg">' + [['mine', s.mine], ['icao', 'ICAO'], ['iata', 'IATA'], ['all', s.all]].map(([a, b]) => '<button type="button"' + act('seg', a) + ' aria-pressed="' + (ui.pseg === a) + '">' + esc(b) + '</button>').join('') + '</div>' : '') + '</div>') + '<div id="pb">' + pickBody(k) + '</div>'; };
I.pq = (v, x, el, ev) => { if (ev === 'change') return; ui.pq = v; const k = topV().id; if ((k === 'from' || k === 'to') && ui.pseg === 'mine' && v.trim().length > 1) { const q = v.trim().toUpperCase(); if (!Object.keys(DB.places).some((a) => hit(q, [a, DB.places[a].iata, DB.places[a].name, DB.places[a].city]))) { ui.pseg = 'all'; segs(); } } $('pb').innerHTML = pickBody(k); scr().scrollTop = 0; };
const segs = () => document.querySelectorAll('.seg button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.x === ui.pseg));
A.seg = (m) => { ui.pseg = m; segs(); $('pb').innerHTML = pickBody(topV().id); const i = $('pq'); if (m !== 'mine' && !ui.pq) i.focus(); };
A.az = (z) => { const e = $('gh-' + z); if (e) e.scrollIntoView(); };
A.pk = (val) => {
  const k = topV().id; if (k === 'me') { DB.settings.me = val; persist(); pop(); return; }
  const d = F.d; if (k.indexOf('crew:') === 0) { const r = k.slice(5); if (val) d.crew[r] = val; else delete d.crew[r]; } else { d[k] = val; if (k === 'ac' && val) { const a = DB.aircraft[val]; if (a && a.type) d.type = a.type; if (/\bSIM|SIMULATOR/i.test(val) && d.kind === 'flight') d.kind = 'sim'; } }
  touch(); pop();
};
A.pknew = () => { const k = topV().id, raw = ui.pq.trim(), v = k === 'me' || k.indexOf('crew:') === 0 ? raw : raw.toUpperCase(); if (k === 'ac') DB.aircraft[v] = { type: F.d.type }; else if (k === 'type') DB.types[v] = { mp: false }; else if (k === 'from' || k === 'to') DB.places[v] = { name: '' }; else DB.people[v] = 1; persist(); A.pk(v); };
A.placei = (id) => push({ v: 'place', id });
