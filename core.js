// Logbook core: storage, night calculation, automatic times, import, export.
// It holds no personal data: flights and private settings live only in the browser.
const DAY = 86400000;
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = (n) => String(n).padStart(2, '0');
const todayIso = () => { const d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
const utcMs = (iso) => { const p = String(iso || '').split('-'); return Date.UTC(+p[0], +p[1] - 1, +p[2]); };
const dur = (s) => { s = String(s == null ? '' : s).trim(); if (!s) return null; if (s.indexOf(':') >= 0) { const p = s.split(':'); return (+p[0] || 0) * 60 + (+p[1] || 0); } const n = parseFloat(s.replace(',', '.')); return isNaN(n) ? null : Math.round(n * 60); };
const clock = (s) => { s = String(s == null ? '' : s).replace(':', '').trim(); if (!/^\d{3,4}$/.test(s)) return null; const h = +s.slice(0, -2), m = +s.slice(-2); return h < 24 && m < 60 ? h * 60 + m : null; };
const hm = (m) => m == null ? '' : Math.floor(m / 60) + ':' + pad(Math.round(m % 60));
const hhmm = (m) => m == null ? '' : pad(Math.floor(m / 60) % 24) + pad(m % 60);
const itNum = (s) => { s = String(s || '').trim(); if (!s) return ''; return s.replace(/\./g, '').replace(',', '.'); };

const T = {
  en: { plan: 'Plan', analyze: 'Analyze', new: 'New Entry', log: 'Logbook', menu: 'Menu', back: 'Back', save: 'Save', saveFlight: 'Save flight', del: 'Delete', delSure: 'Tap again to delete', next: 'Next leg', newFlight: 'New flight', editFlight: 'Flight',
    storeWarn: 'Your data lives only in this browser and could be lost. Make a backup file often.', lastBk: 'Last backup: %s', never: 'never',
    search: 'Search route, aircraft, remarks…', flights: '%d flights', more: 'Show 100 more', noFlights: 'No flights yet. Add one, or import your LogTen export from Menu.',
    sFlight: 'Flight', sTime: 'Time', sCrew: 'Crew', sLand: 'Landings', sOps: 'Operations', sApp: 'Approaches', sNotes: 'Notes', sRem: 'Remarks', remHint: 'The first line shows in the logbook list',
    date: 'Date', fno: 'Flight #', ac: 'Aircraft ID', type: 'Type', from: 'From', route: 'Route', to: 'To', sout: 'Scheduled Out', sin: 'Scheduled In',
    role: 'My role', rPIC: 'PIC', rSIC: 'SIC', rStu: 'Student (dual)', isCmd: 'Commander', isInstr: 'Instructor', isSim: 'Simulator session',
    total: 'Total Time', air: 'Air Time', ifr: 'IFR', act: 'Actual Inst', night: 'Night', cmd: 'Commander', pic: 'PIC', picn: 'PIC Night', picus: 'PICUS', sic: 'SIC', sicn: 'SIC Night', dualr: 'Dual Rcvd', dualg: 'Dual Given', pos: 'POS', mp: 'Multi-Pilot', sim: 'Simulator', war: 'Wartime', solo: 'Solo', xc: 'XC', instr: 'Instructor',
    autoNote: 'Blue values are filled in automatically. Type to change one; clear it to go back to automatic.',
    p1: 'PIC/P1 Crew', p2: 'SIC/P2 Crew', obs: 'Observer', lm: 'Loadmaster', pax: 'Total Pax', payload: 'Payload', fuelA: 'Fuel Aboard', fuelR: 'Fuel Remaining', app: 'Approach', totApp: 'Total approaches (auto)',
    mImport: 'Import from LogTen', mCheck: 'Data check', mBackup: 'Backup', mTypes: 'Landings & Operations', mAc: 'Aircraft & types', mPlaces: 'Places', mPeople: 'People', mSet: 'Settings', mLang: 'Language', mErase: 'Erase all data',
    impHelp: 'Choose one or more files exported from LogTen: "Dynamic Export Flights (Tab)", "Export Places (Tab)", "Export Aircraft" and "Export Aircraft Types". The app recognises each file by its columns. The files are read here on your device and are not sent anywhere.',
    impPick: 'Choose files', impDone: 'Import finished', impNone: 'No LogTen file recognised.', impFlights: 'Flights: %d new, %d already present (skipped)', impPlaces: 'Places: %d', impAc: 'Aircraft: %d', impTypes: 'Aircraft types: %d',
    chkTitle: 'Data check', chkRun: 'Check again', chkNone: 'Import or add flights first.',
    bkHelp: 'A backup file holds all flights, lists and settings. Keep it in Files or Google Drive. You can restore it here at any time.', bkSave: 'Save backup file', bkCopy: 'Copy backup as text', bkCopied: 'Backup copied. Paste it into a note or file to keep it.', bkRestore: 'Restore from backup file', bkRestoreOk: 'Backup restored: %d flights.', bkBad: 'This file is not a valid backup.', bkNoDl: 'Saving files is not available here: use Copy instead.', bkSaved: 'Backup file saved.', bkFail: 'The file was not saved.',
    eraseHelp: 'Deletes every flight and list from this browser. Make a backup first.', eraseSure: 'Tap again to erase everything',
    nightRule: 'Night: minutes after sunset / before sunrise', langName: 'English',
    allFlights: 'All entries', byYear: 'By year', year: 'Year', nFl: 'Flights', mpType: 'Multi-pilot', flightsN: 'flights', missingCoord: 'no coordinates', lat: 'Lat', lon: 'Lon', name: 'Name', role2: 'Times in crew',
    tName: 'Name', tRemove: 'Remove', tAdd: 'Add', tNew: 'New type…', tRemoved: 'Removed', tRestore: 'Restore', tHelp: 'A removed type disappears from the flight form, but counts already logged are kept.',
    reqFields: 'Date, From and To are needed.', saved: 'Flight saved.', nonFlying: 'Non flying',
    mExport: 'Export', exHelp: 'Files are created here on your device. On iPhone you can then choose "Save to Files" or Google Drive.', exXlsx: 'Excel – EASA logbook', exXlsxHelp: 'Pages laid out like the EASA FCL.050 logbook (columns 1–12), with page totals, totals from previous pages and running totals as formulas, so they keep working if you fill rows in by hand.', exRows: 'Rows per page', exBlank: 'Empty pages added at the end', exOwner: 'Name on the title', exCsv: 'CSV – all flights', exCsvHelp: 'Every field of every flight, one row per flight, for Excel or Google Sheets.', exLt: 'File for LogTen (tab text)', exLtHelp: 'Same columns as LogTen\u2019s "Dynamic Export Flights". Not yet tested with LogTen\u2019s import: try it on a copy before relying on it.', exMake: 'Create file', exDone: 'File ready.', exFail: 'The file was not saved.', exBusy: 'Creating…' },
  it: { plan: 'Plan', analyze: 'Analisi', new: 'Nuovo', log: 'Libretto', menu: 'Menu', back: 'Indietro', save: 'Salva', saveFlight: 'Salva volo', del: 'Elimina', delSure: 'Tocca di nuovo per eliminare', next: 'Tratta successiva', newFlight: 'Nuovo volo', editFlight: 'Volo',
    storeWarn: 'I dati sono salvati solo in questo browser e potrebbero andare persi. Fai spesso il backup su file.', lastBk: 'Ultimo backup: %s', never: 'mai',
    search: 'Cerca rotta, aereo, remarks…', flights: '%d voli', more: 'Mostra altri 100', noFlights: 'Nessun volo. Aggiungine uno o importa il tuo export di LogTen dal Menu.',
    sFlight: 'Volo', sTime: 'Tempi', sCrew: 'Equipaggio', sLand: 'Atterraggi', sOps: 'Operazioni', sApp: 'Avvicinamenti', sNotes: 'Note', sRem: 'Remarks', remHint: "La prima riga compare nell'elenco del libretto",
    date: 'Data', fno: 'Numero volo', ac: 'Aereo', type: 'Tipo', from: 'Da', route: 'Rotta', to: 'A', sout: 'Partenza programmata', sin: 'Arrivo programmato',
    role: 'Il mio ruolo', rPIC: 'PIC', rSIC: 'SIC', rStu: 'Allievo (doppio)', isCmd: 'Comandante', isInstr: 'Istruttore', isSim: 'Sessione al simulatore',
    total: 'Tempo totale', air: 'Tempo in volo', ifr: 'IFR', act: 'Strumentale reale', night: 'Notte', cmd: 'Comandante', pic: 'PIC', picn: 'PIC notte', picus: 'PICUS', sic: 'SIC', sicn: 'SIC notte', dualr: 'Doppio ricevuto', dualg: 'Doppio dato', pos: 'POS', mp: 'Multi-pilota', sim: 'Simulatore', war: 'Wartime', solo: 'Solo', xc: 'Navigazione (XC)', instr: 'Istruttore',
    autoNote: 'I valori in blu sono compilati in automatico. Scrivi per cambiarne uno; cancellalo per tornare all\u2019automatico.',
    p1: 'Equipaggio P1', p2: 'Equipaggio P2', obs: 'Osservatore', lm: 'Loadmaster', pax: 'Passeggeri', payload: 'Carico utile', fuelA: 'Carburante a bordo', fuelR: 'Carburante residuo', app: 'Avvicinamento', totApp: 'Totale avvicinamenti (auto)',
    mImport: 'Importa da LogTen', mCheck: 'Controllo dati', mBackup: 'Backup', mTypes: 'Atterraggi e Operazioni', mAc: 'Aerei e tipi', mPlaces: 'Luoghi', mPeople: 'Persone', mSet: 'Impostazioni', mLang: 'Lingua', mErase: 'Cancella tutti i dati',
    impHelp: 'Scegli uno o più file esportati da LogTen: "Dynamic Export Flights (Tab)", "Export Places (Tab)", "Export Aircraft" e "Export Aircraft Types". L\u2019app riconosce ogni file dalle colonne. I file sono letti qui sul tuo dispositivo e non vengono inviati da nessuna parte.',
    impPick: 'Scegli i file', impDone: 'Importazione completata', impNone: 'Nessun file di LogTen riconosciuto.', impFlights: 'Voli: %d nuovi, %d già presenti (saltati)', impPlaces: 'Luoghi: %d', impAc: 'Aerei: %d', impTypes: 'Tipi di aereo: %d',
    chkTitle: 'Controllo dati', chkRun: 'Ricontrolla', chkNone: 'Prima importa o aggiungi dei voli.',
    bkHelp: 'Il file di backup contiene tutti i voli, gli elenchi e le impostazioni. Tienilo in File o su Google Drive. Puoi ripristinarlo qui quando vuoi.', bkSave: 'Salva file di backup', bkCopy: 'Copia il backup come testo', bkCopied: 'Backup copiato. Incollalo in una nota o in un file per conservarlo.', bkRestore: 'Ripristina da file di backup', bkRestoreOk: 'Backup ripristinato: %d voli.', bkBad: 'Questo file non è un backup valido.', bkNoDl: 'Qui non è possibile salvare file: usa Copia.', bkSaved: 'File di backup salvato.', bkFail: 'Il file non è stato salvato.',
    eraseHelp: 'Cancella tutti i voli e gli elenchi da questo browser. Fai prima un backup.', eraseSure: 'Tocca di nuovo per cancellare tutto',
    nightRule: 'Notte: minuti dopo il tramonto / prima dell\u2019alba', langName: 'Italiano',
    allFlights: 'Tutti i voli', byYear: 'Per anno', year: 'Anno', nFl: 'Voli', mpType: 'Multi-pilota', flightsN: 'voli', missingCoord: 'senza coordinate', lat: 'Lat', lon: 'Lon', name: 'Nome', role2: 'Presenze in equipaggio',
    tName: 'Nome', tRemove: 'Togli', tAdd: 'Aggiungi', tNew: 'Nuovo tipo…', tRemoved: 'Tolti', tRestore: 'Ripristina', tHelp: 'Un tipo tolto sparisce dalla scheda del volo, ma i conteggi già registrati restano.',
    reqFields: 'Servono Data, Da e A.', saved: 'Volo salvato.', nonFlying: 'Non volo',
    mExport: 'Esporta', exHelp: 'I file vengono creati qui sul tuo dispositivo. Su iPhone poi puoi scegliere "Salva su File" o Google Drive.', exXlsx: 'Excel – libretto EASA', exXlsxHelp: 'Pagine impaginate come il libretto EASA FCL.050 (colonne 1–12), con totale pagina, totale pagine precedenti e totale progressivo come formule: continuano a funzionare se compili le righe a mano.', exRows: 'Righe per pagina', exBlank: 'Pagine vuote aggiunte in fondo', exOwner: 'Nome nel titolo', exCsv: 'CSV – tutti i voli', exCsvHelp: 'Tutti i campi di tutti i voli, una riga per volo, per Excel o Google Fogli.', exLt: 'File per LogTen (testo con tabulazioni)', exLtHelp: 'Stesse colonne del "Dynamic Export Flights" di LogTen. Non ancora provato con l\u2019importazione di LogTen: provalo su una copia prima di contarci.', exMake: 'Crea il file', exDone: 'File pronto.', exFail: 'Il file non è stato salvato.', exBusy: 'Creazione in corso…' }
};
const LDN = { dto: ['Day T/O', 'Decolli diurni'], nto: ['Night T/O', 'Decolli notturni'], dld: ['Day Ldg', 'Atterraggi diurni'], nld: ['Night Ldg', 'Atterraggi notturni'], tg: ['Touch & Goes', 'Touch & go'], sg: ['Stop & Goes', 'Stop & go'], ga: ['Go Arounds', 'Riattaccate'], fs: ['Full Stops', 'Full stop'], nvto: ['NVG T/O', 'Decolli NVG'], nvld: ['NVG Ldg', 'Atterraggi NVG'], r: ['R (PAR)', 'R (PAR)'], d3: ['3D (Precision)', '3D (di precisione)'], d2: ['2D (Non-Precision)', '2D (non di precisione)'] };
const TIMEK = ['total', 'air', 'ifr', 'act', 'night', 'cmd', 'pic', 'picn', 'picus', 'sic', 'sicn', 'dualr', 'dualg', 'pos', 'mp', 'sim', 'war', 'solo', 'xc', 'instr'];
const CREWK = ['cmd', 'instr', 'p1', 'p2', 'obs', 'lm1', 'lm2', 'lm3', 'lm4', 'lm5'];
const code = (label) => String(label || '').split(/\s*[-\u2013]\s*|\s\(/)[0].trim().toUpperCase();

const blank = () => ({ v: 1, flights: [], places: {}, aircraft: {}, types: {}, ldTypes: Object.keys(LDN).map((id) => ({ id, on: true })), opTypes: [], groups: [], sgTree: [], rules: [], people: {}, years: 4, settings: { lang: 'en', nightMin: 30 }, lastBackup: null, check: null });
let DB = blank();
const L = () => T[DB.settings.lang] || T.en;
const li = () => DB.settings.lang === 'it' ? 1 : 0;
const fill = function (s) { let i = 1; const a = arguments; return s.replace(/%[ds]/g, () => a[i++]); };

// ---------- storage (IndexedDB, falls back to localStorage) ----------
const idb = () => new Promise((res, rej) => { try { const r = indexedDB.open('logbook', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); } catch (e) { rej(e); } });
const persist = async () => { const json = JSON.stringify(DB); try { const d = await idb(); await new Promise((res, rej) => { const tx = d.transaction('kv', 'readwrite'); tx.objectStore('kv').put(json, 'db'); tx.oncomplete = res; tx.onerror = () => rej(tx.error); }); } catch (e) { try { localStorage.setItem('logbook-db', json); } catch (e2) {} } };
const restore = async () => { let json = null; try { const d = await idb(); json = await new Promise((res) => { const tx = d.transaction('kv', 'readonly'); const g = tx.objectStore('kv').get('db'); g.onsuccess = () => res(g.result || null); g.onerror = () => res(null); }); } catch (e) {} if (!json) { try { json = localStorage.getItem('logbook-db'); } catch (e) {} } if (json) { try { DB = Object.assign(blank(), JSON.parse(json)); } catch (e) {} } };

// ---------- sun & night ----------
const RAD = Math.PI / 180;
const sunTimes = (day0, lat, lon) => {
  const J0 = day0 / DAY + 2440587.5, n = Math.ceil(J0 - 2451545.0 + 0.0008), Js = n - lon / 360;
  const M = (357.5291 + 0.98560028 * Js) % 360, C = 1.9148 * Math.sin(M * RAD) + 0.02 * Math.sin(2 * M * RAD) + 0.0003 * Math.sin(3 * M * RAD);
  const lam = (M + C + 180 + 102.9372) % 360, Jt = 2451545.0 + Js + 0.0053 * Math.sin(M * RAD) - 0.0069 * Math.sin(2 * lam * RAD);
  const sd = Math.sin(lam * RAD) * Math.sin(23.4397 * RAD), cd = Math.cos(Math.asin(sd));
  const cw = (Math.sin(-0.833 * RAD) - Math.sin(lat * RAD) * sd) / (Math.cos(lat * RAD) * cd);
  if (cw >= 1) return [720, 720]; if (cw <= -1) return [-1e9, 1e9];
  const w = Math.acos(cw) / RAD, toMin = (J) => ((J - 2440587.5) * DAY - day0) / 60000;
  return [toMin(Jt - w / 360), toMin(Jt + w / 360)];
};
const nightMinutes = (dateIso, start, end, a, b, rule) => {
  if (start == null || end == null || !a || !b) return null;
  const len = (end - start + 1440) % 1440, d0 = utcMs(dateIso); let n = 0;
  for (let i = 0; i < len; i++) {
    const f = len ? (i + 0.5) / len : 0, lat = a.lat + (b.lat - a.lat) * f, lon = a.lon + (b.lon - a.lon) * f;
    let t = start + i + 0.5, day = d0; if (t >= 1440) { t -= 1440; day += DAY; }
    const s = sunTimes(day, lat, lon); if (t < s[0] - rule || t > s[1] + rule) n++;
  }
  return n;
};
const isNightAt = (dateIso, t, p, rule) => { if (t == null || !p) return null; const s = sunTimes(utcMs(dateIso), p.lat, p.lon); return t < s[0] - rule || t > s[1] + rule; };

// ---------- automatic filling ----------
// world airport list (airports.txt): code -> { iata, name, city, country, lat, lon, tz }
const AP = new Map();
const loadAirports = (text) => { const lines = text.split('\n'), tzs = lines[0].slice(1).split('|'); for (let i = 1; i < lines.length; i++) { const f = lines[i].split('|'); AP.set(f[0], { iata: f[1], name: f[2], city: f[3], country: f[4], lat: +f[5], lon: +f[6], tz: tzs[+f[7]] }); } };
const place = (icao) => { const p = DB.places[String(icao || '').toUpperCase()]; if (p && isFinite(p.lat) && isFinite(p.lon) && (p.lat || p.lon)) return p; return AP.get(String(icao || '').toUpperCase()) || null; };
const typeOfAc = (ac) => (DB.aircraft[ac] || {}).type || '';
const isMP = (type) => { const t = DB.types[type]; return t ? !!t.mp : false; };
const myName = () => { if (DB.settings.me) return DB.settings.me; const n = {}; DB.flights.forEach((x) => Object.values(x.crew || {}).forEach((v) => { n[v] = (n[v] || 0) + 1; })); let best = '', m = 0; Object.keys(n).forEach((k) => { if (n[k] > m) { m = n[k]; best = k; } }); return best; };
const KINDS = ['flight', 'pos', 'non', 'sim', 'ares', 'asby', 'hres', 'hsby'];
const kindOf = (x) => x.kind || (x.nonFlying ? 'non' : x.isSim ? 'sim' : 'flight');
const gap = (a, b) => a != null && b != null ? (b - a + 1440) % 1440 : null;
const blockOf = (d) => { const a = gap(clock(d.out), clock(d.inn)); return a != null ? a : gap(clock(d.off), clock(d.on)); };
const schedOf = (d) => gap(clock(d.sout), clock(d.sin));
const autoOf = (d) => {
  const a = {}, kind = kindOf(d), tot = blockOf(d);
  if (tot == null || !tot) return a;
  if (kind === 'sim') { a.sim = tot; return a; }
  if (kind === 'pos') { a.pos = tot; return a; }
  if (kind !== 'flight') return a;
  a.total = tot;
  const out = clock(d.out), inn = clock(d.inn), off = clock(d.off), on = clock(d.on);
  const air = gap(off, on); if (air) a.air = air;
  const nt = nightMinutes(d.date, off != null ? off : out, on != null ? on : inn, place(d.from), place(d.to), +DB.settings.nightMin || 0);
  if (nt) a.night = nt;
  const me = myName(), c = d.crew || {}, night = a.night || 0;
  if (me) {
    if (c.p1 === me) { a.pic = tot; if (night) a.picn = night; }
    else if (c.p2 === me) { a.sic = tot; if (night) a.sicn = night; }
    if (c.cmd === me) a.cmd = tot;
    if (c.instr === me) a.instr = tot;
  }
  if (isMP(d.type)) a.mp = tot;
  if (d.from && d.to && d.from !== d.to) a.xc = tot;
  return a;
};
const autoCounts = (d) => {
  if (kindOf(d) !== 'flight') return {};
  const rule = +DB.settings.nightMin || 0, off = clock(d.off) != null ? clock(d.off) : clock(d.out), on = clock(d.on) != null ? clock(d.on) : clock(d.inn);
  const tn = isNightAt(d.date, off, place(d.from), rule), ln = isNightAt(d.date, on, place(d.to), rule);
  const c = {}; if (off != null) c[tn ? 'nto' : 'dto'] = 1; if (on != null) c[ln ? 'nld' : 'dld'] = 1; return c;
};
// copy rules from the setup file, e.g. one landing type also counted as an operation
const applyRules = (x) => { let n = 0; (DB.rules || []).forEach((r) => { if (x.c[r.from] && !x.c[r.to]) { x.c[r.to] = x.c[r.from]; n++; } }); return n; };
// ---------- import ----------
const parseTSV = (text) => {
  text = text.replace(/^\ufeff/, ''); const rows = []; let row = [], f = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"' && f === '') q = true;
    else if (c === '\t') { row.push(f); f = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = ''; }
    else f += c;
  }
  if (f !== '' || row.length) { row.push(f); rows.push(row); }
  return rows;
};
const flightKey = (x) => [x.date, x.from, x.to, x.out, x.ac, x.t.total || 0, x.t.sim || 0].join('|');
const importFlights = (rows) => {
  const h = rows[0].map((s) => s.trim()), idx = {}, seen = {};
  h.forEach((n, i) => { const k = seen[n] ? n + '#2' : n; seen[n] = 1; if (!(k in idx)) idx[k] = i; });
  const col = (r, n) => { const i = idx[n]; return i == null ? '' : String(r[i] == null ? '' : r[i]).trim(); };
  const tmap = { total: 'Total Time', air: 'Air Time', ifr: 'IFR', act: 'Actual Inst', night: 'Night', cmd: 'Commander', pic: 'PIC', picn: 'PIC Night', picus: 'PICUS', sic: 'SIC', sicn: 'SIC Night', dualr: 'Dual Rcvd', dualg: 'Dual Given', pos: 'POS', mp: 'Multi-Pilot', sim: 'Simulator', war: 'Wartime', solo: 'Solo', xc: 'XC', instr: 'Instructor' };
  const cmap = { cmd: 'Commander#2', instr: 'Instructor#2', p1: 'PIC/P1 Crew', p2: 'SIC/P2 Crew', obs: 'Observer', lm1: 'Loadmaster 1', lm2: 'Loadmaster 2', lm3: 'Loadmaster 3', lm4: 'Loadmaster 4', lm5: 'Loadmaster 5 / CV' };
  const lmap = { 'Day T/O': 'dto', 'Night T/O': 'nto', 'Day Ldg': 'dld', 'Night Ldg': 'nld', 'Touch & Goes': 'tg', 'Stop & Goes': 'sg', 'Go Arounds': 'ga', 'Full Stops': 'fs', 'NVG T/O': 'nvto', 'NVG Ldg': 'nvld', 'R (PAR)': 'r', '3D (Precision)': 'd3', '2D (Non-Precision)': 'd2' };
  const a0 = h.indexOf('Day T/O'), a1 = h.indexOf('Approach 1');
  const countCols = [];
  for (let i = a0; i >= 0 && i < (a1 > 0 ? a1 : h.length); i++) {
    const n = h[i]; if (!n) continue;
    if (/^TOT IFR APP/i.test(n)) continue;
    if (lmap[n]) { countCols.push([i, lmap[n]]); continue; }
    const cd = code(n); let t = DB.opTypes.find((o) => code(o.name) === cd);
    if (!t) { t = { id: 'u' + Math.random().toString(36).slice(2, 8), name: n, on: true }; DB.opTypes.push(t); }
    countCols.push([i, t.id]);
  }
  const have = {}; DB.flights.forEach((x) => { const k = flightKey(x); have[k] = (have[k] || 0) + 1; });
  let added = 0, dup = 0;
  const stats = { totIfrMismatch: 0, nvaCopied: 0 };
  const iTot = h.findIndex((n) => /^TOT IFR APP/i.test(n));
  rows.slice(1).forEach((r) => {
    const date = col(r, 'Date'); if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return;
    const x = { id: 'f' + Math.random().toString(36).slice(2, 10), date, no: col(r, 'Flight #'), ac: col(r, 'Aircraft ID'), type: col(r, 'Aircraft Type'), from: col(r, 'From').toUpperCase(), route: col(r, 'Route'), to: col(r, 'To').toUpperCase(), sout: col(r, 'Scheduled Out'), sin: col(r, 'Scheduled In'), out: col(r, 'Out'), inn: col(r, 'In'), off: col(r, 'Off'), on: col(r, 'On'), t: {}, crew: {}, c: {}, app: [], pax: col(r, 'Total Pax'), payload: itNum(col(r, 'Payload')), fuelA: itNum(col(r, 'Fuel Aboard')), fuelR: itNum(col(r, 'Fuel Remaining')), remarks: col(r, 'Remarks') };
    TIMEK.forEach((k) => { const v = dur(col(r, tmap[k])); if (v) x.t[k] = v; });
    CREWK.forEach((k) => { const v = col(r, cmap[k]); if (v) x.crew[k] = v; });
    countCols.forEach(([i, id]) => { const v = parseInt(String(r[i] || '').trim(), 10); if (v) x.c[id] = (x.c[id] || 0) + v; });
    stats.nvaCopied += applyRules(x);
    if (iTot >= 0) { const tv = parseInt(String(r[iTot] || '').trim(), 10) || 0; const calc = (x.c.r || 0) + (x.c.d3 || 0) + (x.c.d2 || 0); if (tv !== calc) stats.totIfrMismatch++; }
    for (let k = 1; k <= 10; k++) x.app.push(col(r, 'Approach ' + k));
    while (x.app.length && !x.app[x.app.length - 1]) x.app.pop();
    if (x.t.sim) x.isSim = true;
    if (utcMs(date) > utcMs(todayIso()) && !x.t.total && !x.t.sim) x.nonFlying = true;
    if (x.ac && x.type && !DB.aircraft[x.ac]) DB.aircraft[x.ac] = { type: x.type };
    if (x.type && !DB.types[x.type]) DB.types[x.type] = { mp: !!x.t.mp };
    else if (x.type && x.t.mp) DB.types[x.type].mp = true;
    const k = flightKey(x); if (have[k]) { have[k]--; dup++; return; } DB.flights.push(x); added++;
  });
  DB.importStats = stats;
  return [added, dup];
};
const importPlaces = (rows) => {
  const h = rows[0].map((s) => s.trim()), i = (n) => h.indexOf(n); let n = 0; const dups = {};
  rows.slice(1).forEach((r) => {
    const id = String(r[i('ICAO ID')] || '').trim().toUpperCase(); if (!id) return;
    if (DB.places[id] && DB.places[id]._imp) dups[id] = 1;
    DB.places[id] = { iata: String(r[i('IATA ID')] || '').trim(), city: String(r[i('City')] || '').trim(), name: String(r[i('Name')] || '').trim(), country: String(r[i('Country')] || '').trim(), lat: parseFloat(r[i('Lat')]), lon: parseFloat(r[i('Lon')]), _imp: 1 }; n++;
  });
  DB.placeDups = Object.keys(dups);
  return n;
};
const importAircraft = (rows) => { const h = rows[0].map((s) => s.trim()); let n = 0; rows.slice(1).forEach((r) => { const id = String(r[h.indexOf('Aircraft ID')] || '').trim(); if (!id) return; const type = String(r[h.indexOf('Type')] || '').trim(); DB.aircraft[id] = Object.assign({}, DB.aircraft[id], { type }); if (type && !DB.types[type]) DB.types[type] = { mp: /Multi/i.test(String(r[h.lastIndexOf('Class')] || '')) }; n++; }); return n; };
const importTypes = (rows) => { const h = rows[0].map((s) => s.trim()); let n = 0; rows.slice(1).forEach((r) => { const ty = String(r[h.indexOf('Type')] || '').trim(); if (!ty) return; const cls = String(r[h.indexOf('Class')] || ''); DB.types[ty] = Object.assign({ mp: /Multi/i.test(cls) }, DB.types[ty], { make: String(r[h.indexOf('Make')] || '').trim(), model: String(r[h.indexOf('Model')] || '').trim(), cls: cls.trim() }); n++; }); return n; };
// ---------- private setup file (operations, expiries, smart groups) ----------
const importSetup = (s) => {
  const map = {};
  (s.opTypes || []).forEach((o) => { let t = DB.opTypes.find((z) => z.id === o.id || code(z.name) === code(o.name)); if (!t) { t = { id: o.id, name: o.name, on: true }; DB.opTypes.push(t); } map[o.id] = t.id; });
  const fix = (v) => JSON.parse(JSON.stringify(v), (k, x) => (k === 'op' || k === 'key' || k === 'to' || k === 'from' || k === 'renew') && typeof x === 'string' && map[x] ? map[x] : k === 'disp' && typeof x === 'string' && x.indexOf('cnt:') === 0 && map[x.slice(4)] ? 'cnt:' + map[x.slice(4)] : x);
  const merge = (cur, add) => { const ids = {}; add.forEach((g) => { ids[g.id] = 1; }); return cur.filter((g) => !ids[g.id]).concat(add); };
  DB.groups = merge(DB.groups || [], fix(s.groups || [])); DB.sgTree = merge(DB.sgTree || [], fix(s.sgTree || [])); DB.rules = fix(s.rules || []);
  if (s.me) DB.settings.me = s.me;
  let n = 0; DB.flights.forEach((x) => { n += applyRules(x); }); if (n) DB.importStats = Object.assign({}, DB.importStats, { nvaCopied: ((DB.importStats || {}).nvaCopied || 0) + n });
  return (s.groups || []).length;
};
const importText = (text) => {
  if (text.replace(/^\ufeff/, '').trim()[0] === '{') { try { const s = JSON.parse(text.replace(/^\ufeff/, '')); return s.type === 'logbook-setup' ? ['setup', importSetup(s)] : null; } catch (e) { return null; } }
  const rows = parseTSV(text).filter((r) => r.some((c) => String(c).trim())); if (!rows.length) return null;
  const h = rows[0].map((s) => s.trim());
  if (h.indexOf('Date') >= 0 && h.indexOf('Total Time') >= 0) return ['flights', importFlights(rows)];
  if (h.indexOf('ICAO ID') >= 0) return ['places', importPlaces(rows)];
  if (h.indexOf('Aircraft ID') >= 0 && h.indexOf('Type') >= 0) return ['aircraft', importAircraft(rows)];
  if (h[0] === 'Type' && h.indexOf('Make') >= 0) return ['types', importTypes(rows)];
  return null;
};

// ---------- data check ----------
const runCheck = () => {
  const f = DB.flights, real = f.filter((x) => !x.nonFlying), L0 = L();
  const sum = (k) => real.reduce((s, x) => s + (x.t[k] || 0), 0);
  const items = [];
  const add = (cls, txt) => items.push([cls, txt]);
  const it = DB.settings.lang === 'it';
  add('ok', (it ? 'Voli: ' : 'Flights: ') + real.length + (it ? ' — tempo totale ' : ' — total time ') + hm(sum('total')) + (it ? ', simulatore ' : ', simulator ') + hm(sum('sim')));
  const noTime = real.filter((x) => !x.t.total && !x.t.sim); if (noTime.length) add('warn', (it ? 'Voli senza tempo: ' : 'Flights without time: ') + noTime.length + ' (' + noTime.slice(0, 6).map((x) => x.date).join(', ') + (noTime.length > 6 ? '…' : '') + ')');
  const noAp = real.filter((x) => !x.isSim && (!x.from || !x.to)); if (noAp.length) add('warn', (it ? 'Voli senza aeroporti: ' : 'Flights without airports: ') + noAp.length);
  const noClock = real.filter((x) => !x.isSim && !x.out && !x.off); if (noClock.length) add('warn', (it ? 'Voli senza orari: ' : 'Flights without clock times: ') + noClock.length);
  const used = {}; real.forEach((x) => { if (x.from) used[x.from] = 1; if (x.to) used[x.to] = 1; });
  const miss = Object.keys(used).filter((k) => !place(k)); if (miss.length) add('warn', (it ? 'Aeroporti senza coordinate (la notte non si calcola): ' : 'Airports without coordinates (night cannot be computed): ') + miss.slice(0, 15).join(', ') + (miss.length > 15 ? '…' : ''));
  if ((DB.placeDups || []).length) add('warn', (it ? 'Luoghi doppi nel file: ' : 'Duplicate places in the file: ') + DB.placeDups.join(', '));
  const nf = f.filter((x) => x.nonFlying); if (nf.length) add('warn', (it ? 'Voci "Non Flying" nel futuro: ' : 'Future "Non Flying" entries: ') + nf.map((x) => x.date + ' ' + (x.remarks || '').split('\n')[0]).join('; '));
  const st = DB.importStats || {}; if (st.totIfrMismatch) add('warn', (it ? 'Voli in cui il vecchio "TOT IFR APP" non tornava con R+3D+2D (ora ricalcolato): ' : 'Flights where the old "TOT IFR APP" did not match R+3D+2D (now recalculated): ') + st.totIfrMismatch);
  const simTot = real.filter((x) => x.t.sim && x.t.total); if (simTot.length) add('warn', (it ? 'Sessioni al simulatore con anche il Tempo totale compilato (nell\u2019Excel EASA contano solo come simulatore): ' : 'Simulator sessions that also have Total Time (in the EASA Excel they count only as simulator): ') + simTot.map((x) => x.date + ' ' + hm(x.t.total)).join(', '));
  if (st.nvaCopied) add('ok', (it ? 'NVG Ldg copiati anche in NVA: ' : 'NVG Ldg also copied into NVA: ') + st.nvaCopied);
  DB.check = { at: new Date().toISOString(), items };
};

// ---------- file saving (Claude page, share sheet, or download) ----------
const saveFile = async (filename, data, mime) => {
  let dl = null;
  if (window.claude && window.claude.use) { try { dl = await Promise.race([window.claude.use('downloads'), new Promise((r) => setTimeout(() => r(null), 4000))]); } catch (e) { dl = null; } }
  if (dl) { await dl.save({ filename, data }); return 'saved'; }
  const blob = data instanceof Blob ? data : new Blob([data], { type: mime || 'application/octet-stream' });
  try { const file = new File([blob], filename, { type: blob.type }); if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: filename }); return 'saved'; } } catch (e) { if (e && e.name === 'AbortError') throw e; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000); return 'saved';
};

