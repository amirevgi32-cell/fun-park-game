/* דרך הכוכבים: חוקים ומסלולים, בלי ציור. אפשר להריץ גם ב-node לבדיקה שכל מסלול עביר.
   המהירות בידי השחקן (מאיצים ומאטים, והיא נשמרת), לכל מסלול כוח משיכה משלו, חמצן נגמר עם הזמן ודלק עם הדרך. המסלולים והשמות מקוריים */
'use strict';
var LW = 1, RL = 2, LANES = 7, JV = 9.7, ROWH = { '1': 1, '2': 2, 'T': 2.1 };
/* # רצפה  . חור  G האצה  S דביק  E מילוי  R אש  I קרח  1/2 קוביות  T מנהרה  J מקפצה  o כוכב */
var P = {
  rest: ['#######', '###o###', '#######'], r2: ['#######', '#######'], in3: ['..###..', '..#o#..', '..###..'],
  wide: ['#######', '#o###o#', '#######', '##o#o##', '#######'],
  mid: ['.#####.', '.##o##.', '.#####.', '.##o##.'],
  snL: ['..###..', '..#o#..', '.###...', '.#o#...', '###....', '#o#....', '###....', '.###...', '..###..'], snR: ['..###..', '..#o#..', '...###.', '...#o#.', '....###', '....#o#', '....###', '...###.', '..###..'],
  line: ['..###..', '...#...', '...o...', '...#...', '...o...', '...#...', '..###..'], zig: ['.###...', '.#.....', '.o.....', '.##....', '..#....', '..o....', '..##...', '...#...', '..###..'],
  g1: ['##ooo##', '.......', '#######'], g2: ['#######', '.......', '.......', '##ooo##'], g3: ['##ooo##', '.......', '.......', '.......', '#######', '#######'], g4: ['#######', '.......', '.......', '.......', '.......', '##ooo##', '#######'], g5: ['##ooo##', '.......', '.......', '.......', '.......', '.......', '#######', '#######'], g6: ['#######', '.......', '.......', '.......', '.......', '.......', '.......', '##ooo##', '#######', '#######'],
  bg3: ['##GGG##', '.......', '.......', '.......', '##ooo##', '#######'], bg5: ['##GGG##', '##GGG##', '.......', '.......', '.......', '.......', '.......', '##ooo##', '#######', '#######'],
  fork: ['##...##', '#o...o#', '##...##', '#o...o#', '##...##', '#######'], twin: ['##...##', '#E...G#', '#o...o#', '.#...#.', '#o...o#', '##...##', '#######'],
  posts: ['#1###1#', '#######', '###1###', '#######', '#1#o#1#', '#######'], gate: ['11#o#11', '#######', '#######', '1#o#111', '#######', '#######', '111#o#1', '#######'],
  pil: ['2##o##2', '#######', '##2#2##', '#######', '2##o##2', '#######'],
  wall: ['##ooo##', '#######', '1111111', '#######', '#######'], wall2: ['#######', '1111111', '11ooo11', '1111111', '#######', '#######'], tall: ['##ooo##', '#######', '2222222', '#######', '#######'],
  steps: ['1111111', '1111111', '2222222', '2o222o2', '#######', '#######', '#######'], stair: ['..111..', '..1o1..', '..222..', '..2o2..', '.......', '#######', '#######', '#######'],
  tun: ['#######', '.#T.T#.', '.#T.T#.', '.#T.T#.', '#######'], tun1: ['#######', '...T...', '...T...', '...T...', '...T...', '#######'], tw: ['#######', '222T222', '222T222', '222T222', '#######'], tw2: ['#######', '2T222T2', '2T222T2', '#######', '###o###', '#######', '222T222', '222T222', '#######'],
  f1: ['#######', 'RRRRRRR', '#ooooo#', '#######'], f2: ['RR#RRRR', 'RR#oRRR', 'RR##RRR', 'RRR#RRR', 'RRR##RR', 'RRRRo#R', '#######'], f3: ['#R#R#R#', '#R#o#R#', '#######', 'R#R#R#R', 'R#o#o#R', '#######'], f22: ['##ooo##', 'RRRRRRR', 'RRRRRRR', '#######', '#######'],
  hop: ['..###..', '.......', '..###..', '.......', '...###.', '.......', '..###..', '#######'], hopL: ['..###..', '.......', '.##....', '.......', '..##...', '.......', '...##..', '.......', '..###..'],
  fly: ['#######', '.......', '.......', '.......', '.###...', '.#o#...', '.......', '.......', '.......', '...###.', '...#o#.', '.......', '.......', '.......', '#######', '##ooo##', '#######'], fly2: ['#######', '.......', '.......', '.......', '.......', '###....', '#o#....', '###....', '.......', '.......', '.......', '.......', '....###', '....#o#', '....###', '.......', '.......', '.......', '#######', '#######'],
  cube: ['#######', '.......', '.......', '..111..', '..1o1..', '.......', '.......', '..222..', '..2o2..', '.......', '.......', '#######', '#######', '#######'],
  pad: ['##JJJ##', '.......', '.......', '.......', '.......', '#######', '##ooo##', '#######'], padw: ['##JJJ##', '#######', '2222222', '2ooooo2', '2222222', '#######', '#######', '#######'],
  boost: ['##GGG##', '##GoG##', '#######'], slow: ['SSSSSSS', 'SSSoSSS', '#######'], stk: ['SS#SSSS', 'SS#SoSS', 'SS##SSS', 'SSS#SSS', '#######'],
  ice: ['IIIIIII', 'II1IIoI', 'IIIIIII', 'IoII1II', 'IIIIIII', '#######'], ice2: ['.IIIII.', '..III..', '..IoI..', '.III...', '.IoI...', '.III...', '..III..'], iceg: ['IIIIIII', 'IIoooII', '.......', 'IIIIIII', 'IIIIIII'],
  E: ['#######', '#EEEEE#', '#EEEEE#', '#######'], Es: ['E#####E', 'E##o##E', '#######'],
  high: ['..111..', '..1o1..', '..111..', '.......', '..111..', '..1o1..', '#######', '#######', '#######'],
  sla: ['1111###', '#######', '#######', '###1111', '#######', '#######', '1111#o#', '#######'], comb: ['#.#.#.#', '#.o.o.#', '#.#.#.#', '#######', '.#.#.#.', '.o.o.o.', '.#.#.#.', '#######'], chk: ['##..###', '#o..##.', '#####..', '..###o#', '..#####', '##o#..#', '####..#', '#######']
};
/* עשרה עולמות, שלושה מסלולים קצרים בכל אחד. g: כוח המשיכה, v: מהירות השיוט. אפשר להגיע עד פי אחת וחצי */
var WORLDS = [
  { n: 'יַעַר הַפִּטְרִיּוֹת', t: [
    { g: 25, v: 8.5, s: 'rest wide g1 mid rest g1 snL rest boost g1 wide' },
    { g: 25, v: 9, s: 'mid g1 posts rest g1 snR wall rest g2 fork rest g1' },
    { g: 22, v: 9, s: 'line g2 fork boost bg3 rest wall snL rest posts g2 mid' }] },
  { n: 'אֶרֶץ הַקֶּרַח', t: [
    { g: 25, v: 9, s: 'rest ice r2 g1 ice2 r2 iceg r2 mid g1 rest' },
    { g: 22, v: 9.5, s: 'boost g3 rest ice E ice2 r2 gate rest iceg snR rest' },
    { g: 28, v: 9.5, s: 'ice r2 wall rest ice2 r2 E hop rest iceg tun rest ice r2' }] },
  { n: 'הַיָּרֵחַ הַקּוֹפֵץ', t: [
    { g: 12, v: 8.5, s: 'rest g3 rest wall g4 rest tall rest g5 wide' },
    { g: 13, v: 9, s: 'rest fly rest tall E cube g5 rest' },
    { g: 11, v: 9, s: 'rest stair fly2 E tall rest cube g6 rest' }] },
  { n: 'מַמְלֶכֶת הַסֻּכָּרִיּוֹת', t: [
    { g: 25, v: 9.5, s: 'rest stk r2 g2 pad rest fork slow r2 padw rest' },
    { g: 24, v: 10, s: 'pad rest sla rest E slow wall rest chk rest pad mid' },
    { g: 28, v: 10, s: 'padw stk r2 steps rest E hop rest gate pad rest' }] },
  { n: 'מִדְבַּר הַפִּירָמִידוֹת', t: [
    { g: 33, v: 10, s: 'rest g1 snL rest boost g2 rest sla rest g1 line rest' },
    { g: 35, v: 10.5, s: 'rest gate boost g2 tw rest E hop rest zig rest g1 mid' },
    { g: 36, v: 10.5, s: 'rest pil boost bg3 chk rest E tw2 rest g1 hopL rest' }] },
  { n: 'עוֹלַם הַמַּיִם', t: [
    { g: 16, v: 9, s: 'rest g3 high rest tun1 rest g4 comb r2 tall rest' },
    { g: 15, v: 9.5, s: 'rest cube E pil rest g4 zig rest fly rest' },
    { g: 17, v: 10, s: 'rest stair g3 tw rest E hopL rest cube bg5 rest' }] },
  { n: 'עִיר הָעֲנָנִים', t: [
    { g: 10, v: 9, s: 'rest g4 rest fly rest tall g5 rest high rest' },
    { g: 11, v: 9.5, s: 'rest fly2 E cube rest g6 line rest' },
    { g: 9, v: 9.5, s: 'rest bg5 stair E fly2 rest tall fly rest' }] },
  { n: 'עִיר הַנֵּאוֹן', t: [
    { g: 28, v: 11, s: 'rest boost g3 pil tw rest sla rest boost bg3 comb rest' },
    { g: 30, v: 11.5, s: 'rest tw2 twin E chk rest boost bg3 steps rest tun rest' },
    { g: 26, v: 12, s: 'rest boost g3 zig rest pil E tw rest hopL rest gate bg3 rest' }] },
  { n: 'הַר הַגַּעַשׁ', t: [
    { g: 32, v: 10.5, s: 'rest f1 r2 f3 rest g2 f2 rest boost f22 rest hop rest' },
    { g: 36, v: 11, s: 'rest f2 r2 f1 E line boost g2 rest f3 chk rest' },
    { g: 38, v: 11, s: 'rest f3 boost bg3 f2 rest E hop r2 f1 tw2 rest' }] },
  { n: 'לֵב הַגָּלַקְסְיָה', t: [
    { g: 13, v: 11, s: 'rest fly r2 f22 rest E tall cube bg5 rest' },
    { g: 36, v: 12, s: 'rest sla boost bg3 f2 rest E hopL rest pil g2 comb rest' },
    { g: 20, v: 12, s: 'rest pad f3 rest high rest E zig tw2 bg5 steps rest wide' }] }
];
var TRACKS = []; WORLDS.forEach(function (w, i) { w.t.forEach(function (t, k) { TRACKS.push({ n: w.n, w: i, k: k, v: t.v, g: t.g, s: t.s }); }); });
function buildTrack(n) {
  var t = TRACKS[n], rows = [], seg = [], i, j = 0; for (i = 0; i < 4; i++) { rows.push('#######'); seg.push(0); }
  t.s.split(' ').forEach(function (w) { var q = P[w]; if (!q) throw new Error('אין קטע ' + w); j++; var f = (n * 7 + j * 3) % 2; q.forEach(function (r) { rows.push(f ? r.split('').reverse().join('') : r); seg.push(j); }); });
  for (i = 0; i < 6; i++) { rows.push('#######'); seg.push(0); } var len = rows.length, e = / E|twin/.test(t.s);
  return { rows: rows, seg: seg, v: t.v, g: t.g, w: t.w, k: t.k, len: len, dist: len * RL * (e ? .9 : 1.5), air: len * RL / t.v * (e ? 1.15 : 1.9), par: Math.round(len * RL / t.v * 1.02) };
}
function Ride(n) { var t = buildTrack(n), me = this; this.n = n; this.t = t; this.stars = []; this.crash = 0; this.ev = [];
  t.rows.forEach(function (r, i) { for (var x = 0; x < 7; x++) if (r[x] === 'o') { var b = 0; /* כוכב על קוביה יושב על הגובה של השכנים */ for (var d = -1; d < 2; d += 2) { var h = ROWH[r[x + d]]; if (h && r[x + d] !== 'T') b = Math.max(b, h); } me.stars.push({ x: x - 3, z: (i + .5) * RL, y: b + .55, on: true, r: i, c: x, h: b }); } });
  this.total = this.stars.length; this.spawn(); }
