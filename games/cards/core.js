/* שרשרת הצבעים: החוקים, החפיסה, המסע והיריבים. בלי ציור, כדי שאפשר לבדוק לבד */
'use strict';
/* סוגי קלפים: 1-9 מספרים, st עצור, rv סיבוב, pl עוד אחד, d2 קח שניים, ch שרשרת.
   בלי צבע: cc בוחרים צבע, sc שרשרת קשת, kg כתר, t3 כולם לוקחים שלושה, sh מגן */
var NUM = ['1', '2', '3', '4', '5', '6', '7', '8', '9'], WILD = { cc: 1, sc: 1, kg: 1, t3: 1, sh: 1 }, COPIES = { st: 2, rv: 2, pl: 2, d2: 2, ch: 2, cc: 4, sc: 2, kg: 2, t3: 2, sh: 2 };
function makeDeck(kinds) { var D = [], id = 0; for (var c = 0; c < 4; c++) for (var r = 0; r < 2; r++) NUM.forEach(function (k) { D.push({ id: id++, c: c, k: k }); }); kinds.forEach(function (k) { for (var i = 0; i < COPIES[k]; i++) if (WILD[k]) D.push({ id: id++, c: -1, k: k }); else for (var c = 0; c < 4; c++) D.push({ id: id++, c: c, k: k }); }); return D; }
function rng(s) { s = (s % 2147483646) + 1; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }

