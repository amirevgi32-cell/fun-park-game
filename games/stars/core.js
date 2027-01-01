/* דרך הכוכבים: חוקים ומסלולים, בלי ציור. אפשר להריץ גם ב-node לבדיקה שכל מסלול עביר */
'use strict';
var LW = 1, RL = 2, LANES = 7, G = 27, JV = 9.7, ROWH = { '1': 1, '2': 2, 'T': 2.1 };
/* # רצפה  . חור  G האצה  S דביק  E אנרגיה  R אש  I קרח  1/2 קוביות  T מנהרה  J מקפצה  o כוכב  O כוכב גבוה  C נקודת שמירה */
var P = {
  rest: ['#######', '###o###', '#######'], rest2: ['#######', '#######'],
  wide: ['#######', '#o###o#', '#######', '##o#o##', '#######', '###o###'],
  mid: ['.#####.', '.##o##.', '.#####.', '.##o##.', '.#####.'],
  snakeL: ['..###..', '..#o#..', '.###...', '.#o#...', '###....', '#o#....', '###....', '.###...', '..###..'],
  snakeR: ['..###..', '..#o#..', '...###.', '...#o#.', '....###', '....#o#', '....###', '...###.', '..###..'],
  gap1: ['##ooo##', '.......', '#######'], gap2: ['#######', '.......', '.......', '##ooo##', '#######'], gap3: ['##GGG##', '.......', '.......', '.......', '##ooo##', '#######'],
  fork: ['##...##', '#o...o#', '##...##', '#o...o#', '##...##', '#######'], forkE: ['##...##', '#E...o#', '##...##', '#E...o#', '##...##', '#######'],
  posts: ['#1###1#', '#######', '###1###', '#######', '#1#o#1#', '#######'], gate: ['#######', '11#o#11', '#######', '1#o#111', '#######', '111#o#1', '#######'],
  wall: ['##ooo##', '#######', '1111111', '#######', '#######'], wall2: ['#######', '1111111', '11ooo11', '1111111', '#######', '#######'],
  steps: ['#######', '1111111', '1111111', '2222222', '2o222o2', '#######', '#######', '#######'],
  tunnel: ['#######', '.#T.T#.', '.#T.T#.', '.#T.T#.', '.#T.T#.', '#######'], tunnel1: ['#######', '...T...', '...T...', '...T...', '...T...', '...T...', '#######'],
  fire1: ['#######', 'RRRRRRR', '#ooooo#', '#######'], fire2: ['#######', 'RR#RRRR', 'RR#oRRR', 'RR##RRR', 'RRR#RRR', 'RRR##RR', 'RRRRo#R', '#######'], fire3: ['#R#R#R#', '#R#o#R#', '#######', 'R#R#R#R', 'R#o#o#R', '#######'],
  bridge: ['..###..', '...#...', '...o...', '...#...', '...o...', '...#...', '..###..'], bridgeL: ['.###...', '.#.....', '.o.....', '.##....', '..#....', '..o....', '..##...', '...#...', '..###..'],
  hops: ['..###..', '.......', '..###..', '.......', '...###.', '.......', '..###..', '#######'], hops2: ['..###..', '.......', '.##....', '.......', '..##...', '.......', '...##..', '.......', '..###..', '#######'],
  pads: ['#######', '##JJJ##', '.......', '.......', '.......', '.......', '#######', '##ooo##', '#######'], padUp: ['#######', '##JJJ##', '#######', '2222222', '2ooooo2', '2222222', '#######', '#######', '#######'],
  boost: ['##GGG##', '##GoG##', '#######', '#o###o#', '#######'], slow: ['SSSSSSS', 'SSSoSSS', 'SSSSSSS', '#######'], sticky: ['SS#SSSS', 'SS#SoSS', 'SS##SSS', 'SSS#SSS', '#######'],
  ice: ['IIIIIII', 'II1IIoI', 'IIIIIII', 'IoII1II', 'IIIIIII', '#######'], ice2: ['.IIIII.', '..III..', '..IoI..', '.III...', '.IoI...', '.III...', '..III..', '#######'],
  energy: ['##EEE##', '##EEE##', '#######'], energyS: ['E#####E', 'E##o##E', '#######'],
  high: ['#######', '..111..', '..1o1..', '..111..', '.......', '..111..', '..1o1..', '..111..', '#######', '#######'], high2: ['#######', '.11.11.', '.1o.o1.', '.11.11.', '..222..', '..2o2..', '..222..', '.......', '#######', '#######', '#######'],
  slalom: ['1111###', '#######', '#######', '###1111', '#######', '#######', '1111#o#', '#######', '#######'], comb: ['#.#.#.#', '#.o.o.#', '#.#.#.#', '#######', '.#.#.#.', '.o.o.o.', '.#.#.#.', '#######']
};
var TRACKS = [
  { n: 'הַשְּׁבִיל הַזּוֹהֵר', w: 0, v: 9, s: 'rest wide gap1 mid rest gap1 snakeL C energy posts gap1 wide snakeR rest gap2 C energy fork rest gap1 mid rest' },
  { n: 'יַעַר הַפִּטְרִיּוֹת', w: 0, v: 9.5, s: 'rest mid gap1 posts rest wall C energy snakeL gap1 snakeR rest fire1 rest C energy gate rest gap2 bridge rest wall rest' },
  { n: 'גֶּשֶׁר הַגַּחְלִילִיּוֹת', w: 0, v: 10, s: 'rest bridge gap1 fork boost gap2 rest C energy tunnel rest bridgeL rest fire1 hops C energy steps rest posts gap2 wide rest' },
  { n: 'עֵמֶק הַקֶּרַח', w: 1, v: 10, s: 'rest ice rest2 gap1 ice2 rest wall C energyS ice gap2 rest2 mid snakeR rest C energy ice2 rest2 gate rest gap1 ice rest' },
  { n: 'מַגְלְשַׁת הַגְּבִישִׁים', w: 1, v: 10.5, s: 'rest boost gap3 rest slalom rest pads C energy ice hops rest tunnel1 rest2 ice2 C energy wall2 rest2 comb gap2 rest bridgeL rest' },
  { n: 'מְעָרַת הַקַּרְחוֹן', w: 1, v: 11, s: 'rest high rest2 ice gap2 fire2 rest C energy padUp rest slalom ice2 rest hops C energy tunnel gap2 rest2 comb boost gap3 rest' },
  { n: 'גַּן הַסֻּכָּרִיּוֹת', w: 2, v: 10.5, s: 'rest sticky rest2 gap1 pads rest fork C energy slow rest2 fire3 rest gate rest bridge C energy hops rest padUp rest2 snakeL gap2 rest' },
  { n: 'נְהַר הַדְּבַשׁ', w: 2, v: 11, s: 'rest boost gap3 sticky rest fire2 rest2 C energyS high rest slow wall2 rest tunnel1 C energy hops2 rest2 pads rest comb gap2 rest' },
  { n: 'מִגְדַּל הָעֲנָנִים', w: 2, v: 11.5, s: 'rest padUp rest2 high2 rest fire1 slalom C energy bridgeL gap2 rest2 steps rest hops2 rest C energy pads rest2 fire3 gate boost gap3 rest' },
  { n: 'טַבַּעַת הָאֵשׁ', w: 3, v: 11.5, s: 'rest fire1 rest2 fire3 gap2 rest2 fire2 rest C energy pads rest slalom rest2 bridge gap2 C energy fire2 rest2 wall2 comb rest hops rest' },
  { n: 'שְׂדֵה הַמֶּטֶאוֹרִים', w: 3, v: 12, s: 'rest boost gap3 rest2 high2 rest hops2 C energyS fire2 rest2 ice tunnel1 rest padUp rest C energy slalom fire1 comb gap2 rest2 bridgeL rest' },
  { n: 'לֵב הַגָּלַקְסְיָה', w: 3, v: 12.5, s: 'rest fire3 pads rest2 high rest2 hops2 C energy slalom ice2 rest2 fire2 boost gap3 rest C energy padUp rest2 comb tunnel rest2 bridgeL gap2 fire1 rest wide rest' }
];
function buildTrack(n) {
  var t = TRACKS[n], rows = [], cps = [], k = 0; for (var i = 0; i < 4; i++) rows.push('#######');
  var A = t.s.split(' C '), all = [A[0], A[1], A[2], A[1], A[2]].join(' C '); /* חמישה חלקים, והחוזרים מופיעים במראה */
  all.split(' ').forEach(function (w, j) { if (w === 'C') { cps.push(rows.length + 1); rows.push('#######', '#######', '#######'); return; } var q = P[w]; if (!q) throw new Error('אין קטע ' + w); var f = (n * 7 + j * 3 + (j > 30 ? 1 : 0)) % 2; q.forEach(function (r) { rows.push(f ? r.split('').reverse().join('') : r); }); });
  for (i = 0; i < 6; i++) rows.push('#######'); return { rows: rows, cps: cps, v: t.v, w: t.w, len: rows.length };
}
function Ride(n) { var t = buildTrack(n), me = this; this.n = n; this.t = t; this.stars = []; this.got = 0; this.hearts = 5; this.crash = 0; this.cp = 0; this.ev = []; this.time = 0;
  t.rows.forEach(function (r, i) { for (var x = 0; x < 7; x++) if (r[x] === 'o' || r[x] === 'O') { var b = 0; /* כוכב על קוביה יושב על הגובה של השכנים */ for (var d = -1; d < 2; d += 2) { var h = ROWH[r[x + d]]; if (h && r[x + d] !== 'T') b = Math.max(b, h); } me.stars.push({ x: x - 3, z: (i + .5) * RL, y: b + .55, on: true, r: i, c: x, h: b }); } });
  this.total = this.stars.length; this.spawn(); }
