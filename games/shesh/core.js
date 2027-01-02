/* שש-בש: החוקים, היריב והמסע. בלי ציור, כדי שאפשר לבדוק לבד.
   לכל שחקן own[p][k]: כמה כלים במרחק k מהיציאה. 0 יצאו, 1-6 הבית, 25 על הקיר באמצע. הנקודה k של שחקן אחד היא 25-k של השני */
'use strict';
var START = { 24: 2, 13: 5, 8: 3, 6: 5 };
function rng(s) { s = (s % 2147483646) + 1; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
/* הקוביות: הגרלה של המכשיר עצמו. אותה פונקציה לשני השחקנים, והיא לא מקבלת את הלוח, את התור או את רמת הקושי */
var CR = typeof crypto !== 'undefined' && crypto.getRandomValues ? new Uint32Array(1) : null; function fair() { if (!CR) return Math.random(); crypto.getRandomValues(CR); return CR[0] / 4294967296; }
function Game(o) {
  o = o || {}; this.rnd = o.rnd || Math.random; this.dr = o.rnd || fair; this.st = [[0, 0, 0], [0, 0, 0]]; this.own = [new Array(26).fill(0), new Array(26).fill(0)]; var P = o.pos || START, n = 0; for (var k in P) { this.own[0][k] = this.own[1][k] = P[k]; n += P[k]; } this.n = n; this.turn = o.first || 0; this.dice = []; this.roll0 = []; this.phase = 'roll'; this.win = -1; this.pts = 0; this.hist = []; this.moves = 0;
}
Game.prototype = {
  copy: function () { var g = Object.create(Game.prototype); g.own = [this.own[0].slice(), this.own[1].slice()]; g.n = this.n; return g; },
  home: function (p) { var a = this.own[p]; for (var k = 7; k < 26; k++) if (a[k]) return false; return true; },
  /* אפשר להזיז כלי מ-k ב-d? מחזיר לאן, או -1 */
  to: function (p, k, d) { var a = this.own[p]; if (!a[k] || k < 1 || a[25] && k !== 25) return -1; var t = k - d; if (t > 0) return this.own[1 - p][25 - t] >= 2 ? -1 : t; if (!this.home(p)) return -1; if (t < 0) for (var j = k + 1; j < 7; j++) if (a[j]) return -1; return 0; },
  put: function (p, k, t) { var a = this.own[p], b = this.own[1 - p], hit = false; a[k]--; a[t]++; if (t > 0 && b[25 - t] === 1) { b[25 - t] = 0; b[25]++; hit = true; } return hit; },
  /* כמה קוביות אפשר לנצל לכל היותר */
  depth: function (p, D) { if (!D.length) return 0; var best = 0, seen = {}; for (var i = 0; i < D.length; i++) { if (seen[D[i]]) continue; seen[D[i]] = 1; var R = D.slice(0, i).concat(D.slice(i + 1)); for (var k = 25; k > 0; k--) { var t = this.to(p, k, D[i]); if (t < 0) continue; var g = this.copy(); g.put(p, k, t); var v = 1 + g.depth(p, R); if (v > best) best = v; if (best === D.length) return best; } } return best; },
  /* המהלכים המותרים עכשיו. חייבים לנצל כמה שיותר קוביות, ואם רק אחת אפשרית אז את הגדולה */
  legal: function (D) {
    D = D || this.dice; var p = this.turn, L = []; if (this.phase !== 'move' && arguments.length === 0 || !D.length) return L; var mx = this.depth(p, D), seen = {}; if (!mx) return L;
    for (var i = 0; i < D.length; i++) { if (seen[D[i]]) continue; seen[D[i]] = 1; var R = D.slice(0, i).concat(D.slice(i + 1)); for (var k = 25; k > 0; k--) { var t = this.to(p, k, D[i]); if (t < 0) continue; var g = this.copy(); g.put(p, k, t); if (1 + g.depth(p, R) === mx) L.push({ k: k, d: D[i], t: t }); } }
    if (mx === 1 && D.length === 2 && D[0] !== D[1] && !(this.own[p][0] === this.n - 1 && L.every(function (m) { return !m.t; }))) { var b = Math.max(D[0], D[1]); if (L.some(function (m) { return m.d === b; })) L = L.filter(function (m) { return m.d === b; }); } return L;
  },
  die: function () { return 1 + Math.floor(this.dr() * 6); },
  roll: function (a, b) { if (this.phase !== 'roll') return null; a = a || this.die(); b = b || this.die(); var z = this.st[this.turn]; z[0]++; z[1] += a + b; z[2] += a === b ? 1 : 0; this.roll0 = [a, b]; this.dice = a === b ? [a, a, a, a] : [a, b]; this.phase = 'move'; this.hist = []; return this.roll0; },
  move: function (k, d) { var m = this.legal().filter(function (x) { return x.k === k && x.d === d; })[0]; if (!m) return null; var p = this.turn; this.hist.push({ own: [this.own[0].slice(), this.own[1].slice()], dice: this.dice.slice() }); var hit = this.put(p, k, m.t); this.dice.splice(this.dice.indexOf(d), 1); this.moves++; if (this.own[p][0] === this.n) { this.phase = 'over'; this.win = p; this.pts = this.own[1 - p][0] ? 1 : 2; } return { p: p, k: k, t: m.t, d: d, hit: hit }; },
  undo: function () { var h = this.hist.pop(); if (!h || this.phase !== 'move') return false; this.own = h.own; this.dice = h.dice; return true; },
  end: function () { if (this.phase !== 'move' || this.legal().length) return false; this.turn = 1 - this.turn; this.phase = 'roll'; this.dice = []; this.hist = []; return true; },
  /* לאן כלי אחד יכול להגיע, גם בכמה צעדים: {יעד: [קוביות לפי הסדר]} */
  reach: function (k) { var o = {}, g0 = this; (function go(g, k, path) { var L = g.legal(g.dice); L.forEach(function (m) { if (m.k !== k) return; var P = path.concat(m.d); if (!o[m.t] || o[m.t].length > P.length) o[m.t] = P; if (m.t > 0 && g.dice.length > 1) { var h = g.copy(); h.turn = g.turn; h.put(g.turn, k, m.t); if (h.own[1 - g.turn][25] > g.own[1 - g.turn][25]) return; /* מהלך משולב לא עובר דרך אכילה בלי לראות */ h.dice = g.dice.slice(); h.dice.splice(h.dice.indexOf(m.d), 1); go(h, m.t, P); } }); })(Object.assign(this.copy(), { turn: this.turn, dice: this.dice.slice() }), k, []); return o; },
  pips: function (p) { var s = 0; for (var k = 1; k < 26; k++) s += k * this.own[p][k]; return s; },
  /* ---------- היריב ---------- */
  /* כל המצבים שאפשר להגיע אליהם בתור הזה */
  ends: function (p, D) { var out = [], seen = {}, mx = this.depth(p, D); D = D.slice().sort(function (a, b) { return b - a; }); (function go(g, D, path) { var key = g.own[0].join() + '|' + g.own[1].join() + '|' + D.length; if (seen[key]) return; seen[key] = 1; if (path.length === mx) { out.push({ g: g, path: path }); return; } var s = {}; for (var i = 0; i < D.length; i++) { if (s[D[i]]) continue; s[D[i]] = 1; var R = D.slice(0, i).concat(D.slice(i + 1)); for (var k = 25; k > 0; k--) { var t = g.to(p, k, D[i]); if (t < 0) continue; var h = g.copy(); h.put(p, k, t); if (path.length + 1 + h.depth(p, R) < mx) continue; go(h, R, path.concat({ k: k, d: D[i] })); } } })(this, D, []); if (mx === 1 && D.length === 2 && D[0] !== D[1]) { var b = Math.max(D[0], D[1]), q = out.filter(function (x) { return x.path[0].d === b; }); if (q.length) out = q; } return out; },
  value: function (p) {
    var a = this.own[p], b = this.own[1 - p], s = 0, me = this.pips(p), he = this.pips(1 - p); if (a[0] === this.n) return 1e4; s += (he - me) * .55 + a[0] * 4 - b[0] * 4 + b[25] * 13 - a[25] * 13;
    var back = 0, far = 0, k, j; for (k = 25; k > 0; k--) if (a[k]) { back = k; break; } for (k = 25; k > 0; k--) if (b[k]) { far = k; break; } var race = back + far < 25; if (race) { for (k = 7; k < 25; k++) s -= a[k] * .35 * (k - 6); return s + a[0] * 3; }
    var run = 0, hm = 0; for (k = 24; k > 0; k--) { if (a[k] >= 2) { run++; s += k <= 6 ? 5 + (k > 3 ? 2.5 : 0) : k <= 9 ? 3.5 : k >= 19 ? 3 + (k < 23 ? 1.5 : 0) : 1; if (run > 2) s += (run - 2) * 4; if (k <= 6) hm++; if (a[k] > 3) s -= (a[k] - 3) * 1.1; } else run = 0; }
    /* כלי בודד: כמה הטלות פוגעות בו */
    for (k = 1; k < 25; k++) if (a[k] === 1) { var f = 0, h0 = 25 - k; for (j = h0 + 1; j < 26; j++) if (b[j]) { var d = j - h0; if (d <= 6) { f += 11 + (d - 1) * 1.1; } else if (d <= 12) f += d > 11 ? 3 : 6 - (d - 7) * .7; } f = Math.min(f, 30) / 36; s -= f * (25 - k) * .62 * (1 + .12 * this.homePts(1 - p)) + (k <= 6 ? f * 3 : 0); }
    return s + b[25] * hm * 2.6;
  },
  homePts: function (p) { var n = 0; for (var k = 1; k < 7; k++) if (this.own[p][k] >= 2) n++; return n; },
  /* הרמה הקשה: רשת קטנה ששיחקה מאות אלפי משחקים נגד עצמה. היא רואה רק את הלוח ואת הקוביות שכבר הוטלו */
  net: function (p) { /* הסיכוי של p לנצח, כשתורו להטיל */
    var N = NETW(), H = N.h, s = N.s, i, j, w, c, x, z, q; for (j = 0; j < H; j++) s[j] = N.hb[j]; function add(i, x) { w = i * H; for (j = 0; j < H; j++) s[j] += x * N.w[w + j]; }
    for (q = 0; q < 2; q++) { var a = this.own[q ? 1 - p : p]; z = q * 98; for (i = 1; i < 25; i++) { c = a[i]; if (c) { x = z + (i - 1) * 4; add(x, 1); if (c > 1) { add(x + 1, 1); if (c > 2) { add(x + 2, 1); if (c > 3) add(x + 3, (c - 3) / 2); } } } } if (a[25]) add(z + 96, a[25] / 2); if (a[0]) add(z + 97, a[0] / 15); }
    var o = N.ob; for (j = 0; j < H; j++) o += N.v[j] / (1 + Math.exp(-s[j])); return 1 / (1 + Math.exp(-o));
  },
  brain: function () {
    var p = this.turn, E = this.ends(p, this.dice); if (!E.length || !E[0].path.length) return []; E.forEach(function (e) { e.v = e.g.own[p][0] === e.g.n ? 2 : 1 - e.g.net(1 - p); }); E.sort(function (a, b) { return b.v - a.v; }); if (E.length < 2 || E[0].v > 1) return E[0].path;
    /* כמה מהלכים קרובים: בודקים את כל 21 ההטלות האפשריות של השני, לפי הסיכוי האמיתי שלהן */
    var T = E.slice(0, 3).filter(function (e) { return E[0].v - e.v < .035; }); if (T.length < 2) return T[0].path; var t0 = Date.now();
    for (var i = 0; i < T.length; i++) { var s = 0; for (var a = 1; a < 7; a++) for (var b = a; b < 7; b++) { if (Date.now() - t0 > 450) return T[0].path; var X = T[i].g.ends(1 - p, a === b ? [a, a, a, a] : [a, b]), m = 0; X.forEach(function (x) { var q = x.g.own[1 - p][0] === x.g.n ? 1 : 1 - x.g.net(p); if (q > m) m = q; }); if (!X.length) m = 1 - T[i].g.net(p); s += m * (a === b ? 1 : 2); } T[i].w = 1 - s / 36; }
    T.sort(function (a, b) { return b.w - a.w; }); return T[0].path;
  },
  think: function (lv) {
    if (lv > 2) { if (this.n === 15 && typeof NETW === 'function') return this.brain(); lv = 2; }
    var p = this.turn, R = this.rnd, E = this.ends(p, this.dice); if (!E.length || !E[0].path.length) return []; if (!lv && R() < .55) return E[Math.floor(R() * E.length)].path;
    E.forEach(function (e) { e.v = e.g.value(p) + (lv === 0 ? R() * 22 : lv === 1 ? R() * 30 : 0); }); E.sort(function (a, b) { return b.v - a.v; });
    if (lv > 1 && E.length > 1) { /* חזק: בודק גם את התשובה הטובה ביותר של השני לכמה הטלות */ var T = E.slice(0, 4), RO = [[1, 2], [6, 5], [3, 4], [4, 6], [2, 5], [1, 6], [3, 3], [5, 3], [6, 2]]; T.forEach(function (e) { if (e.v > 9000) return; var s = 0; RO.forEach(function (r) { var D = r[0] === r[1] ? [r[0], r[0], r[0], r[0]] : r, w = e.g.value(p) - e.g.value(1 - p), X = r[0] === r[1] ? [] : e.g.ends(1 - p, D), b = -1e9; X.forEach(function (x) { var q = x.g.value(1 - p) - x.g.value(p); if (q > b) b = q; }); s += X.length ? -b : w; }); e.v = e.v * .35 + s / RO.length * .5; }); T.sort(function (a, b) { return b.v - a.v; }); return T[0].path; } return E[0].path;
  }
};
var WHO = { pompi: 'פּוֹמְפִּי', gidi: 'גִּידִי', cat: 'מִיצִי', bear: 'דֻּבִּי', fox: 'שׁוּעָלִי', ping: 'פִּינְגִּי' };
/* המסע: חמש תחנות קצרות שמלמדות חוק אחד בכל פעם, ואחריהן משחקים מלאים */
var TRIP = [
  { n: 'מוֹצִיאִים כֵּלִים', o: 'ping', lv: 0, th: 0, pos: { 1: 1, 2: 1, 3: 1, 4: 1, 5: 1 }, w: 'off' },
  { n: 'הַדֶּרֶךְ הַבַּיְתָה', o: 'cat', lv: 0, th: 0, pos: { 11: 2, 8: 2, 6: 2 }, w: 'home' },
  { n: 'אוֹכְלִים!', o: 'fox', lv: 0, th: 1, pos: { 20: 1, 13: 2, 8: 2, 6: 2 }, w: 'hit' },
  { n: 'בּוֹנִים בַּיִת', o: 'bear', lv: 0, th: 1, pos: { 24: 2, 13: 3, 8: 2, 6: 3 }, w: 'block' },
  { n: 'דּוּבֶּל!', o: 'gidi', lv: 0, th: 2, pos: { 24: 1, 13: 4, 8: 3, 6: 3 }, w: 'dbl' },
  { n: 'הַלּוּחַ הַגָּדוֹל', o: 'ping', lv: 0, th: 2, w: 'full' },
  { n: 'הַקֶּרַח הַגָּדוֹל', o: 'cat', lv: 0, th: 3 }, { n: 'מְעָרַת הַגְּבִישִׁים', o: 'fox', lv: 1, th: 3 }, { n: 'לֵיל הַפָּנָסִים', o: 'bear', lv: 1, th: 4 }, { n: 'הַגַּג שֶׁל הָעִיר', o: 'gidi', lv: 2, th: 4 }, { n: 'תַּחֲנַת הֶחָלָל', o: 'fox', lv: 2, th: 5 }, { n: 'גְּמַר הַגַּלַּקְסְיָה', o: 'pompi', lv: 2, th: 5, cup: 1 }
];
if (typeof module !== 'undefined') globalThis.NETW = require('./brain.js'), module.exports = { Game: Game, fair: fair, rng: rng, TRIP: TRIP, WHO: WHO, START: START };