// ---------- minimal ZIP (stored) ----------
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc32 = (b) => { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
const makeZip = (files) => {
  const enc = new TextEncoder(), parts = [], cen = []; let off = 0;
  const u16 = (v) => [v & 255, (v >>> 8) & 255], u32 = (v) => [v & 255, (v >>> 8) & 255, (v >>> 16) & 255, (v >>> 24) & 255];
  files.forEach(([name, text]) => {
    const nb = enc.encode(name), db = enc.encode(text), crc = crc32(db);
    const head = [0x50, 0x4b, 3, 4, ...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21), ...u32(crc), ...u32(db.length), ...u32(db.length), ...u16(nb.length), ...u16(0)];
    parts.push(new Uint8Array(head), nb, db);
    cen.push(new Uint8Array([0x50, 0x4b, 1, 2, ...u16(20), ...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21), ...u32(crc), ...u32(db.length), ...u32(db.length), ...u16(nb.length), ...u16(0), ...u16(0), ...u16(0), ...u16(0), ...u32(0), ...u32(off)]), nb);
    off += head.length + nb.length + db.length;
  });
  const cenLen = cen.reduce((s, p) => s + p.length, 0);
  const end = new Uint8Array([0x50, 0x4b, 5, 6, ...u16(0), ...u16(0), ...u16(files.length), ...u16(files.length), ...u32(cenLen), ...u32(off), ...u16(0)]);
  return new Blob(parts.concat(cen, [end]), { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
};

// ---------- Excel in EASA format ----------
const xesc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '');
const COLS = 'A B C D E F G H I J K L M N O P Q R S T U V W X Y Z AA'.split(' ');
const buildEasaXlsx = (flights, rowsPerPage, blankPages, owner) => {
  const S = { head: 1, txt: 2, date: 3, time: 4, int: 5, rem: 6, lab: 7, ttime: 8, tint: 9, title: 10, sign: 11, num: 12 };
  const TIME_C = ['H', 'I', 'J', 'K', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'Z'], INT_C = ['M', 'N', 'O', 'P'];
  const rows = [], merges = [], breaks = [], heights = {};
  let r = 0;
  const cell = (c, row, v, s, kind, f) => ({ c, row, v, s, kind, f });
  const put = (cells) => rows.push(cells);
  const dateSerial = (iso) => (utcMs(iso) - Date.UTC(1899, 11, 30)) / DAY;
  const tval = (m) => m ? m / 1440 : null;
  const header = () => {
    const r1 = ++r, r2 = ++r, r3 = ++r;
    const nums = [['A', 'A', '1'], ['B', 'C', '2'], ['D', 'E', '3'], ['F', 'G', '4'], ['H', 'J', '5'], ['K', 'K', '6'], ['L', 'L', '7'], ['M', 'P', '8'], ['Q', 'R', '9'], ['S', 'W', '10'], ['X', 'Z', '11'], ['AA', 'AA', '12']];
    const c1 = []; COLS.forEach((c) => c1.push(cell(c, r1, '', S.head, 's'))); nums.forEach(([a, b, t]) => { c1.find((x) => x.c === a).v = t; if (a !== b) merges.push(a + r1 + ':' + b + r1); }); put(c1);
    const g = [['A', 'A', 'DATE (dd/mm/yy)', 1], ['B', 'C', 'DEPARTURE'], ['D', 'E', 'ARRIVAL'], ['F', 'G', 'AIRCRAFT'], ['H', 'I', 'SINGLE-PILOT TIME'], ['J', 'J', 'MULTI-PILOT TIME', 1], ['K', 'K', 'TOTAL TIME OF FLIGHT', 1], ['L', 'L', 'NAME PIC', 1], ['M', 'N', 'TAKE-OFFS'], ['O', 'P', 'LANDINGS'], ['Q', 'R', 'OPERATIONAL CONDITION TIME'], ['S', 'W', 'PILOT FUNCTION TIME'], ['X', 'Z', 'SYNTHETIC TRAINING DEVICES SESSION'], ['AA', 'AA', 'REMARKS AND ENDORSEMENTS', 1]];
    const c2 = []; COLS.forEach((c) => c2.push(cell(c, r2, '', S.head, 's'))); g.forEach(([a, b, t, both]) => { c2.find((x) => x.c === a).v = t; if (both) merges.push(a + r2 + ':' + b + r3); else if (a !== b) merges.push(a + r2 + ':' + b + r2); }); put(c2);
    const sub = { B: 'PLACE', C: 'TIME', D: 'PLACE', E: 'TIME', F: 'MAKE, MODEL, VARIANT', G: 'REGISTRATION', H: 'SE', I: 'ME', M: 'DAY', N: 'NIGHT', O: 'DAY', P: 'NIGHT', Q: 'NIGHT', R: 'IFR', S: 'PIC', T: 'PIC U/S', U: 'CO-PILOT', V: 'DUAL', W: 'INSTRUCTOR', X: 'DATE', Y: 'TYPE', Z: 'TOTAL TIME OF SESSION' };
    put(COLS.map((c) => cell(c, r3, sub[c] || '', S.head, 's')));
    heights[r2] = 30; heights[r3] = 30;
  };
  const flightCells = (x, row) => {
    const t = x.t || {}, c = x.c || {}, cls = ((DB.types[x.type] || {}).cls) || '', me = /multi/i.test(cls);
    const sim = x.isSim || !!t.sim;
    const out = [];
    const add = (col, v, s, kind) => out.push(cell(col, row, v, s, kind));
    add('A', dateSerial(x.date), S.date, 'n');
    if (!sim) {
      const ck = (v) => { const m = clock(v); return m == null ? '' : pad(Math.floor(m / 60)) + ':' + pad(m % 60); };
      add('B', x.from, S.txt, 's'); add('C', ck(x.out || x.off), S.txt, 's'); add('D', x.to, S.txt, 's'); add('E', ck(x.inn || x.on), S.txt, 's');
      add('F', x.type, S.txt, 's'); add('G', x.ac, S.txt, 's');
      const tot = t.total || 0;
      add('H', !t.mp && !me ? tval(tot) : null, S.time, 'n'); add('I', !t.mp && me ? tval(tot) : null, S.time, 'n'); add('J', tval(t.mp), S.time, 'n'); add('K', tval(tot), S.time, 'n');
      add('L', (x.crew || {}).cmd || (x.crew || {}).p1 || '', S.txt, 's');
      add('M', c.dto || null, S.int, 'n'); add('N', c.nto || null, S.int, 'n'); add('O', c.dld || null, S.int, 'n'); add('P', c.nld || null, S.int, 'n');
      add('Q', tval(t.night), S.time, 'n'); add('R', tval(t.ifr), S.time, 'n'); add('S', tval(t.pic), S.time, 'n'); add('T', tval(t.picus), S.time, 'n'); add('U', tval(t.sic), S.time, 'n'); add('V', tval(t.dualr), S.time, 'n'); add('W', tval(t.instr), S.time, 'n');
    } else {
      add('X', dateSerial(x.date), S.date, 'n'); add('Y', x.type || x.ac, S.txt, 's'); add('Z', tval(t.sim || t.total), S.time, 'n');
    }
    add('AA', String(x.remarks || '').replace(/\s*\n\s*/g, ' / '), S.rem, 's');
    const have = {}; out.forEach((o) => { have[o.c] = 1; });
    COLS.forEach((col) => { if (!have[col]) out.push(cell(col, row, null, col === 'AA' ? S.rem : (TIME_C.indexOf(col) >= 0 ? S.time : INT_C.indexOf(col) >= 0 ? S.int : col === 'A' || col === 'X' ? S.date : S.txt), 'n')); });
    return out;
  };
  const list = flights.filter((x) => !x.nonFlying).slice().sort((a, b) => (a.date + (a.out || a.off || '')).localeCompare(b.date + (b.out || b.off || '')));
  const pages = Math.max(1, Math.ceil(list.length / rowsPerPage)) + (+blankPages || 0);
  let prevTotalRow = null;
  r = 0;
  put([cell('A', ++r, (owner ? owner + ' — ' : '') + 'PILOT LOGBOOK (EASA FCL.050)', S.title, 's')]); merges.push('A1:L1'); heights[1] = 22;
  for (let p = 0; p < pages; p++) {
    header();
    const first = r + 1;
    for (let i = 0; i < rowsPerPage; i++) { const x = list[p * rowsPerPage + i]; const row = ++r; put(x ? flightCells(x, row) : COLS.map((col) => cell(col, row, null, col === 'AA' ? S.rem : (TIME_C.indexOf(col) >= 0 ? S.time : INT_C.indexOf(col) >= 0 ? S.int : col === 'A' || col === 'X' ? S.date : S.txt), 'n'))); heights[row] = 18; }
    const last = r, rThis = ++r, rPrev = ++r, rTot = ++r;
    const totRow = (row, label, fn) => { const cs = [cell('A', row, label, S.lab, 's')]; merges.push('A' + row + ':G' + row); TIME_C.forEach((c) => cs.push(cell(c, row, null, S.ttime, 'f', fn(c)))); INT_C.forEach((c) => cs.push(cell(c, row, null, S.tint, 'f', fn(c)))); ['L', 'X', 'Y'].forEach((c) => cs.push(cell(c, row, '', S.lab, 's'))); return cs; };
    const tr1 = totRow(rThis, 'TOTAL THIS PAGE', (c) => 'SUM(' + c + first + ':' + c + last + ')'); tr1.push(cell('AA', rThis, 'I certify that the entries in this log are true.', S.sign, 's'));
    const tr2 = totRow(rPrev, 'TOTAL FROM PREVIOUS PAGES', (c) => prevTotalRow ? c + prevTotalRow : '0');
    const tr3 = totRow(rTot, 'TOTAL TIME', (c) => c + rThis + '+' + c + rPrev); tr3.push(cell('AA', rTot, "PILOT'S SIGNATURE: ______________________", S.sign, 's'));
    put(tr1); put(tr2); put(tr3);
    prevTotalRow = rTot; breaks.push(rTot);
  }
  const widths = { A: 9, B: 7, C: 6, D: 7, E: 6, F: 9, G: 15, H: 6, I: 6, J: 7, K: 7, L: 16, M: 4.5, N: 4.5, O: 4.5, P: 4.5, Q: 6, R: 6, S: 6, T: 6, U: 7, V: 6, W: 8, X: 9, Y: 9, Z: 8, AA: 48 };
  const sheetRows = rows.map((cs) => { const row = cs[0].row; return '<row r="' + row + '"' + (heights[row] ? ' ht="' + heights[row] + '" customHeight="1"' : '') + '>' + cs.sort((a, b) => COLS.indexOf(a.c) - COLS.indexOf(b.c)).map((o) => { const ref = o.c + o.row; if (o.kind === 'f') return '<c r="' + ref + '" s="' + o.s + '"><f>' + xesc(o.f) + '</f></c>'; if (o.v === null || o.v === '' && o.kind !== 's') return '<c r="' + ref + '" s="' + o.s + '"/>'; if (o.kind === 'n') return '<c r="' + ref + '" s="' + o.s + '"><v>' + o.v + '</v></c>'; return o.v === '' ? '<c r="' + ref + '" s="' + o.s + '"/>' : '<c r="' + ref + '" s="' + o.s + '" t="inlineStr"><is><t xml:space="preserve">' + xesc(o.v) + '</t></is></c>'; }).join('') + '</row>'; }).join('');
  const sheet = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><sheetViews><sheetView workbookViewId="0" zoomScale="90"/></sheetViews><sheetFormatPr defaultRowHeight="15"/><cols>' + COLS.map((c, i) => '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + widths[c] + '" customWidth="1"/>').join('') + '</cols><sheetData>' + sheetRows + '</sheetData><mergeCells count="' + merges.length + '">' + merges.map((m) => '<mergeCell ref="' + m + '"/>').join('') + '</mergeCells><pageMargins left="0.3" right="0.3" top="0.4" bottom="0.4" header="0.2" footer="0.2"/><pageSetup paperSize="9" orientation="landscape" fitToWidth="1" fitToHeight="0"/><headerFooter><oddFooter>&amp;LPAGE &amp;P / &amp;N</oddFooter></headerFooter><rowBreaks count="' + breaks.length + '" manualBreakCount="' + breaks.length + '">' + breaks.map((b) => '<brk id="' + b + '" max="16383" man="1"/>').join('') + '</rowBreaks></worksheet>';
  const bd = '<border><left style="thin"/><right style="thin"/><top style="thin"/><bottom style="thin"/><diagonal/></border>';
  const styles = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="3"><numFmt numFmtId="164" formatCode="dd/mm/yy"/><numFmt numFmtId="165" formatCode="[h]:mm;;"/><numFmt numFmtId="166" formatCode="[h]:mm"/></numFmts><fonts count="5"><font><sz val="9"/><name val="Calibri"/></font><font><b/><sz val="7"/><name val="Calibri"/></font><font><sz val="8"/><name val="Calibri"/></font><font><b/><sz val="9"/><name val="Calibri"/></font><font><b/><sz val="12"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFF2F2F2"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border>' + bd + '</borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="13">' +
    '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>' +
    '<xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>' +
    '<xf numFmtId="49" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" shrinkToFit="1"/></xf>' +
    '<xf numFmtId="164" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>' +
    '<xf numFmtId="165" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>' +
    '<xf numFmtId="1" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>' +
    '<xf numFmtId="49" fontId="2" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>' +
    '<xf numFmtId="0" fontId="3" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>' +
    '<xf numFmtId="166" fontId="3" fillId="2" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>' +
    '<xf numFmtId="1" fontId="3" fillId="2" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>' +
    '<xf numFmtId="0" fontId="4" fillId="0" borderId="0" xfId="0" applyFont="1"/>' +
    '<xf numFmtId="0" fontId="3" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>' +
    '<xf numFmtId="1" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1"/>' +
    '</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
  const files = [
    ['[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>'],
    ['_rels/.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
    ['xl/workbook.xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><bookViews><workbookView/></bookViews><sheets><sheet name="Logbook EASA" sheetId="1" r:id="rId1"/></sheets><definedNames><definedName name="_xlnm.Print_Area" localSheetId="0">\'Logbook EASA\'!$A$1:$AA$' + r + '</definedName></definedNames><calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>'],
    ['xl/_rels/workbook.xml.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],
    ['xl/styles.xml', styles],
    ['xl/worksheets/sheet1.xml', sheet]
  ];
  return makeZip(files);
};

// ---------- CSV and LogTen text ----------
const opName = (id) => { const o = DB.opTypes.find((z) => z.id === id); if (o) return o.name; const l = DB.ldTypes.find((z) => z.id === id); return l ? (l.custom ? l.name : LDN[id][0]) : id; };
const flatHeaders = () => {
  const L0 = T.en;
  const base = ['Date', 'Flight #', 'Aircraft ID', 'Aircraft Type', 'From', 'Route', 'To', 'Scheduled Out', 'Scheduled In', 'Out', 'In', 'Off', 'On'];
  const times = ['Total Time', 'Air Time', 'IFR', 'Actual Inst', 'Night', 'Commander', 'PIC', 'PIC Night', 'PICUS', 'SIC', 'SIC Night', 'Dual Rcvd', 'Dual Given', 'POS', 'Multi-Pilot', 'Simulator', 'Wartime', 'Solo', 'XC', 'Instructor'];
  const crew = ['Commander', 'Instructor', 'PIC/P1 Crew', 'SIC/P2 Crew', 'Observer', 'Loadmaster 1', 'Loadmaster 2', 'Loadmaster 3', 'Loadmaster 4', 'Loadmaster 5 / CV'];
  const counts = DB.ldTypes.map((t) => [t.id, t.custom ? t.name : LDN[t.id][0]]).concat(DB.opTypes.map((t) => [t.id, t.name]));
  return { base, times, crew, counts, tail: ['Approach 1', 'Approach 2', 'Approach 3', 'Approach 4', 'Approach 5', 'Approach 6', 'Approach 7', 'Approach 8', 'Approach 9', 'Approach 10', 'Total Pax', 'Payload', 'Fuel Aboard', 'Fuel Remaining', 'Remarks'] };
};
const flatRows = (sep, decimalComma) => {
  const h = flatHeaders(), list = sortedFlights().slice().reverse();
  const head = h.base.concat(h.times, h.crew, h.counts.map((c) => c[1]), h.tail);
  const num = (v) => decimalComma ? String(v || '').replace('.', ',') : String(v || '');
  const body = list.map((x) => [x.date, x.no, x.ac, x.type, x.from, x.route, x.to, x.sout, x.sin, x.out, x.inn, x.off, x.on]
    .concat(TIMEK.map((k) => x.t[k] ? hm(x.t[k]) : ''), CREWK.map((k) => (x.crew || {})[k] || ''), h.counts.map((c) => (x.c || {})[c[0]] || ''),
      Array.from({ length: 10 }, (_, i) => (x.app || [])[i] || ''), [x.pax, num(x.payload), num(x.fuelA), num(x.fuelR), x.remarks]));
  return [head].concat(body);
};
const toCSV = () => '\ufeff' + flatRows(';', true).map((r) => r.map((v) => { v = String(v == null ? '' : v); return /[;"\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(';')).join('\r\n');
const toLogTen = () => flatRows('\t', false).map((r) => r.map((v) => { v = String(v == null ? '' : v); return /[\t"\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join('\t')).join('\n');

// ---------- totals ----------
const totals = (list) => { const t = { n: 0 }; TIMEK.forEach((k) => { t[k] = 0; }); list.forEach((x) => { if (x.nonFlying) return; t.n++; TIMEK.forEach((k) => { t[k] += x.t[k] || 0; }); }); return t; };