Ride.prototype = {
  spawn: function () { var r = this.cp ? this.cp : 1; this.x = 0; this.y = 0; this.z = r * RL + .6; this.vx = 0; this.vy = 0; this.v = this.t.v * .5; this.ground = true; this.coy = 0; this.buf = 0; this.en = 100; this.dead = 0; this.won = 0; this.inv = 60; this.pj = true; this.slow = 0; this.why = ''; },
  cell: function (row, c) { if (row < 0) return '#'; if (row >= this.t.len) return '#'; if (c < 0 || c > 6) return '.'; var k = this.t.rows[row][c]; if (k === 'o' || k === 'O') { for (var d = -1; d < 2; d += 2) { var q = this.t.rows[row][c + d]; if (q === '1' || q === '2') return q; if (q === 'I' || q === 'S' || q === 'R' && false) return q; } return '#'; } return k; },
  /* הרצפה הגבוהה ביותר מתחת לחללית */
  floor: function (x, z, y) { var row = Math.floor(z / RL), best = -99, kind = '.'; for (var o = -1; o < 2; o++) { var c = Math.floor(x + o * .24 + 3.5), k = this.cell(row, c); if (k === '.') continue; var tops = k === '1' ? [1] : k === '2' ? [2] : k === 'T' ? [0, 2.1] : [0]; for (var i = 0; i < tops.length; i++) if (tops[i] <= y + .34 && (tops[i] > best || tops[i] === best && o === 0)) { best = tops[i]; kind = k; } } return [best, kind]; },
  /* האם נקודה נמצאת בתוך קיר */
  solid: function (x, z, y) { var k = this.cell(Math.floor(z / RL), Math.floor(x + 3.5)), fx = x + 3.5 - Math.floor(x + 3.5); if (k === '1') return y < 1 - .34; if (k === '2') return y < 2 - .34; if (k === 'T') return y < 2.1 - .34 && (fx < .07 || fx > .93); return false; },
  die: function (why) { if (this.dead || this.won) return; this.dead = 1; this.why = why; this.crash++; this.hearts--; this.ev.push({ t: why === 'fall' ? 'fall' : why === 'energy' ? 'empty' : 'boom' }); },
  step: function (i, dt) {
    this.ev.length = 0; if (this.dead || this.won) { this.dead && this.dead++; if (this.dead && this.why === 'fall') { this.vy -= G * dt; this.y += this.vy * dt; this.z += this.v * dt * .6; } if (this.won) { this.won++; this.z += this.v * dt; this.y += dt * 2.2; } return; }
    this.time += dt; if (this.inv > 0) this.inv--; var base = this.t.v, f = this.floor(this.x, this.z, this.y), on = this.ground ? f[1] : '', dir = (i.r ? 1 : 0) - (i.l ? 1 : 0);
    var tv = base * (i.t && this.en > 0 ? 1.28 : 1); if (on === 'G') { this.bst = 42; } if (this.bst > 0) { this.bst--; tv = base * 1.5; } if (on === 'S') tv = base * .58; if (this.en <= 0) tv = 2.5; this.v += (tv - this.v) * (tv > this.v ? 3 : 2.2) * dt;
    if (on === 'E') { if (this.en < 99) this.ev.push({ t: 'fill' }); this.en = Math.min(100, this.en + 190 * dt); } else this.en = Math.max(0, this.en - (i.t ? 4.6 : 2.7) * dt);
    if (this.en <= 0) { this.slow += dt; if (this.slow > 1.6) return this.die('energy'); } else this.slow = 0;
    var grip = on === 'I' ? 3.2 : this.ground ? 13 : 9, tx = dir * (this.ground ? 6 : 5.4); this.vx += (tx - this.vx) * Math.min(1, grip * dt);
    if (i.j && !this.pj) this.buf = .15; else this.buf -= dt; this.pj = i.j; this.coy = this.ground ? .11 : this.coy - dt;
    if (this.buf > 0 && this.coy > 0) { this.vy = JV; this.ground = false; this.coy = this.buf = 0; this.ev.push({ t: 'jump' }); } else if (on === 'J') { this.vy = 13.2; this.ground = false; this.coy = 0; this.ev.push({ t: 'pad' }); }
    if (!i.j && this.vy > 5 && this.vy < JV) this.vy -= 22 * dt; /* לחיצה קצרה, קפיצה נמוכה */
    /* הצידה */
    var nx = this.x + this.vx * dt, s = Math.sign(this.vx); if (s && (this.solid(nx + s * .36, this.z + .25, this.y) || this.solid(nx + s * .36, this.z - .25, this.y))) { this.vx = 0; } else this.x = nx;
    /* קדימה */
    var nz = this.z + this.v * dt; if (this.solid(this.x, nz + .42, this.y)) { return this.die('boom'); }
    for (var o = -1; o < 2; o += 2) if (this.solid(this.x + o * .3, nz + .42, this.y)) { this.x -= o * 2.6 * dt; if (!this.solid(this.x + o * .3, nz + .42, this.y)) continue; this.x -= o * .06; } this.z = nz;
    /* למעלה ולמטה */
    this.vy -= G * dt; var ny = this.y + this.vy * dt, k = this.cell(Math.floor(this.z / RL), Math.floor(this.x + 3.5)); if (k === 'T' && this.y < 1.4 && ny > 1.15) { ny = 1.15; this.vy = Math.min(0, this.vy); }
    f = this.floor(this.x, this.z, this.y); if (this.vy <= 0 && ny <= f[0]) { if (!this.ground && this.vy < -4) this.ev.push({ t: 'land', k: f[1] }); ny = f[0]; this.vy = 0; this.ground = true; if (f[1] === 'R' && !this.inv) return this.die('fire'); } else if (ny < f[0] - .001 && f[0] > -9 && this.vy <= 0) { ny = f[0]; this.vy = 0; this.ground = true; } else this.ground = false; this.y = ny; if (this.y < -1.2) return this.die('fall');
    for (var q = 0; q < this.stars.length; q++) { var a = this.stars[q]; if (a.on && Math.abs(a.z - this.z) < .95 && Math.abs(a.x - this.x) < .72 && Math.abs(a.y - this.y - .3) < 1.05) { a.on = false; this.got++; this.en = Math.min(100, this.en + 5); this.ev.push({ t: 'star', x: a.x, y: a.y, z: a.z }); } }
    for (q = 0; q < this.t.cps.length; q++) if (this.t.cps[q] > this.cp && this.z > this.t.cps[q] * RL) { this.cp = this.t.cps[q]; this.ev.push({ t: 'cp' }); }
    if (this.z > (this.t.len - 4) * RL) { this.won = 1; this.ev.push({ t: 'win' }); }
  }
};
if (typeof module !== 'undefined') module.exports = { Ride: Ride, TRACKS: TRACKS, buildTrack: buildTrack, P: P, RL: RL };