Ride.prototype = {
  /* כל ניסיון מתחיל מתחילת המסלול */
  spawn: function () { this.x = 0; this.y = 0; this.z = 2.6; this.vx = 0; this.vy = 0; this.v = this.t.v * .7; this.ground = true; this.coy = 0; this.buf = 0; this.ox = 100; this.fu = 100; this.dead = 0; this.won = 0; this.inv = 0; this.pj = true; this.slow = 0; this.bst = 0; this.why = ''; this.got = 0; this.time = 0; this.stars.forEach(function (s) { s.on = true; }); },
  cell: function (row, c) { if (row < 0) return '#'; if (row >= this.t.len) return '#'; if (c < 0 || c > 6) return '.'; var k = this.t.rows[row][c]; if (k === 'o' || k === 'O') { for (var d = -1; d < 2; d += 2) { var q = this.t.rows[row][c + d]; if (q === '1' || q === '2') return q; if (q === 'I' || q === 'S' || q === 'R' && false) return q; } return '#'; } return k; },
  /* הרצפה הגבוהה ביותר מתחת לחללית */
  floor: function (x, z, y) { var row = Math.floor(z / RL), best = -99, kind = '.'; for (var o = -1; o < 2; o++) { var c = Math.floor(x + o * .24 + 3.5), k = this.cell(row, c); if (k === '.') continue; var tops = k === '1' ? [1] : k === '2' ? [2] : k === 'T' ? [0, 2.1] : [0]; for (var i = 0; i < tops.length; i++) if (tops[i] <= y + .34 && (tops[i] > best || tops[i] === best && o === 0)) { best = tops[i]; kind = k; } } return [best, kind]; },
  /* האם נקודה נמצאת בתוך קיר */
  solid: function (x, z, y) { var k = this.cell(Math.floor(z / RL), Math.floor(x + 3.5)), fx = x + 3.5 - Math.floor(x + 3.5); if (k === '1') return y < 1 - .34; if (k === '2') return y < 2 - .34; if (k === 'T') return y < 2.1 - .34 && (fx < .07 || fx > .93); return false; },
  die: function (why) { if (this.dead || this.won) return; this.dead = 1; this.why = why; this.crash++; this.ev.push({ t: why === 'fall' ? 'fall' : why === 'fuel' || why === 'air' ? 'empty' : 'boom' }); },
  step: function (i, dt) {
    this.ev.length = 0; if (this.dead || this.won) { this.dead && this.dead++; if (this.dead && this.why === 'fall') { this.vy -= Math.max(18, this.t.g) * dt; this.y += this.vy * dt; this.z += this.v * dt * .6; } if (this.won) { this.won++; this.z += this.v * dt; this.y += dt * 2.2; } return; }
    this.time += dt; var base = this.t.v, top = base * 1.5, g = this.t.g, f = this.floor(this.x, this.z, this.y), on = this.ground ? f[1] : '', dir = (i.r ? 1 : 0) - (i.l ? 1 : 0), run = this.fu > 0;
    /* מצערת: מאיצים, מאטים, ובלי לגעת המהירות נשמרת */
    if (i.u && run && this.v < top) this.v = Math.min(top, this.v + base * .8 * dt); if (i.d) this.v = Math.max(0, this.v - base * 1.15 * dt);
    if (this.bst > 0) this.bst--; if (on === 'G') { this.bst = 24; this.v = Math.min(base * 1.75, this.v + base * 3 * dt); } else if (this.v > top) this.v = Math.max(top, this.v - base * .35 * dt);
    if (on === 'S' && this.v > base * .5) this.v -= (this.v - base * .45) * 4 * dt; if (!run) this.v = Math.max(0, this.v - base * .6 * dt);
    if (f[1] === 'E' && this.y < .6) { if (this.fu < 97 || this.ox < 97) this.ev.push({ t: 'fill' }); this.fu = Math.min(100, this.fu + 420 * dt); this.ox = Math.min(100, this.ox + 420 * dt); } else { this.fu = Math.max(0, this.fu - 100 * this.v * dt / this.t.dist); this.ox = Math.max(0, this.ox - 100 * dt / this.t.air); }
    if (this.ox <= 0) return this.die('air'); if (!run && this.v < base * .15) return this.die('fuel');
    var grip = on === 'I' ? 3.2 : this.ground ? 13 : 9, tx = dir * (this.ground ? 6 : 5.4); this.vx += (tx - this.vx) * Math.min(1, grip * dt);
    if (i.j && !this.pj) this.buf = .15; else this.buf -= dt; this.pj = i.j; this.coy = this.ground ? .11 : this.coy - dt;
    if (this.buf > 0 && this.coy > 0) { this.vy = JV; this.ground = false; this.coy = this.buf = 0; this.ev.push({ t: 'jump' }); } else if (on === 'J') { this.vy = JV * 1.36; this.ground = false; this.coy = 0; this.ev.push({ t: 'pad' }); }
    if (!i.j && this.vy > JV * .5 && this.vy < JV) this.vy -= g * .8 * dt; /* לחיצה קצרה, קפיצה נמוכה */
    /* הצידה */
    var nx = this.x + this.vx * dt, s = Math.sign(this.vx); if (s && (this.solid(nx + s * .36, this.z + .25, this.y) || this.solid(nx + s * .36, this.z - .25, this.y))) { this.vx = 0; } else this.x = nx;
    /* קדימה */
    var nz = this.z + this.v * dt; if (this.solid(this.x, nz + .42, this.y)) { if (this.v > base * .45) return this.die('boom'); if (this.v > .5) this.ev.push({ t: 'bump' }); this.v = 0; nz = this.z; } /* בנסיעה איטית רק נעצרים */
    for (var o = -1; o < 2; o += 2) if (this.solid(this.x + o * .3, nz + .42, this.y)) { this.x -= o * 2.6 * dt; if (!this.solid(this.x + o * .3, nz + .42, this.y)) continue; this.x -= o * .06; } this.z = nz;
    /* למעלה ולמטה */
    this.vy -= g * dt; var ny = this.y + this.vy * dt, k = this.cell(Math.floor(this.z / RL), Math.floor(this.x + 3.5)); if (k === 'T' && this.y < 1.4 && ny > 1.15) { ny = 1.15; this.vy = Math.min(0, this.vy); }
    f = this.floor(this.x, this.z, this.y); if (this.vy <= 0 && ny <= f[0]) { if (!this.ground && this.vy < -4) this.ev.push({ t: 'land', k: f[1] }); var hit = !this.ground && this.vy < -6 && g < 19 ? -this.vy * .27 : 0; /* כשכוח המשיכה חלש, החללית קופצנית */ ny = f[0]; this.vy = hit; this.ground = !hit; this.coy = .11; if (f[1] === 'R' && !this.inv) return this.die('fire'); } else if (ny < f[0] - .001 && f[0] > -9 && this.vy <= 0) { ny = f[0]; this.vy = 0; this.ground = true; } else this.ground = false; this.y = ny; if (this.y < -1.2) return this.die('fall');
    for (var q = 0; q < this.stars.length; q++) { var a = this.stars[q]; if (a.on && Math.abs(a.z - this.z) < .95 && Math.abs(a.x - this.x) < .72 && Math.abs(a.y - this.y - .3) < 1.05) { a.on = false; this.got++; this.ev.push({ t: 'star', x: a.x, y: a.y, z: a.z }); } }
    if (this.z > (this.t.len - 4) * RL) { this.won = 1; this.ev.push({ t: 'win' }); }
  }
};
if (typeof module !== 'undefined') module.exports = { Ride: Ride, TRACKS: TRACKS, WORLDS: WORLDS, buildTrack: buildTrack, P: P, RL: RL };