function Game(o) {
  this.n = o.n; this.rnd = o.rnd || Math.random; this.ev = []; this.deck = this.mix(makeDeck(o.kinds)); this.pile = []; this.hands = []; this.dir = 1; this.pend = 0; this.free = false; this.must = false; this.chain = false; this.phase = 'play'; this.idle = 0; this.win = -1; this.last = null; this.plays = 0;
  for (var p = 0; p < o.n; p++) this.hands.push([]);
  for (var i = 0; i < o.hand; i++) for (p = 0; p < o.n; p++) { if (p === 0 && i >= o.hand - (o.gift || 0)) continue; var c = this.deck.pop(); this.hands[p].push(c); this.ev.push({ t: 'deal', p: p, c: c }); }
  /* הקלף הראשון הוא תמיד מספר */
  for (i = this.deck.length - 1; WILD[this.deck[i].k] || NUM.indexOf(this.deck[i].k) < 0; i--); c = this.deck.splice(i, 1)[0]; this.pile.push(c); this.top = c; this.col = c.c; this.turn = o.first || 0; this.ev.push({ t: 'first', c: c }); this.ev.push({ t: 'turn', p: this.turn });
}
Game.prototype = {
  mix: function (a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(this.rnd() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; },
  next: function (k) { return ((this.turn + this.dir * (k || 1)) % this.n + this.n * 2) % this.n; },
  ok: function (c) {
    if (this.pend) return c.k === 'd2' || c.k === 'kg'; if (this.chain) return c.c === this.col; if (this.free || WILD[c.k]) return true;
    return c.c === this.col || c.k === this.top.k;
  },
  legal: function (p) { var g = this; return this.phase !== 'play' || p !== this.turn ? [] : this.hands[p].filter(function (c) { return g.ok(c); }); },
  take: function (p, n) {
    var got = 0; for (var i = 0; i < n; i++) {
      if (!this.deck.length) { if (this.pile.length < 2) break; var t = this.pile.pop(); this.deck = this.mix(this.pile); this.pile = [t]; this.ev.push({ t: 'mix', n: this.deck.length }); }
      var c = this.deck.pop(); this.hands[p].push(c); this.ev.push({ t: 'draw', p: p, c: c }); got++;
    } return got;
  },
  play: function (p, id, col) {
    if (this.phase !== 'play' || p !== this.turn) return false; var h = this.hands[p], i = h.findIndex(function (c) { return c.id === id; }); if (i < 0 || !this.ok(h[i])) return false; var c = h[i]; if (c.k === 'cc' && !(col >= 0 && col < 4)) return false;
    h.splice(i, 1); this.pile.push(c); this.top = c; this.idle = 0; this.plays++; this.ev.push({ t: 'play', p: p, c: c, chain: this.chain });
    if (this.chain) { this.last = c; if (!this.more(p)) this.close(p); return true; }
    this.free = false; this.must = false; if (c.c >= 0) this.setCol(c.c); if (c.k === 'cc') this.setCol(col);
    if (c.k === 'ch' || c.k === 'sc') { this.chain = true; this.last = null; this.ev.push({ t: 'open', p: p }); if (!this.more(p)) this.close(p); return true; }
    this.effect(p, c); return true;
  },
  more: function (p) { var k = this.col; return this.hands[p].some(function (c) { return c.c === k; }); },
  setCol: function (c) { if (c !== this.col) { this.col = c; this.ev.push({ t: 'col', c: c }); } },
  close: function (p) { if (!this.chain || p !== this.turn) return false; this.chain = false; this.ev.push({ t: 'close', p: p }); var c = this.last; this.last = null; if (c && c.k !== 'ch') this.effect(p, c); else this.effect(p, { k: '0' }); return true; },
  draw: function (p) { if (this.phase !== 'play' || p !== this.turn || this.chain) return false; var n = this.pend || 1; this.pend = 0; this.free = this.must = false; var g = this.take(p, n); this.idle = g ? 0 : this.idle + 1; if (this.idle >= this.n * 2) { /* אין קלפים ואין מהלכים: מנצח מי שנשארו לו הכי פחות */ var b = 0; for (var i = 1; i < this.n; i++) if (this.hands[i].length < this.hands[b].length) b = i; return this.over(b), true; } this.end(0); return true; },
  over: function (p) { this.phase = 'over'; this.win = p; this.ev.push({ t: 'win', p: p }); },
  effect: function (p, c) {
    if (!this.hands[p].length) { if (c.k !== 'pl') return this.over(p); this.ev.push({ t: 'pl', p: p }); this.take(p, 1); return this.end(0); }
    if (c.k === 'pl') { this.must = true; this.ev.push({ t: 'pl', p: p }); return; } if (c.k === 'kg') { this.pend = 0; this.free = true; this.ev.push({ t: 'kg', p: p }); return; }
    if (c.k === 'rv') { this.dir *= -1; this.ev.push({ t: 'dir', d: this.dir }); return this.end(0); } if (c.k === 'd2') { this.pend += 2; this.ev.push({ t: 'pend', n: this.pend, p: p }); return this.end(0); }
    if (c.k === 'st') { this.ev.push({ t: 'stop', p: this.next() }); return this.end(1); }
    if (c.k === 't3') { var back = false; for (var i = 1; i < this.n; i++) { var q = this.next(i), h = this.hands[q], s = h.findIndex(function (x) { return x.k === 'sh'; }); if (s >= 0 && h.length > 1) { var d = h.splice(s, 1)[0]; this.pile.splice(this.pile.length - 1, 0, d); this.ev.push({ t: 'shield', p: q, c: d }); back = true; } else this.take(q, 3); } if (back) this.take(p, 3); }
    this.end(0);
  },
  end: function (skip) { var p = this.turn; this.skip = skip; if (this.hands[p].length === 1) { this.phase = 'call'; this.ev.push({ t: 'one', p: p }); return; } this.go(); },
  /* הכרזת "קלף אחרון". מי ששכח לוקח שני קלפים */
  answer: function (said) { if (this.phase !== 'call') return false; this.phase = 'play'; var p = this.turn; this.ev.push({ t: said ? 'said' : 'forgot', p: p }); if (!said) this.take(p, 2); this.go(); return true; },
  go: function () { this.turn = this.next(1 + this.skip); this.skip = 0; this.ev.push({ t: 'turn', p: this.turn }); },
  /* ---------- יריב מחשב: רואה רק את היד שלו ואת מספר הקלפים של האחרים. lv: 0 קל, 1 בינוני, 2 חזק ---------- */
  best: function (p, skip) { var n = [0, 0, 0, 0]; this.hands[p].forEach(function (c) { if (c.c >= 0 && c.id !== skip) n[c.c]++; }); var b = 0; for (var i = 1; i < 4; i++) if (n[i] > n[b]) b = i; return b; },
  think: function (p, lv) {
    var g = this, L = this.legal(p), h = this.hands[p], R = this.rnd; if (!L.length) return { a: this.chain ? 'close' : 'draw' }; /* יריב קל לפעמים לא שם לב שיש לו קלף מתאים */ if (lv < 2 && !this.chain && !this.free && !this.must && R() < (lv ? .07 : .2)) return { a: 'draw' };
    var pick = function (c) { return { a: 'play', id: c.id, col: c.k === 'cc' ? (lv ? g.best(p, c.id) : h.filter(function (x) { return x.c >= 0; }).map(function (x) { return x.c; })[0] || Math.floor(R() * 4)) : undefined }; };
    if (!lv) return pick(L[Math.floor(R() * L.length)]);
    var cnt = function (k, c) { return h.filter(function (x) { return x.c === k && x.id !== c.id; }).length; }, nx = this.hands[this.next()].length, low = Math.min.apply(null, this.hands.filter(function (x, i) { return i !== p; }).map(function (x) { return x.length; }));
    var score = function (c) {
      if (h.length === 1 && c.k !== 'pl') return 999; var s = 10, n = c.c >= 0 ? cnt(c.c, c) : cnt(g.col, c);
      if (g.chain) { /* בתוך שרשרת רק הקלף האחרון פועל, לכן שומרים לסוף את החזק */ var left = L.length - 1; s = { d2: left ? 2 : 30, st: left ? 3 : 20, rv: 5, pl: left ? 6 : 1, ch: 8 }[c.k] || 10; return s; }
      switch (c.k) { case 'ch': s = n ? 12 + n * 7 : 1; break; case 'sc': s = n > 1 ? 4 + n * 7 : 0; break; case 'd2': s = 14 + (nx < 3 ? 16 : 0); break; case 'st': s = 13 + (nx < 3 ? 12 : 0); break; case 'rv': s = 11 + (nx < 3 && g.n > 2 ? 8 : 0); break; case 'pl': s = h.some(function (x) { return x.id !== c.id && (x.c === c.c || x.k === 'pl' || WILD[x.k]); }) ? 17 : 2; break; case 'kg': s = g.pend ? 20 + g.pend : h.length === 2 ? 40 : 5; break; case 'cc': s = h.length < 4 ? 9 : 3; break; case 't3': s = low < 3 ? 26 : 6; break; case 'sh': s = h.length === 2 ? 12 : .5; break; }
      if (c.c >= 0) s += n * 1.4; return s + (lv < 2 ? R() * 9 : R() * .5);
    };
    var b = L[0], bs = -1; L.forEach(function (c) { var s = score(c); if (s > bs) { bs = s; b = c; } }); return pick(b);
  }
};

var WHO = { pompi: 'פּוֹמְפִּי', gidi: 'גִּידִי', cat: 'מִיצִי', bear: 'דֻּבִּי', fox: 'שׁוּעָלִי', ping: 'פִּינְגִּי' };
/* המסע: בכל תחנה נוסף קלף חדש, כך שלומדים את המשחק צעד אחר צעד */
var ALL = ['st', 'rv', 'pl', 'd2', 'ch', 'cc', 'kg', 'sc', 't3', 'sh'];
var TRIP = [
  { n: 'קָרַחַת הַיַּעַר', o: ['ping'], lv: 0, k: 0, h: 5, th: 0, w: [] },
  { n: 'הַפִּטְרִיּוֹת הַזּוֹהֲרוֹת', o: ['cat'], lv: 0, k: 1, h: 5, th: 0, w: ['st'] },
  { n: 'חוֹף הַשְּׁקִיעָה', o: ['fox', 'ping'], lv: 0, k: 2, h: 6, th: 1, w: ['rv'] },
  { n: 'הַדֶּקֶל הַגָּבוֹהַּ', o: ['bear'], lv: 1, k: 3, h: 6, th: 1, w: ['pl'] },
  { n: 'אֶרֶץ הַסֻּכָּרִיּוֹת', o: ['cat', 'bear'], lv: 1, k: 4, h: 7, th: 2, w: ['d2'] },
  { n: 'הַר הַגְּלִידָה', o: ['gidi'], lv: 1, k: 5, h: 8, th: 2, w: ['ch'] },
  { n: 'הַקֶּרַח הַגָּדוֹל', o: ['ping', 'fox'], lv: 1, k: 6, h: 8, th: 3, w: ['cc'] },
  { n: 'מְעָרַת הַגְּבִישִׁים', o: ['gidi', 'cat', 'bear'], lv: 1, k: 7, h: 8, th: 3, w: ['kg'] },
  { n: 'לֵיל הַפָּנָסִים', o: ['fox', 'gidi'], lv: 2, k: 8, h: 8, th: 4, w: ['sc'] },
  { n: 'הַגַּג שֶׁל הָעִיר', o: ['bear', 'ping', 'fox'], lv: 2, k: 10, h: 8, th: 4, w: ['t3', 'sh'] },
  { n: 'תַּחֲנַת הֶחָלָל', o: ['gidi', 'cat'], lv: 2, k: 10, h: 8, th: 5, w: [] },
  { n: 'גְּמַר הַגַּלַּקְסְיָה', o: ['pompi'], lv: 2, k: 10, h: 8, th: 5, w: [], cup: 1 }
];
if (typeof module !== 'undefined') module.exports = { Game: Game, makeDeck: makeDeck, rng: rng, TRIP: TRIP, ALL: ALL, WILD: WILD, NUM: NUM, WHO: WHO };
