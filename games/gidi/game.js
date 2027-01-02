'use strict';
var cv = document.getElementById('c'), X = cv.getContext('2d');
var lo = document.createElement('canvas'), L = lo.getContext('2d');
var dk = document.createElement('canvas'), DK = dk.getContext('2d');
var W = 0, H = 0, S = 1, vw = 0, vh = 0, oy = 16, u = 1;
var FONT = '"Fredoka","Noto Sans Hebrew","Rubik",sans-serif';

/* ---------- תלת ממד: אם הדפדפן תומך, v3d.js מצייר את העולם והקובץ הזה מצייר רק כפתורים וטקסט ---------- */
var G3 = false; try { G3 = !!window.V3 && V3.init(); } catch (e) { G3 = false; }
function on3() { return G3 && V3.ok; }

/* ---------- saved progress ---------- */
var save = { open: 1, best: 0, snd: true, v: 2 };
try { var j0 = JSON.parse(localStorage.getItem('gidi2') || 'null'); if (j0) for (var k0 in j0) save[k0] = j0[k0]; if (j0 && !j0.v && j0.open >= 8) save.open = 9; } /* מי שסיים את העולם הראשון ממשיך ישר לשני */ catch (e) {}
save.v = 2;
function store() { try { localStorage.setItem('gidi2', JSON.stringify(save)); } catch (e) {} }

/* ---------- sound ---------- */
var AC = null, bus = null, mus = null, nbuf = null;
function audio() {
  if (AC) { if (AC.state === 'suspended' && !document.hidden) AC.resume(); return; }
  var C = window.AudioContext || window.webkitAudioContext;
  if (!C) return;
  AC = new C(); bus = AC.createGain(); bus.gain.value = save.snd ? 0.5 : 0; bus.connect(AC.destination);
  mus = AC.createGain(); mus.gain.value = 0.32; mus.connect(bus);
  nbuf = AC.createBuffer(1, AC.sampleRate * 0.5, AC.sampleRate);
  var d = nbuf.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
}
function tone(type, f0, f1, len, vol, at, out) {
  if (!AC || !save.snd) return;
  var t = at || AC.currentTime, o = AC.createOscillator(), g = AC.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + len);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + len);
  o.connect(g); g.connect(out || bus); o.start(t); o.stop(t + len + 0.02);
}
function noise(len, vol, freq, at, out) {
  if (!AC || !save.snd) return;
  var t = at || AC.currentTime, s = AC.createBufferSource(), g = AC.createGain(), f = AC.createBiquadFilter();
  s.buffer = nbuf; f.type = 'bandpass'; f.frequency.value = freq; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + len);
  s.connect(f); f.connect(g); g.connect(out || bus); s.start(t); s.stop(t + len);
}
function seq(ns, gap, type, vol) { if (AC) ns.forEach(function (n, i) { tone(type, n, n, gap * 1.6, vol, AC.currentTime + i * gap); }); }
function sfx(t, v) {
  if (t === 'jump') tone('square', 200, 520, 0.14, 0.16);
  else if (t === 'ram') { tone('triangle', 180, 420, 0.12, 0.3); noise(0.08, 0.2, 500); }
  else if (t === 'land') noise(0.06, 0.25, 300);
  else if (t === 'jet') noise(0.07, 0.2, 700);
  else if (t === 'shoot') { tone('sine', 500, 1100, 0.13, 0.3); tone('sine', 700, 1500, 0.1, 0.15); }
  else if (t === 'spit') tone('sawtooth', 260, 90, 0.2, 0.16);
  else if (t === 'puff') noise(0.05, 0.15, 1500);
  else if (t === 'hit') tone('square', 160, 80, 0.09, 0.25);
  else if (t === 'kill') { tone('sine', 300, 1200, 0.25, 0.3); tone('triangle', 600, 1800, 0.3, 0.15); }
  else if (t === 'bossdie') { noise(0.5, 0.8, 250); tone('sawtooth', 300, 30, 0.9, 0.3); }
  else if (t === 'die') { seq([440, 370, 311, 233, 165], 0.09, 'square', 0.2); }
  else if (t === 'win') seq([523, 659, 784, 1047, 1319], 0.08, 'square', 0.18);
  else if (t === 'spring') tone('sine', 180, 900, 0.22, 0.35);
  else if (t === 'crack') noise(0.06, 0.2, 900);
  else if (t === 'crumble') noise(0.2, 0.35, 350);
  else if (t === 'tink') tone('triangle', 1400, 1100, 0.08, 0.2);
  else if (t === 'thud') { noise(0.22, 0.7, 120); tone('sine', 110, 45, 0.25, 0.5); }
  else if (t === 'charge') tone('sawtooth', 120, 700, 0.9, 0.08);
  else if (t === 'zap') { noise(0.25, 0.7, 2200); tone('sawtooth', 900, 60, 0.25, 0.2); }
  else if (t === 'tap') tone('triangle', 600, 800, 0.06, 0.3);
  else if (t === 'get') {
    if ('123'.indexOf(v) >= 0) seq(v === '1' ? [988, 1319] : v === '2' ? [988, 1319, 1568] : [784, 988, 1319, 1976], 0.055, 'square', 0.13);
    else seq([523, 784, 1047, 1568], 0.07, 'triangle', 0.4);
  }
}
/* מוזיקה: במסך הפתיחה השיר של גידי עם המילים, ובשלבים הקלטה עליזה. הקבצים בתיקיית music */
var MU = null, muK = '', muHush = false;
function music() {
  var home = state === 'title' || state === 'levels' || state === 'worlds' || state === 'end', k = !save.snd || muHush ? '' : home ? 'song' : LEVELS[lvl].boss ? (LEVELS[lvl].boss % 2 ? 'boss' : 'boss2') : ['cave', 'hill', 'sky'][worldOf(lvl) % 3];
  if (k !== muK) {
    muK = k;
    if (!k) { if (MU) MU.pause(); return; }
    if (!MU) { MU = new Audio(); MU.loop = true; MU.addEventListener('error', function () { /* מנגינה חדשה שעוד לא הגיעה לאפליקציה ישנה */ var b = muK === 'boss2' ? 'boss' : muK === 'hill' || muK === 'sky' ? 'cave' : ''; if (b && MU.src.indexOf(b + '.mp3') < 0) { MU.src = 'music/' + b + '.mp3'; playMu(); } }); }
    if (MU.name !== k) { MU.name = k; MU.src = 'music/' + k + '.mp3'; }
    playMu();
  }
  if (MU) { var v = home ? 0.6 : state === 'pause' || state === 'card' ? 0.16 : 0.34; if (Math.abs(MU.volume - v) > 0.01) MU.volume += Math.max(-0.03, Math.min(0.03, v - MU.volume)); }
}
function playMu() { if (MU && muK) { var q = MU.play(); if (q && q.catch) q.catch(function () {}); } }
['pointerdown', 'touchend', 'keydown'].forEach(function (e) { window.addEventListener(e, function () { if (MU && muK && MU.paused) playMu(); }, true); });
/* מילות השיר: השורה שמנגנת עכשיו, והמילה הנוכחית צבועה */
function lyrics(y, size) {
  if (!MU || muK !== 'song' || MU.paused) return;
  var t = MU.currentTime + 0.06, i, a = null; for (i = 0; i < SONG.length; i++) if (t > SONG[i][0] - 1.1 && t < SONG[i][1] + 0.15) a = SONG[i];
  if (!a) return;
  X.font = '900 ' + Math.round(size) + 'px ' + FONT; var gap = size * 0.34, ws = a[2].map(function (w) { return X.measureText(w[0]).width; }), sum = ws.reduce(function (p, q) { return p + q; }, 0) + gap * (ws.length - 1);
  var k = Math.min(1, W * 0.94 / sum), x = W / 2 + sum * k / 2;
  a[2].forEach(function (w, n) { var now = t >= w[1] && (n + 1 === a[2].length || t < a[2][n + 1][1]); txt(w[0], x - ws[n] * k / 2, y - (now ? size * 0.12 : 0), size * k * (now ? 1.08 : 1), now ? '#ffe25a' : t >= w[1] ? '#9bf5d8' : '#ffffff', 'center', 0.24); x -= (ws[n] + gap) * k; });
}

/* ---------- pixel art ---------- */
var CS = {};
function mk(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
/* draws once, adds a dark outline, keeps the picture for later; flip = facing left */
function spr(id, w, h, fn, flip, noline) {
  var key = id + (flip ? '<' : '');
  if (CS[key]) return CS[key];
  var a = mk(w + 2, h + 2), g = a.getContext('2d');
  if (flip) { g.translate(w + 2, 0); g.scale(-1, 1); }
  g.translate(1, 1);
  fn(function (c, x, y, ww, hh) { g.fillStyle = c; g.fillRect(x, y, ww || 1, hh || 1); });
  if (noline) return (CS[key] = a);
  var o = mk(w + 2, h + 2), q = o.getContext('2d');
  q.drawImage(a, 1, 0); q.drawImage(a, -1, 0); q.drawImage(a, 0, 1); q.drawImage(a, 0, -1);
  q.globalCompositeOperation = 'source-in'; q.fillStyle = '#140d18'; q.fillRect(0, 0, w + 2, h + 2);
  q.globalCompositeOperation = 'source-over'; q.drawImage(a, 0, 0);
  return (CS[key] = o);
}
function put(s, x, y) { L.drawImage(s, Math.round(x) - 1, Math.round(y) - 1); }

/* גידי הגדי: לבן, קרניים, זקנקן וצעיף */
function heroArt(pose, jet) {
  return function (r) {
    var y = pose === 'w1' || pose === 'w3' ? -1 : 0, F = '#f7f2e8', G = '#d8ccbf', N = '#8c7f86', K = '#54434f', o = '#d9a441';
    if (pose === 'w1') { r(G, 5, 12, 2, 2); r(G, 7, 12, 2, 2); r(F, 1, 12, 2, 3); r(F, 10, 12, 2, 3); r(K, 0, 14, 2, 2); r(K, 11, 14, 2, 2); }
    else if (pose === 'w3') { r(G, 2, 12, 2, 2); r(F, 4, 12, 2, 3); r(F, 7, 12, 2, 3); r(G, 9, 12, 2, 2); r(K, 4, 15, 2, 1); r(K, 7, 15, 2, 1); }
    else if (pose === 'j') { r(F, 0, 11, 3, 2); r(F, 9, 11, 4, 2); r(K, 0, 13, 2, 1); r(K, 12, 11, 2, 2); }
    else { r(G, 4, 12, 2, 3); r(G, 7, 12, 1, 3); r(F, 2, 12, 2, 3); r(F, 8, 12, 2, 3); r(K, 2, 15, 2, 1); r(K, 8, 15, 2, 1); }
    r(F, 1, 7 + y, 9, 5); r(F, 0, 6 + y, 2, 2); r(G, 2, 11 + y, 7, 1); r('#ffffff', 3, 7 + y, 4, 1); r(N, 4, 9 + y, 2, 1); r(N, 6, 8 + y, 1, 1);
    if (jet) { r('#bfe6ff', 1, 5 + y, 6, 2); r('#ffffff', 2, 4 + y, 4, 2); }
    r('#7a4fd0', 7, 7 + y, 4, 2); r('#a97cf0', 7, 7 + y, 3, 1); r('#7a4fd0', 5, 8 + y, 2, 2);
    r(F, 7, 2 + y, 5, 5); r('#ffffff', 8, 2 + y, 3, 1); r('#f3b7b0', 11, 4 + y, 3, 3); r('#9c5f62', 13, 4 + y, 1, 1); r(G, 5, 3 + y, 3, 2); r('#f3b7b0', 6, 4 + y, 1, 1);
    r('#2a1b33', 10, 3 + y, 1, 2); r(o, 8, 0 + y, 1, 2); r(o, 7, 0 + y, 1, 1); r('#ffdf95', 10, 0 + y, 1, 2); r(F, 10, 7 + y, 1, 2);
  };
}
function hero(pose, left, jet) { return spr('hero' + pose + (jet ? 'J' : ''), 14, 16, heroArt(pose, jet), left); }

function item(c) {
  if (c === '1') return spr('g1', 12, 12, function (r) { /* תלתן */
    r('#3fbf5a', 2, 1, 4, 4); r('#3fbf5a', 6, 1, 4, 4); r('#3fbf5a', 1, 5, 4, 3); r('#3fbf5a', 7, 5, 4, 3); r('#3fbf5a', 4, 4, 4, 3); r('#9bf0a0', 3, 2, 2, 1); r('#9bf0a0', 7, 2, 2, 1); r('#9bf0a0', 2, 5, 1, 1); r('#1f7d3a', 5, 7, 1, 4); r('#1f7d3a', 6, 10, 2, 1); });
  if (c === '2') return spr('g2', 12, 12, function (r) { /* תות */
    r('#e8395a', 2, 3, 8, 4); r('#e8395a', 3, 7, 6, 2); r('#e8395a', 5, 9, 2, 2); r('#ff8fa0', 3, 4, 2, 1); r('#ffe9a0', 4, 6, 1, 1); r('#ffe9a0', 7, 5, 1, 1); r('#ffe9a0', 6, 8, 1, 1); r('#3fa04a', 3, 1, 6, 2); r('#3fa04a', 5, 0, 1, 1); });
  if (c === '3') return spr('g3', 12, 12, function (r) { /* תפוח זהב */
    r('#ffc93a', 1, 4, 10, 5); r('#ffc93a', 2, 3, 8, 8); r('#fff2a8', 3, 4, 2, 3); r('#d18a1c', 3, 10, 6, 1); r('#7a4a2a', 6, 0, 1, 3); r('#58b84a', 7, 1, 3, 2); });
  if (c === 'h') return spr('hh', 12, 12, function (r) {
    r('#e8334a', 1, 2, 4, 4); r('#e8334a', 7, 2, 4, 4); r('#e8334a', 2, 4, 8, 3); r('#e8334a', 3, 7, 6, 1); r('#e8334a', 4, 8, 4, 1); r('#e8334a', 5, 9, 2, 1); r('#ffb3b8', 2, 3, 2, 2); });
  if (c === 'K') return spr('kk', 12, 13, function (r) { /* פעמון */
    r('#7a4fd0', 4, 0, 4, 2); r('#ffd23e', 4, 2, 4, 1); r('#ffd23e', 3, 3, 6, 4); r('#ffd23e', 2, 7, 8, 2); r('#fff2a8', 4, 3, 1, 5); r('#c98a12', 1, 9, 10, 1); r('#c98a12', 8, 4, 1, 4); r('#7a4a2a', 5, 10, 2, 2); });
  if (c === 'G') return spr('gg', 14, 12, function (r) { /* מקל בועות */
    r('#ff7ab8', 0, 9, 2, 2); r('#ff7ab8', 2, 7, 2, 2); r('#ff7ab8', 4, 5, 2, 2); r('#ffd23e', 6, 1, 5, 1); r('#ffd23e', 6, 6, 5, 1); r('#ffd23e', 5, 2, 1, 4); r('#ffd23e', 11, 2, 1, 4); r('#b9f0ff', 6, 2, 5, 4); r('#ffffff', 7, 2, 2, 1); });
  return spr('jj', 14, 11, function (r) { /* עננון */
    r('#ffffff', 2, 4, 10, 5); r('#ffffff', 4, 1, 5, 4); r('#ffffff', 0, 6, 14, 3); r('#bfe6ff', 1, 9, 12, 1); r('#bfe6ff', 8, 3, 2, 1); r('#2a1b33', 5, 5, 1, 2); r('#2a1b33', 8, 5, 1, 2); r('#ffb0c0', 4, 7, 1, 1); r('#ffb0c0', 9, 7, 1, 1); });
}
function foeSpr(f, t) {
  var a, left = f.d < 0;
  if (f.c === 'w') { a = (t >> 4) & 1; return spr('w' + a, 15, 12, function (r) { /* חילזון */
    r('#9ed46a', a, 9, 14 - a, 3); r('#c8f09a', 2, 9, 10, 1); r('#9ed46a', 11, 5, 3, 5); r('#9ed46a', 11, 2, 1, 4); r('#9ed46a', 13, 2, 1, 4); r('#fff', 11, 1, 1, 2); r('#fff', 13, 1, 1, 2); r('#2a1b33', 12, 8, 2, 1);
    r('#f08a4a', 2, 2, 8, 7); r('#f08a4a', 1, 4, 10, 4); r('#ffc08a', 3, 2, 5, 1); r('#a8482a', 4, 4, 4, 1); r('#a8482a', 4, 5, 1, 3); r('#a8482a', 5, 7, 4, 1); r('#a8482a', 7, 5, 1, 1); }, left); }
  if (f.c === 'b') { a = (t >> 3) % 3; return spr('b' + a, 16, 12, function (r) { /* עש */
    var w = a === 0 ? 0 : a === 1 ? 1 : 3;
    r('#ff9ad0', w, 1, 6 - w, 6); r('#ff9ad0', 10, 1, 6 - w, 6); r('#ffd0ea', w + 1, 2, 2, 2); r('#ffd0ea', 12, 2, 2, 2); r('#c95aa0', w + 1, 7, 5 - w, 3); r('#c95aa0', 10, 7, 5 - w, 3);
    r('#fff0c0', 6, 2, 4, 9); r('#e0b870', 6, 6, 4, 1); r('#e0b870', 6, 9, 4, 1); r('#2a1b33', 6, 3, 1, 2); r('#2a1b33', 9, 3, 1, 2); r('#fff0c0', 5, 0, 1, 2); r('#fff0c0', 10, 0, 1, 2); }); }
  if (f.c === 's') { a = (t >> 4) & 1; return spr('s' + a, 16, 14, function (r) { /* פרח תלוי */
    r('#3f9a4a', 6, 0, 4, 3); r('#ff6a8a', 2, 3, 12, 6); r('#ff6a8a', 0, 5, 3, 5 + a); r('#ff6a8a', 13, 5, 3, 5 + a); r('#ffb0c0', 3, 3, 5, 2); r('#ff6a8a', 4, 9, 3, 3 + a); r('#ff6a8a', 9, 9, 3, 3 + a);
    r('#fff', 4, 5, 3, 3); r('#fff', 9, 5, 3, 3); r('#2a1b33', 5, 6, 1, 2); r('#2a1b33', 10, 6, 1, 2); r('#ffd23e', 7, 8, 2, 2); }); }
  if (f.c === 'm') { a = f.cd < 18 ? 1 : 0; return spr('m' + a, 16, 14, function (r) { /* צפרדע */
    r('#4fae5a', 1, 5, 14, 7); r('#7fdc7a', 2, 5, 11, 2); r('#4fae5a', 2, 1, 4, 5); r('#4fae5a', 9, 1, 4, 5); r('#fff', 3, 2, 3, 3); r('#fff', 10, 2, 3, 3); r('#2a1b33', 5, 3, 1, 2); r('#2a1b33', 12, 3, 1, 2);
    r('#2f7a45', 0, 11, 5, 3); r('#2f7a45', 11, 11, 5, 3); r('#d8f5b0', 5, 9, 7, 4); if (a) { r('#7a2a4a', 6, 7, 8, 4); r('#7ce0ff', 9, 8, 5, 2); } else r('#2a5a35', 6, 8, 8, 1); }, left); }
  if (f.c === 'j') return spr('j0', 15, 14, function (r) { r('#ff5a6e', 2, 2, 11, 5); r('#ff5a6e', 0, 4, 15, 4); r('#fff', 4, 3, 2, 2); r('#fff', 9, 4, 2, 2); r('#f4e6d8', 4, 8, 7, 5); r('#2a1b33', 5, 9, 1, 2); r('#2a1b33', 9, 9, 1, 2); r('#8a5a4a', 3, 13, 3, 1); r('#8a5a4a', 9, 13, 3, 1); });
  if (f.c === 'e') return spr('e0', 16, 12, function (r) { for (var q = 0; q < 6; q++) r('#6a4a3a', q * 2, 3 - (q % 2) * 2, 2, 8); r('#8a6a4a', 1, 4, 10, 7); r('#f0d0a8', 10, 6, 5, 5); r('#2a1b33', 12, 7, 1, 2); r('#2a1b33', 15, 8, 1, 1); r('#6a4a3a', 3, 11, 2, 1); r('#6a4a3a', 9, 11, 2, 1); }, left);
  if (f.c === 'q') return spr('q0', 13, 15, function (r) { r('#ff9a3c', 3, 2, 7, 9); r('#ffd08a', 5, 3, 3, 7); r('#ff7a2a', 4, 11, 5, 2); r('#ff7a2a', 2, 13, 9, 2); r('#fff', 3, 3, 3, 3); r('#fff', 8, 3, 3, 3); r('#2a1b33', 4, 4, 1, 1); r('#2a1b33', 9, 4, 1, 1); });
  if (f.c === 'B' && f.k > 1) { var BC = ['#a7dd72', '#c8b0ff', '#ff7a9a', '#9adfff', '#ff5a6e', '#ffb43a', '#7a5aa8', '#8a98c8'][f.k - 2]; return spr('BB' + f.k + (f.rage ? 1 : 0), 32, 32, function (r) { r(BC, 4, 6, 24, 24); r(BC, 2, 10, 28, 16); r('#fff', 7, 11, 7, 8); r('#fff', 18, 11, 7, 8); r('#2a1b33', 10, 14, 3, 4); r('#2a1b33', 20, 14, 3, 4); r('#2a1b33', 12, 23, 8, 2); r('#ffd23e', 9, 1, 3, 5); r('#ffd23e', 15, 0, 3, 6); r('#ffd23e', 21, 1, 3, 5); if (f.rage) { r('#d0303a', 6, 9, 8, 2); r('#d0303a', 18, 9, 8, 2); } }, left); }
  a = f.cd < 22 ? 1 : 0; var rg = f.hp <= 5 ? 1 : 0;
  return spr('B' + a + rg, 32, 32, function (r) { /* מלך הצפרדעים */
    var c1 = rg ? '#d0703a' : '#3f9a6a', c2 = rg ? '#f5a860' : '#7fdca0', c3 = rg ? '#8a3f2a' : '#226045';
    r('#ffd23e', 9, 0, 3, 5); r('#ffd23e', 15, 0, 3, 5); r('#ffd23e', 21, 0, 3, 5); r('#ffd23e', 9, 4, 15, 3); r('#e8395a', 15, 4, 3, 2);
    r(c1, 2, 12, 28, 14); r(c1, 5, 8, 22, 21); r(c2, 6, 9, 18, 2); r(c1, 3, 5, 8, 9); r(c1, 21, 5, 8, 9); r('#fff', 4, 6, 6, 6); r('#fff', 22, 6, 6, 6); r('#2a1b33', 6, 8, 3, 3); r('#2a1b33', 24, 8, 3, 3);
    r('#f0f8c0', 8, 21, 16, 8); r(c3, 0, 26, 9, 5); r(c3, 23, 26, 9, 5); r(c2, 5, 14, 2, 2); r(c2, 25, 15, 2, 2); r('#ffb0c0', 4, 17, 3, 2); r('#ffb0c0', 25, 17, 3, 2);
    if (a) { r('#7a2a4a', 8, 15, 16, 7); r('#7ce0ff', 11, 18, 10, 3); } else { r(c3, 7, 17, 18, 1); r(c3, 6, 16, 1, 1); r(c3, 25, 16, 1, 1); } });
}

/* ---------- places ---------- */
var TH = [
  { a: '#4a4f8f', hi: '#7f86d0', lo: '#30336a', top: '#38b8a0', top2: '#9bf5d8', s1: '#1b2358', s2: '#2c3a86', s3: '#151b47', st: 'rock', led: '#c79be8', d: 'm' },
  { a: '#6a4a8a', hi: '#a37cc8', lo: '#45305f', top: '#f08ab0', top2: '#ffc8dc', s1: '#33184f', s2: '#5a2c78', s3: '#260f3e', st: 'rock', led: '#8fd0a0', d: 'm' },
  { a: '#3f8a6a', hi: '#72c99a', lo: '#265a48', top: '#b8e05a', top2: '#ecffa0', s1: '#0f3f48', s2: '#1a6464', s3: '#0a2c36', st: 'rock', led: '#f0c070', d: 'm' },
  { a: '#7fb0e0', hi: '#c8eaff', lo: '#4f7fc0', top: '#ffffff', top2: '#ffffff', s1: '#2a4a90', s2: '#4a78c0', s3: '#1f3a74', st: 'ice', led: '#ffd0e8', d: 'c' },
  { a: '#35406f', hi: '#5f70a8', lo: '#212a4c', top: '#5a7fd8', top2: '#a8c8ff', s1: '#0c1030', s2: '#182050', s3: '#080a22', st: 'rock', led: '#8fa8e8', d: 'c' },
  { a: '#8a5a78', hi: '#c48aa8', lo: '#5a3850', top: '#ff9a6a', top2: '#ffd0a0', s1: '#4a1f55', s2: '#7a3570', s3: '#351440', st: 'ice', led: '#ffd27a', d: 'c' },
  /* העולמות 2 עד 9. mc: צבעי הקישוטים, d: סוג הקישוט */
  { a: '#4a7a3a', hi: '#8ac85a', lo: '#2c4f2a', top: '#7ad04a', top2: '#d8ff8a', s1: '#123a4a', s2: '#1f6a5a', s3: '#0a2a34', st: 'rock', led: '#d8a86a', d: 'f', mc: [['#ff6a9a', '#fff0a0'], ['#ffd23e', '#ff8a3a'], ['#8a7aff', '#ffffff']] },
  { a: '#7a6ab8', hi: '#b8a8f0', lo: '#4a3f88', top: '#c8a8ff', top2: '#f4e8ff', s1: '#2a2070', s2: '#7a4fb0', s3: '#1c1452', st: 'rock', led: '#ffc8e8', d: 'c', mc: [['#ffb0e8', '#ffffff'], ['#a8c8ff', '#ffffff'], ['#ffe08a', '#ffffff']] },
  { a: '#2a6f8f', hi: '#5ac0d8', lo: '#174a68', top: '#38d0b0', top2: '#b0ffe8', s1: '#062c50', s2: '#0c5a80', s3: '#041c38', st: 'rock', led: '#ffb08a', d: 'k', mc: [['#ff7a8a', '#ffd0d8'], ['#ffb04a', '#fff0c0'], ['#b07aff', '#e8d8ff']] },
  { a: '#8ab8e8', hi: '#e0f4ff', lo: '#4a80c8', top: '#ffffff', top2: '#ffffff', s1: '#1a3f8a', s2: '#5a90d8', s3: '#12306a', st: 'ice', led: '#a8e8ff', d: 'c', mc: [['#8fe8ff', '#ffffff'], ['#a8a8ff', '#ffffff'], ['#d0f0ff', '#ffffff']] },
  { a: '#9a4a6a', hi: '#e08aa8', lo: '#5f2c48', top: '#ff8a6a', top2: '#ffe0b0', s1: '#4f1a3a', s2: '#90305a', s3: '#380f2a', st: 'rock', led: '#ffe0a0', d: 'm', mc: [['#ff4a5a', '#ffffff'], ['#ffb03a', '#fff6d0'], ['#ff8ad0', '#ffffff']] },
  { a: '#7a5a3a', hi: '#c89a5a', lo: '#4a3424', top: '#e0a03a', top2: '#ffe08a', s1: '#3a1f4a', s2: '#6a3f2a', s3: '#241230', st: 'rock', led: '#c8a0ff', d: 'c', mc: [['#ffb43a', '#ffffff'], ['#3ab0ff', '#ffffff'], ['#3affc8', '#ffffff']] },
  { a: '#3a5a4a', hi: '#6a9a78', lo: '#223a30', top: '#5a9a5a', top2: '#b8e8a0', s1: '#0a2018', s2: '#1a4030', s3: '#061410', st: 'rock', led: '#b8a888', d: 'f', mc: [['#8affc0', '#ffffff'], ['#c08aff', '#ffffff'], ['#ffe07a', '#ffffff']] },
  { a: '#4a5278', hi: '#8a98c8', lo: '#2c3250', top: '#7a8ad8', top2: '#fff0a0', s1: '#141a3a', s2: '#3a4680', s3: '#0c1028', st: 'rock', led: '#ffd84a', d: 'c', mc: [['#ffe14d', '#ffffff'], ['#7ab8ff', '#ffffff'], ['#c8a0ff', '#ffffff']] }
];
function rnd(a, b) { var n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return n - Math.floor(n); }
var lev = null, bgA = null, bgB = null, MX = 16, MY = 3;
function buildPlace(w, th) {
  var c = mk((w.w + MX * 2) * T, (ROWS + MY * 2) * T), g = c.getContext('2d');
  function R(col, x, y, a, b) { g.fillStyle = col; g.fillRect(x, y, a, b); }
  function solid(x, y) { return x < 0 || x >= w.w || y < 0 || y >= ROWS ? (y >= ROWS && x >= 0 && x < w.w ? true : true) : w.g[y][x] === '#'; }
  for (var y = -MY; y < ROWS + MY; y++) for (var x = -MX; x < w.w + MX; x++) {
    var px = (x + MX) * T, py = (y + MY) * T, k = x >= 0 && x < w.w && y >= 0 && y < ROWS ? w.g[y][x] : '#', i;
    if (k === '#') {
      R(th.a, px, py, T, T);
      if (th.st === 'brick') {
        R(th.lo, px, py + 7, T, 1); R(th.lo, px, py + 15, T, 1); R(th.lo, px + 5, py, 1, 7); R(th.lo, px + 12, py + 8, 1, 7);
        R(th.hi, px + 6, py, 9, 1); R(th.hi, px, py + 8, 11, 1);
        if (rnd(x, y) > 0.7) R(th.lo, px + 8, py + 3, 3, 1);
      } else if (th.st === 'ice') {
        R(th.hi, px + 1, py + 1, 5, 1); R(th.hi, px + 1, py + 1, 1, 6); R(th.lo, px, py + 15, T, 1); R(th.lo, px + 15, py, 1, T);
        for (i = 0; i < 4; i++) R(th.hi, px + 5 + i + Math.floor(rnd(x, y) * 4), py + 11 - i, 1, 1);
      } else {
        for (i = 0; i < 5; i++) {
          var a = Math.floor(rnd(x * 7 + i, y) * 13), b = Math.floor(rnd(x, y * 5 + i) * 13);
          R(i % 2 ? th.lo : th.hi, px + a, py + b, 2 + (i % 3), 1 + (i % 2)); if (i % 2) R(th.lo, px + a + 1, py + b + 2, 2, 1);
        }
      }
      var up = solid(x, y - 1), dn = solid(x, y + 1), lf = solid(x - 1, y), rt = solid(x + 1, y);
      if (up && dn && lf && rt) { R('rgba(8,4,16,.45)', px, py, T, T); }
      if (!dn) { R('rgba(0,0,0,.35)', px, py + 13, T, 3); }
      if (!lf) R(th.hi, px, py, 1, T);
      if (!rt) R(th.lo, px + 15, py, 1, T);
      if (!up) {
        R(th.top, px, py, T, 3); R(th.top2, px, py, T, 1);
        for (i = 0; i < 4; i++) R(th.top, px + i * 4 + 1, py + 3, 2, 1 + Math.floor(rnd(x * 3 + i, y) * 3));
      }
    } else if (k === ' ' && y >= 0 && y < ROWS - 1 && x >= 0 && x < w.w && w.g[y + 1][x] === '#' && rnd(x * 3, y * 7) > 0.62) {
      var v = rnd(x, y * 3);
      if (th.d === 'm') { var mc = v > 0.6 ? ['#ff8ac0', '#ffd0e8'] : v > 0.3 ? ['#5ae0e8', '#d0fbff'] : ['#ffc93a', '#fff2a8'], mh = 3 + Math.floor(v * 5);
        R('rgba(255,255,255,.06)', px, py + 6 - mh, 16, 10 + mh); R('#e8dcf5', px + 7, py + 16 - mh, 2, mh); R(mc[0], px + 4, py + 13 - mh, 8, 3); R(mc[0], px + 5, py + 12 - mh, 6, 1); R(mc[1], px + 5, py + 13 - mh, 2, 1); R(mc[1], px + 9, py + 14 - mh, 1, 1); R(mc[0], px + 1, py + 13, 3, 1); R('#e8dcf5', px + 2, py + 14, 1, 2); }
      else { for (i = 0; i < 3; i++) { var ch = 4 + Math.floor(rnd(x + i, y) * 7); R(['#8fe8ff', '#c79bff', '#ffb0e0'][i], px + 3 + i * 4, py + 16 - ch, 3, ch); R('#ffffff', px + 3 + i * 4, py + 16 - ch, 1, ch - 1); } }
    } else if (k === '=') {
      R(th.led, px, py, T, 5); R('rgba(255,255,255,.4)', px, py, T, 1); R('rgba(0,0,0,.35)', px, py + 4, T, 1); R('rgba(0,0,0,.3)', px + 7, py + 1, 1, 3);
      R('rgba(0,0,0,.45)', px + 2, py + 5, 2, 2); R('rgba(0,0,0,.45)', px + 11, py + 5, 2, 2);
    } else if (k === 'H') {
      R('#2f7a35', px + 5, py, 2, T); R('#2f7a35', px + 9, py, 2, T); R('#7fd05a', px + 5, py, 1, T); R('#7fd05a', px + 9, py, 1, T);
      R('#57b84a', px + 2, py + 3, 4, 2); R('#a5ec6a', px + 2, py + 3, 3, 1); R('#57b84a', px + 10, py + 10, 4, 2); R('#a5ec6a', px + 11, py + 10, 3, 1); R('#2f7a35', px + 6, py + 7, 4, 1);
    } else if (k === '^') {
      for (i = 0; i < 3; i++) for (var h = 0; h < 10; h++) { var ww = Math.floor(h / 2) + 1; R('#b06ae8', px + i * 5 + 3 - Math.floor(ww / 2), py + 6 + h, ww, 1); R('#f0d0ff', px + i * 5 + 3 - Math.floor(ww / 2), py + 6 + h, 1, 1); }
    }
  }
  function layer(col, seed, base, amp) {
    var o = mk(512, 260), q = o.getContext('2d'); q.fillStyle = col;
    for (var x = 0; x < 512; x += 2) {
      var n = Math.sin(x / 512 * 6.283 * 3 + seed) * 0.5 + Math.sin(x / 512 * 6.283 * 7 + seed * 2) * 0.3 + Math.sin(x / 512 * 6.283 * 17 + seed * 3) * 0.2;
      var d = Math.max(0, Math.sin(x / 512 * 6.283 * 11 + seed * 5)) * 22;
      q.fillRect(x, 0, 2, Math.round(base + n * amp + d)); q.fillRect(x, Math.round(238 - base + n * amp - d), 2, 260);
    }
    return o;
  }
  bgA = layer(th.s2, 1.3, 40, 20); bgB = layer(th.s3, 4.1, 26, 14);
  return c;
}
function backdrop(th, cx) {
  L.fillStyle = th.s1; L.fillRect(0, 0, vw, vh);
  for (var k = 0; k < 2; k++) {
    var o = k ? bgB : bgA, off = -Math.floor(cx * (k ? 0.45 : 0.2)) % 512;
    for (var x = off; x < vw; x += 512) L.drawImage(o, x, oy - 16);
  }
}

/* ---------- state ---------- */
var springs = {}, wsel = 0, state = 'title', lvl = 0, wd = null, cam = 0, score = 0, lives = 6, fx = [], shake = 0, stT = 0, tick = 0, btns = [], pops = [];
function go(s) { state = s; stT = 0; }
function loadLevel(n) {
  lvl = n; wd = new World(n); lev = on3() ? null : buildPlace(wd, TH[LEVELS[n].theme]); fx = []; pops = []; bubs = []; springs = {};
  cam = camGoal(); go('card');
}
function camGoal() {
  /* leave room at both ends so the hero is never under the buttons */
  var el = Math.min(220, 64 * u / S), er = Math.min(220, 60 * u / S), full = wd.w * T;
  if (full + el + er <= vw) return (full - vw) / 2;
  return Math.max(-el, Math.min(full + er - vw, wd.p.x + 5 + wd.p.face * 24 - vw / 2));
}
function newGame(n) { score = 0; lives = 6; loadLevel(n); }
function addScore(n) { score += n; if (score > save.best) save.best = score; }
function burst(x, y, cols, n, sp) {
  for (var i = 0; i < n; i++) { var a = Math.random() * 6.28, v = Math.random() * sp + 0.3; fx.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 0.6, g: 0.09, l: 20 + Math.random() * 20, c: cols[i % cols.length], s: Math.random() > 0.6 ? 2 : 1 }); }
}
function onEvents() {
  wd.ev.forEach(function (e) {
    sfx(e.t, e.v);
    if (e.t === 'get') {
      var v = { '1': 100, '2': 200, '3': 500, K: 1000, G: 250, J: 250, h: 0 }[e.v]; addScore(v);
      if (e.v === 'h') lives++;
      burst(e.x, e.y, ['#fff', '#ffe88a', '#7cc6ff'], 10, 1.6);
      pops.push({ x: e.x, y: e.y, l: 45, s: e.v === 'h' ? '+חַיִּים' : e.v === 'K' ? 'דִּינְג דּוֹנְג!' : e.v === 'G' ? 'מַקֵּל בּוּעוֹת!' : e.v === 'J' ? 'עֲנָנוֹן!' : '+' + v });
    } else if (e.t === 'kill') { addScore(300); bubs.push({ x: e.x, y: e.y, f: e.v, l: 110 }); burst(e.x, e.y, ['#fff', '#c9508f', '#ffd23e'], 16, 2.2); pops.push({ x: e.x, y: e.y, l: 45, s: '+300' }); shake = 5; }
    else if (e.t === 'ram') burst(e.x, e.y, ['#fff', '#d8ccbf'], 8, 1.4);
    else if (e.t === 'bossdie') { addScore(5000); bubs.push({ x: e.x, y: e.y, f: e.v, l: 170 }); for (var i = 0; i < 4; i++) burst(e.x, e.y, ['#fff', '#7fdca0', '#ffd23e', '#ff9ad0'], 30, 4); shake = 30; pops.push({ x: e.x, y: e.y, l: 80, s: '+5000' }); }
    else if (e.t === 'hit') { burst(e.x, e.y, ['#fff', '#ffd23e'], 6, 2); shake = 3; }
    else if (e.t === 'jet') fx.push({ x: e.x, y: e.y, vx: Math.random() * 0.6 - 0.3, vy: 1.6, g: 0, l: 14, c: Math.random() > 0.5 ? '#ffffff' : '#bfe6ff', s: 2 });
    else if (e.t === 'land') burst(e.x, e.y, ['#cfc3b0'], 4, 0.8);
    else if (e.t === 'spring') { burst(e.x, e.y, ['#fff', '#ff9ac8', '#ffe14d'], 10, 1.8); springs[e.v] = tick; }
    else if (e.t === 'crumble') burst(e.x, e.y, ['#b08a68', '#e8c8a0'], 9, 1.3);
    else if (e.t === 'tink') burst(e.x, e.y, ['#fff', '#ffe9a0'], 4, 1.4);
    else if (e.t === 'thud') { burst(e.x, e.y, ['#cfc3b0', '#fff'], 16, 2.4); shake = 10; }
    else if (e.t === 'zap') { for (var zi = 0; zi < 3; zi++) burst(e.x, e.y - zi * 40, ['#fff', '#ffe14d', '#8ad8ff'], 8, 2.4); shake = 12; }
    else if (e.t === 'puff') burst(e.x, e.y, ['#fff', '#cfc3b0'], 5, 1.2);
    else if (e.t === 'die') { burst(e.x, e.y, ['#fff', '#a97cf0', '#f3b7b0', '#d8ccbf'], 34, 3); shake = 12; lives--; go('dying'); }
    else if (e.t === 'win') { addScore(2000); save.open = Math.max(save.open, Math.min(LEVELS.length, lvl + 2)); if (lvl === LEVELS.length - 1) save.fin = 1; store(); go('won'); }
  });
}

/* ---------- input ---------- */
var touches = {}, keys = {}, mouse = false;
function inputs() {
  var o = { l: !!keys.ArrowLeft || !!keys.a, r: !!keys.ArrowRight || !!keys.d, j: !!keys[' '] || !!keys.ArrowUp || !!keys.w, f: !!keys.x || !!keys.Control || !!keys.f };
  for (var id in touches) {
    var t = touches[id]; if (t.ui) continue;
    if (t.x < W * 0.45) { if (t.y > H * 0.3) { if (t.x < 37 * u) o.l = true; else o.r = true; } }
    else if (t.y > H * 0.2) {
      if (wd && Math.hypot(t.x - (W - 54 * u), t.y - 84 * u) < 16 * u) o.f = true; else o.j = true;
    }
  }
  return o;
}
function press(x, y) {
  audio();
  for (var i = btns.length - 1; i >= 0; i--) { var b = btns[i]; if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) { sfx('tap'); b.go(); return true; } }
  if (state === 'card' && stT > 15) { go('play'); return true; }
  if (state === 'won' && stT > 50) { nextLevel(); return true; }
  return state !== 'play';
}
function nextLevel() { if (lvl + 1 < LEVELS.length) loadLevel(lvl + 1); else go('end'); }
function pt(t) { var r = cv.getBoundingClientRect(); return { x: (t.clientX - r.left) * W / r.width, y: (t.clientY - r.top) * H / r.height }; }
cv.addEventListener('touchstart', function (e) { e.preventDefault(); for (var i = 0; i < e.changedTouches.length; i++) { var t = e.changedTouches[i], p = pt(t); p.ui = press(p.x, p.y); touches[t.identifier] = p; } }, { passive: false });
cv.addEventListener('touchmove', function (e) { e.preventDefault(); for (var i = 0; i < e.changedTouches.length; i++) { var t = e.changedTouches[i], o = touches[t.identifier]; if (o) { var p = pt(t); o.x = p.x; o.y = p.y; } } }, { passive: false });
function tend(e) { (e.cancelable && e.preventDefault()); for (var i = 0; i < e.changedTouches.length; i++) delete touches[e.changedTouches[i].identifier]; }
cv.addEventListener('touchend', tend, { passive: false }); cv.addEventListener('touchcancel', tend, { passive: false });
cv.addEventListener('mousedown', function (e) { var p = pt(e); p.ui = press(p.x, p.y); touches.m = p; });
cv.addEventListener('mousemove', function (e) { if (touches.m) { var p = pt(e); touches.m.x = p.x; touches.m.y = p.y; } });
window.addEventListener('mouseup', function () { delete touches.m; });
window.addEventListener('keydown', function (e) {
  audio(); var k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  if (!e.repeat) {
    if (k === 'Escape' || k === 'p') { if (state === 'play') go('pause'); else if (state === 'pause') go('play'); }
    else if (k === 'Enter' || k === ' ') {
      if (state === 'title') newGame(save.open - 1); else if (state === 'card') go('play'); else if (state === 'won' && stT > 50) nextLevel();
      else if (state === 'pause') go('play'); else if (state === 'over') newGame(lvl); else if (state === 'end') go('title');
    }
  }
  keys[k] = true; if (k !== 'F5' && k !== 'F12') e.preventDefault();
});
window.addEventListener('keyup', function (e) { delete keys[e.key.length === 1 ? e.key.toLowerCase() : e.key]; });
/* called by the Android shell */
window.onBack = function () {
  if (state === 'title') return 'exit';
  if (state === 'play') go('pause'); else if (state === 'levels') go('worlds'); else { store(); go('title'); }
  return 'ok';
};
window.onHide = function () { touches = {}; keys = {}; if (state === 'play') go('pause'); store(); if (AC) AC.suspend(); muHush = true; music(); };
window.onShow = function () { if (AC) AC.resume(); muHush = false; };
document.addEventListener('visibilitychange', function () { if (document.hidden) window.onHide(); else window.onShow(); });

/* ---------- drawing ---------- */
function txt(s, x, y, size, col, al, line) {
  X.font = '900 ' + Math.round(size) + 'px ' + FONT; X.textAlign = al || 'center'; X.textBaseline = 'middle';
  X.direction = /[֐-׿]/.test(s) ? 'rtl' : 'ltr';
  if (line !== 0) { X.lineJoin = 'round'; X.lineWidth = size * (line || 0.2); X.strokeStyle = '#140d18'; X.strokeText(s, x, y); }
  X.fillStyle = col; X.fillText(s, x, y);
}
function rr(x, y, w, h, r) { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); }
function button(s, cx, cy, w, h, col, fn, fs) {
  var x = cx - w / 2, y = cy - h / 2;
  X.fillStyle = '#140d18'; rr(x - u * 0.7, y - u * 0.7, w + u * 1.4, h + u * 2.6, u * 2.4); X.fill();
  X.fillStyle = col[1]; rr(x, y, w, h + u * 1.2, u * 2); X.fill();
  X.fillStyle = col[0]; rr(x, y, w, h, u * 2); X.fill();
  if (on3()) { var gr = X.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, 'rgba(255,255,255,.34)'); gr.addColorStop(0.48, 'rgba(255,255,255,.06)'); gr.addColorStop(0.52, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.16)'); X.fillStyle = gr; rr(x, y, w, h, u * 2); X.fill(); X.strokeStyle = 'rgba(255,255,255,.28)'; X.lineWidth = Math.max(1, u * 0.25); rr(x + u * 0.3, y + u * 0.3, w - u * 0.6, h - u * 0.6, u * 1.8); X.stroke(); }
  txt(s, cx, cy + h * 0.03, fs || h * 0.5, '#fff', 'center', 0.16);
  btns.push({ x: x, y: y, w: w, h: h, go: fn });
}
var GR = ['#2fa866', '#1c7146'], OR = ['#ef8a2c', '#ac5516'], BL = ['#3a6fd0', '#24478f'], GY = ['#5a5568', '#3a3648'], RD = ['#d0414b', '#8d2530'];
function icon(c, x, y, size) { if (on3()) { X.imageSmoothingEnabled = true; X.drawImage(V3.icon(c), x - size * 0.08, y - size * 0.58, size * 1.16, size * 1.16); return; } var s = item(c); X.imageSmoothingEnabled = false; var k = size / 14; X.drawImage(s, x, y - s.height * k / 2, s.width * k, s.height * k); }

function bubble(x, y, r) { L.strokeStyle = '#e8fbff'; L.lineWidth = 1; L.fillStyle = 'rgba(160,230,255,.3)'; L.beginPath(); L.arc(x, y, r, 0, 7); L.fill(); L.stroke(); L.fillStyle = '#fff'; L.fillRect(x - Math.round(r * 0.5), y - Math.round(r * 0.5), 2, 1); L.fillStyle = 'rgba(255,150,220,.8)'; L.fillRect(x + Math.round(r * 0.4), y + Math.round(r * 0.3), 1, 2); }
var bubs = [];
function drawWorld() {
  if (on3()) { X.clearRect(0, 0, W, H); V3.draw(wd, TH[LEVELS[lvl].theme], !!LEVELS[lvl].dark, { state: state, tick: tick, stT: stT, fx: fx, bubs: bubs, shake: shake, springs: springs }); return; }
  if (!lev) lev = buildPlace(wd, TH[LEVELS[lvl].theme]);
  var w = wd, th = TH[LEVELS[lvl].theme], p = w.p, i, sx = shake > 0 ? Math.round((Math.random() - 0.5) * Math.min(6, shake)) : 0;
  var cx = Math.round(cam) + sx, ox = -cx, t = tick;
  backdrop(th, cx);
  /* door */
  var dx = w.door.x + ox, dy = w.door.y + oy, open = p.key;
  /* שער הקשת: אפור עד שמצלצלים בפעמון */
  for (i = 0; i < 6; i++) { L.strokeStyle = open ? ['#ff5a6e', '#ff9a3c', '#ffe14d', '#4fd07a', '#4fa8ff', '#a97cf0'][i] : ['#5a5670', '#666280', '#726e8e', '#666280', '#5a5670', '#4a4660'][i]; L.lineWidth = 2; L.beginPath(); L.arc(dx + 8, dy + 5, 17 - i * 2, Math.PI, 0); L.lineTo(dx + 25 - i * 2, dy + 16); L.moveTo(dx - 9 + i * 2, dy + 5); L.lineTo(dx - 9 + i * 2, dy + 16); L.stroke(); }
  if (open) { L.fillStyle = 'rgba(255,255,255,' + (0.45 + Math.sin(t * 0.12) * 0.25) + ')'; L.beginPath(); L.arc(dx + 8, dy + 7, 6, Math.PI, 0); L.rect(dx + 2, dy + 7, 12, 9); L.fill(); for (i = 0; i < 3; i++) { L.fillStyle = '#fff'; L.fillRect(dx + 1 + (t + i * 7) % 15, dy + 12 - (t + i * 19) % 26, 1, 2); } }
  else { L.globalAlpha = 0.5; L.drawImage(item('K'), dx + 1, dy + 2); L.globalAlpha = 1; }
  L.drawImage(lev, ox - MX * T, oy - MY * T);
  /* moving tiles */
  var x0 = Math.max(0, Math.floor(cx / T)), x1 = Math.min(w.w - 1, Math.floor((cx + vw) / T) + 1);
  for (var y = 0; y < ROWS; y++) for (var x = x0; x <= x1; x++) {
    var k = w.g[y][x], px = x * T + ox, py = y * T + oy;
    if (k === '~') {
      L.fillStyle = '#0a4a6a'; L.fillRect(px, py + 3, T, T * 2); L.fillStyle = '#1498b8'; L.fillRect(px, py + 4, T, 7);
      for (i = 0; i < 8; i++) { var wy = Math.round(Math.sin((x * 8 + i) * 0.6 + t * 0.08) * 1.5); L.fillStyle = '#c8fff0'; L.fillRect(px + i * 2, py + 3 + wy, 2, 2); L.fillStyle = '#3fe0c8'; L.fillRect(px + i * 2, py + 5 + wy, 2, 3); }
      if ((t + x * 37) % 150 < 14) { L.fillStyle = '#ffe07a'; L.fillRect(px + 6, py - ((t + x * 37) % 150) / 2, 2, 2); }
    } else if (k === 'S') {
      L.fillStyle = '#e8dcf5'; L.fillRect(px + 6, py + 11, 4, 5); L.fillStyle = '#ff5a8a'; L.fillRect(px + 1, py + 7, 14, 4); L.fillRect(px + 3, py + 5, 10, 2); L.fillStyle = '#fff'; L.fillRect(px + 4, py + 6, 2, 2); L.fillRect(px + 10, py + 7, 2, 2);
    } else if (k === '%') {
      var ck = w.cr[x + ',' + y] || 0; if (ck < 35) { var cj = ck ? Math.round(Math.sin(t * 2)) : 0; L.fillStyle = '#b08a68'; L.fillRect(px + cj, py, T, 5); L.fillStyle = '#e8c8a0'; L.fillRect(px + cj, py, T, 1); L.fillStyle = '#4a3424'; L.fillRect(px + 4 + cj, py + 1, 1, 4); L.fillRect(px + 10 + cj, py + 2, 1, 3); }
    } else if (k === 'f') {
      /* שיח קוצים */
      for (i = 0; i < 5; i++) { var fh = 6 + (i * 5 + x) % 5 + Math.round(Math.sin(t * 0.06 + i + x)); L.fillStyle = '#2f7a55'; L.fillRect(px + 1 + i * 3, py + 16 - fh, 2, fh); L.fillStyle = '#ff5a8a'; L.fillRect(px + 1 + i * 3, py + 15 - fh, 2, 2); L.fillStyle = '#e8ffd0'; L.fillRect(px + i * 3, py + 18 - fh, 1, 1); L.fillRect(px + 3 + i * 3, py + 20 - fh, 1, 1); }
    }
  }
  w.plats.forEach(function (q) { L.fillStyle = '#8a7ae0'; L.fillRect(Math.round(q.x + ox), Math.round(q.y + oy), q.w, 6); L.fillStyle = '#d8d0ff'; L.fillRect(Math.round(q.x + ox), Math.round(q.y + oy), q.w, 2); });
  w.zaps.forEach(function (q) { L.fillStyle = q.t > 14 ? 'rgba(255,240,120,' + (q.t % 8 < 4 ? 0.28 : 0.12) + ')' : '#fff8c0'; L.fillRect(Math.round(q.x - (q.t > 14 ? 8 : 4) + ox), oy + 16, q.t > 14 ? 16 : 8, 160); });
  /* items */
  for (i = 0; i < w.items.length; i++) { var it = w.items[i]; if (!it.on) continue;
    var s = item(it.c), bob = Math.round(Math.sin(t * 0.07 + it.x) * 1.5), ix = it.x + 8 - s.width / 2 + ox, iy = it.y + 9 - s.height / 2 + oy + bob;
    if ('KGJh'.indexOf(it.c) >= 0) { L.fillStyle = 'rgba(255,240,150,' + (0.14 + Math.sin(t * 0.1) * 0.06) + ')'; L.beginPath(); L.arc(it.x + 8 + ox, it.y + 8 + oy + bob, 12, 0, 7); L.fill(); }
    L.drawImage(s, Math.round(ix), Math.round(iy));
    if ((t + it.x * 3) % 110 < 10) { L.fillStyle = '#fff'; L.fillRect(Math.round(ix) + 3, Math.round(iy) + 2, 3, 1); L.fillRect(Math.round(ix) + 4, Math.round(iy) + 1, 1, 3); }
  }
  /* foes */
  for (i = 0; i < w.foes.length; i++) { var f = w.foes[i]; if (!f.on) continue;
    if (f.c === 's') { L.fillStyle = '#4fae5a'; var ty = Math.floor(f.hy / T); while (ty > 0 && w.tile(f.hx / T, ty - 1) === ' ') ty--; L.fillRect(f.x + 8 + ox, ty * T + oy, 1, f.y - ty * T + 2); }
    var fs = foeSpr(f, t); if (f.hit > 0 && f.hit % 4 < 2) L.globalAlpha = 0.35;
    put(fs, f.x + (f.w - fs.width + 2) / 2 + ox, f.y + f.h - fs.height + 2 + oy); L.globalAlpha = 1;
  }
  /* shots */
  for (i = 0; i < w.shots.length; i++) { var q = w.shots[i], qx = Math.round(q.x + ox), qy = Math.round(q.y + oy);
    if (q.mine) bubble(qx, qy + Math.round(Math.sin(t * 0.4 + i) * 1.5), 5);
    else { L.fillStyle = '#1a5aa8'; L.fillRect(qx - 4, qy - 3, 8, 7); L.fillRect(qx - 3, qy - 4, 6, 9); L.fillStyle = '#5cc8ff'; L.fillRect(qx - 3, qy - 3, 6, 6); L.fillStyle = '#fff'; L.fillRect(qx - 2, qy - 2, 2, 2); }
  }
  /* יצורים בתוך בועות, עולים למעלה בשלום */
  bubs.forEach(function (b) { var bs = foeSpr(b.f, t), r = b.f.c === 'B' ? 22 : 12, bx = Math.round(b.x + Math.sin(b.l * 0.08) * 4 + ox), by = Math.round(b.y + oy); L.globalAlpha = Math.min(1, b.l / 20); L.drawImage(bs, Math.round(bx - bs.width / 2), Math.round(by - bs.height / 2)); bubble(bx, by, r); L.globalAlpha = 1; });
  /* hero */
  if (!p.dead && !(p.inv > 0 && (p.inv >> 2) & 1 && state === 'play')) {
    var pose = p.climb ? ((Math.floor(p.y / 6) & 1) ? 'w1' : 'i') : !p.ground ? 'j' : p.walk ? ['w1', 'i', 'w3', 'i'][Math.floor(p.walk / 7) % 4] : 'i';
    var hs = hero(pose, p.face < 0, p.jet), sc = state === 'won' ? Math.max(0, 1 - stT / 30) : 1;
    if (sc === 1) { if (p.jetOn) put(item('J'), p.x - 2 + ox, p.y + 11 + oy); if (p.ram) for (i = 1; i < 4; i++) { L.globalAlpha = 0.3 / i; put(hs, p.x - 2 - p.face * i * 5 + ox, p.y - 2 + oy); } L.globalAlpha = 1; put(hs, p.x - 2 + ox, p.y - 2 + oy); if (p.gun) { var gs = spr('hg', 8, 7, function (r) { r('#ff7ab8', 0, 5, 3, 1); r('#ffd23e', 3, 0, 4, 1); r('#ffd23e', 3, 5, 4, 1); r('#ffd23e', 2, 1, 1, 4); r('#ffd23e', 7, 1, 1, 4); r('#b9f0ff', 3, 1, 4, 4); }, p.face < 0); put(gs, p.x + (p.face > 0 ? 9 : -7) + ox, p.y + 5 + oy); } }
    else if (sc > 0) L.drawImage(hs, dx + 8 - 8 * sc, dy + 16 - 18 * sc, 16 * sc, 18 * sc);
  }
  for (i = 0; i < fx.length; i++) { var z = fx[i]; L.fillStyle = z.c; L.fillRect(Math.round(z.x + ox), Math.round(z.y + oy), z.s, z.s); }
  if (LEVELS[lvl].dark) {
    DK.globalCompositeOperation = 'source-over'; DK.clearRect(0, 0, vw, vh); DK.fillStyle = 'rgba(5,2,14,.93)'; DK.fillRect(0, 0, vw, vh); DK.globalCompositeOperation = 'destination-out';
    var glow = function (a, b, r, v) { var g = DK.createRadialGradient(a, b, r * 0.2, a, b, r); g.addColorStop(0, 'rgba(0,0,0,' + v + ')'); g.addColorStop(1, 'rgba(0,0,0,0)'); DK.fillStyle = g; DK.fillRect(a - r, b - r, r * 2, r * 2); };
    glow(p.x + 5 + p.face * 14 + ox, p.y + 5 + oy, 84, 1); glow(dx + 8, dy + 6, 34, 0.7);
    w.items.forEach(function (o) { if (o.on) glow(o.x + 8 + ox, o.y + 8 + oy, 'KGh'.indexOf(o.c) >= 0 ? 30 : 15, 0.7); });
    w.shots.forEach(function (o) { glow(o.x + ox, o.y + oy, 26, 0.9); });
    w.foes.forEach(function (o) { if (o.on) glow(o.x + 8 + ox, o.y + 8 + oy, 17, 0.55); });
    for (x = x0; x <= x1; x++) if (w.g[11][x] === '~') glow(x * T + 8 + ox, 11 * T + 8 + oy, 30, 0.6);
    L.drawImage(dk, 0, 0);
  }
}
function flush() { if (on3()) return; X.imageSmoothingEnabled = false; X.drawImage(lo, 0, 0, vw * S, vh * S); }
function dim(a) { X.fillStyle = 'rgba(12,6,20,' + a + ')'; X.fillRect(0, 0, W, H); }

function hud() {
  var h = Math.max(15 * S, 8 * u), m = h / 2; if (on3()) { var hg = X.createLinearGradient(0, 0, 0, h * 1.5); hg.addColorStop(0, 'rgba(14,8,22,.86)'); hg.addColorStop(1, 'rgba(14,8,22,0)'); X.fillStyle = hg; X.fillRect(0, 0, W, h * 1.5); } else { X.fillStyle = 'rgba(14,8,22,.82)'; X.fillRect(0, 0, W, h); }
  var fs = h * 0.56, x = 3 * u;
  if (on3()) X.drawImage(V3.icon('hero'), x - h * 0.05, m - h * 0.45, h * 0.9, h * 0.9); else X.drawImage(hero('i'), x, m - h * 0.42, h * 0.75, h * 0.84); txt('×' + lives, x + h * 0.85, m, fs, '#fff', 'left', 0);
  x += h * 2.3; icon('1', x, m, h * 0.7); txt(String(score), x + h * 0.85, m, fs, '#ffe07a', 'left', 0);
  txt('שָׁלָב ' + (lvl + 1) + '/' + LEVELS.length, W / 2, m, fs, '#fff', 'center', 0);
  var rx = W - 20 * u;
  X.globalAlpha = wd.p.key ? 1 : 0.25; icon('K', rx - h * 0.8, m, h * 0.8); X.globalAlpha = 1; rx -= h * 1.3;
  if (wd.p.gun) { icon('G', rx - h * 0.8, m, h * 0.72); rx -= h * 1.3; }
  if (wd.p.jet) { var bw = 18 * u; X.fillStyle = '#3a3648'; X.fillRect(rx - bw, m - h * 0.18, bw, h * 0.36); X.fillStyle = wd.p.fuel > 25 ? '#ffb52e' : '#ff4a3a'; X.fillRect(rx - bw, m - h * 0.18, bw * wd.p.fuel / 100, h * 0.36); icon('J', rx - bw - h * 0.85, m, h * 0.72); }
  var b = wd.foes.filter(function (f) { return f.c === 'B' && f.on; })[0];
  if (b) { var w2 = W * 0.3; X.fillStyle = '#140d18'; X.fillRect(W / 2 - w2 / 2 - u * 0.5, h + u, w2 + u, 3 * u); X.fillStyle = '#d0414b'; X.fillRect(W / 2 - w2 / 2, h + u * 1.5, w2 * Math.max(0, b.hp) / b.max, 2 * u); }
}
function arrow(cx, cy, r, ang) { X.save(); X.translate(cx, cy); X.rotate(ang); X.beginPath(); X.moveTo(r, 0); X.lineTo(-r * 0.6, -r * 0.85); X.lineTo(-r * 0.6, r * 0.85); X.closePath(); X.fill(); X.restore(); }
function pad(cx, cy, r, on) { X.beginPath(); X.arc(cx, cy, r, 0, 7); X.fillStyle = on ? 'rgba(255,255,255,.38)' : 'rgba(20,12,30,.42)'; X.fill(); X.lineWidth = u * 0.7; X.strokeStyle = 'rgba(255,255,255,.55)'; X.stroke(); X.fillStyle = 'rgba(255,255,255,.9)'; }
function controls(inp) {
  pad(19 * u, 82 * u, 13 * u, inp.l); arrow(18 * u, 82 * u, 5.5 * u, Math.PI);
  pad(55 * u, 82 * u, 13 * u, inp.r); arrow(56 * u, 82 * u, 5.5 * u, 0);
  pad(W - 18 * u, 78 * u, 14 * u, inp.j); arrow(W - 18 * u, 77 * u, 6 * u, -Math.PI / 2);
  pad(W - 54 * u, 84 * u, 11 * u, inp.f); if (wd.p.gun) icon('G', W - 60 * u, 84 * u, 11 * u); else if (on3()) X.drawImage(V3.icon('ram'), W - 63 * u, 75 * u, 18 * u, 18 * u); else { X.imageSmoothingEnabled = false; X.drawImage(hero('w1'), W - 60 * u, 78 * u, 12 * u, 13 * u); }
  var bx = W - 10 * u; X.fillStyle = 'rgba(255,255,255,.9)'; X.fillRect(bx - 2.2 * u, 2.2 * u, 1.6 * u, 5 * u); X.fillRect(bx + 0.8 * u, 2.2 * u, 1.6 * u, 5 * u);
  btns.push({ x: W - 19 * u, y: 0, w: 19 * u, h: 14 * u, go: function () { go('pause'); } });
}
function sndBtn(cx, cy, w) { button(save.snd ? 'צְלִיל: פּוֹעֵל' : 'צְלִיל: כָּבוּי', cx, cy, w, 11 * u, GY, function () { save.snd = !save.snd; if (bus) bus.gain.value = save.snd ? 0.5 : 0; store(); }); }

var titleW = null;
function drawTitle() {
  if (on3()) { X.clearRect(0, 0, W, H); V3.title(TH[0], tick); titleW = null; return; }
  if (!lev || state === 'title' && titleW !== 1) { lev = buildPlace(new World(0), TH[0]); titleW = 1; }
  var th = TH[0], gy = vh - 34, i; backdrop(th, tick * 0.5);
  for (var x = -(tick >> 1) % 16; x < vw; x += 16) { L.fillStyle = th.a; L.fillRect(x, gy, 16, 60); L.fillStyle = th.lo; L.fillRect(x + 4, gy + 9, 5, 2); L.fillRect(x + 11, gy + 17, 4, 2); L.fillStyle = th.hi; L.fillRect(x + 9, gy + 7, 3, 1); L.fillStyle = th.top; L.fillRect(x, gy, 16, 3); L.fillRect(x + 2, gy + 3, 2, 2); L.fillRect(x + 9, gy + 3, 3, 1); L.fillStyle = th.top2; L.fillRect(x, gy, 16, 1); }
  var hx = vw * 0.5, a = tick % 200, jy = a < 42 ? 4.25 * a - 0.1 * a * a : 0;
  for (i = 0; i < 4; i++) { var gx = ((i * 100 + 370 - tick * 0.5) % 400 + 400) % 400 / 400 * (vw + 40) - 20; if (gx > hx + 6) put(item('1231'[i]), gx, gy - 18); }
  put(hero(jy > 1 ? 'j' : ['w1', 'i', 'w3', 'i'][(tick >> 3) % 4]), hx - 7, gy - 16 - Math.max(0, jy));
  put(foeSpr({ c: 'w', d: 1 }, tick), hx - 62, gy - 12); put(foeSpr({ c: 'b', d: 1 }, tick), hx - 96, gy - 40 + Math.sin(tick * 0.08) * 6);
  flush();
}
function logo(y, s) { txt('גִּידִי הַגְּדִי', W / 2, y + s * 0.07, s, '#5a2fa8', 'center', 0.26); txt('גִּידִי הַגְּדִי', W / 2, y, s, '#ffffff', 'center', 0); txt('וְהַמְּעָרָה הַזּוֹהֶרֶת', W / 2, y + s * 0.72, s * 0.36, '#9bf5d8', 'center', 0.2); }

function frame() {
  btns = []; var inp = inputs(), cxm = W / 2, i;
  if (state === 'title') {
    drawTitle(); logo(17 * u, Math.min(21 * u, W * 0.13));
    button(save.open > 1 ? 'הֶמְשֵׁךְ מִשָּׁלָב ' + save.open : 'מַתְחִילִים לְשַׂחֵק', cxm, 45 * u, 66 * u, 14 * u, GR, function () { newGame(save.open - 1); });
    button('בְּחִירַת שָׁלָב', cxm - 17.5 * u, 62 * u, 31 * u, 11 * u, BL, function () { go('worlds'); }, 5 * u); sndBtnSmall(cxm + 17.5 * u, 62 * u); lyrics(95 * u, 7.2 * u);
    if (save.best) txt('שִׂיא: ' + save.best, W - 4 * u, 6 * u, 5 * u, '#fff', 'right');
  } else if (state === 'worlds') {
    drawTitle(); dim(0.6); txt('בּוֹחֲרִים עוֹלָם', cxm, 9 * u, 8 * u, '#ffc93a');
    var bw = Math.min(46 * u, W * 0.3); for (i = 0; i < WORLDS.length; i++) (function (n) {
      var q = WORLDS[n], ok = q.from < save.open, x = cxm + (1 - n % 3) * (bw + 3 * u), y = (26 + Math.floor(n / 3) * 21) * u, done = Math.max(0, Math.min(q.to - q.from + 1, save.open - q.from));
      button('', x, y, bw, 17 * u, ok ? [q.col, '#241a38'] : GY, function () { if (ok) { wsel = n; go('levels'); } });
      txt(q.n, x, y - 2.6 * u, Math.min(5.4 * u, bw / 8), '#fff', 'center', 0.18); txt(ok ? (save.open > q.to + 1 || save.fin && n === WORLDS.length - 1 ? 'הֻשְׁלַם ✓' : 'שְׁלַבִּים פְּתוּחִים: ' + done + '/' + (q.to - q.from + 1)) : 'נָעוּל', x, y + 4 * u, Math.min(3.9 * u, bw / 10), '#ffe9a0', 'center', 0.16);
      if (!ok) { X.fillStyle = 'rgba(20,12,30,.5)'; rr(x - bw / 2, y - 8.5 * u, bw, 18 * u, 2 * u); X.fill(); }
    })(i);
    button('חֲזָרָה', cxm, 89 * u, 34 * u, 10.5 * u, GY, function () { go('title'); });
  } else if (state === 'levels') {
    var wq = WORLDS[wsel], cnt = wq.to - wq.from + 1; drawTitle(); dim(0.6); txt(wq.n, cxm, 13 * u, 9 * u, '#ffc93a');
    for (i = 0; i < cnt; i++) (function (k) {
      var n = wq.from + k, ok = n < save.open, big = cnt < 5, x = cxm + (1.5 - k % 4) * 34 * u, y = ((big ? 46 : 37) + Math.floor(k / 4) * 25) * u, bo = LEVELS[n].boss;
      button(bo ? 'בּוֹס' : String(k + 1), x, y, 30 * u, 19 * u, ok ? (bo ? RD : [OR, GR, BL, OR][k % 4]) : GY, function () { if (ok) newGame(n); }, 10 * u);
      if (!ok) { X.fillStyle = 'rgba(20,12,30,.6)'; rr(x - 15 * u, y - 9.5 * u, 30 * u, 20 * u, 2 * u); X.fill(); }
    })(i);
    txt('הַבּוֹס: ' + wq.boss, cxm, (cnt < 5 ? 66 : 76.5) * u, 5 * u, '#9bf5d8', 'center', 0.18);
    button('חֲזָרָה', cxm, 88 * u, 34 * u, 11 * u, GY, function () { go('worlds'); });
  } else if (state === 'end') {
    drawTitle(); dim(0.45); txt('נִיצַּחְתֶּם!', cxm, 20 * u, 17 * u, '#ffc93a'); txt('כָּל תִּשְׁעַת הַבּוֹסִים הֶחֱזִירוּ אֶת הַפַּעֲמוֹנִים, וְגִידִי חָזַר לָעֵדֶר', cxm, 38 * u, 6 * u, '#fff'); txt('נִיקּוּד: ' + score, cxm, 50 * u, 8 * u, '#7ce0ff');
    button('לַמָּסָךְ הָרָאשִׁי', cxm, 66 * u, 50 * u, 13 * u, GR, function () { store(); go('title'); });
  } else {
    drawWorld(); flush();
    X.save();
    pops.forEach(function (p) { X.globalAlpha = Math.min(1, p.l / 15); var q = on3() ? V3.proj(p.x, p.y - 14 - (45 - p.l) * 0.4) : [(p.x - cam) * S / W, (p.y + oy - 14 - (45 - p.l) * 0.4) * S / H]; txt(p.s, q[0] * W, q[1] * H, on3() ? 6.4 * u : 9 * S, '#fff27a', 'center', 0.25); });
    X.restore(); hud();
    if (state === 'play') controls(inp);
    else if (state === 'card') {
      var wc = WORLDS[worldOf(lvl)]; dim(0.72); txt(wc.n + (LEVELS[lvl].boss ? ', הַבּוֹס' : ', שָׁלָב ' + (lvl - wc.from + 1)), cxm, 27 * u, 7.5 * u, '#7ce0ff'); txt(LEVELS[lvl].name, cxm, 43 * u, 14 * u, '#ffc93a');
      txt(LEVELS[lvl].tip, cxm, 61 * u, Math.min(5.6 * u, W / 28), '#fff'); if (stT % 60 < 42) txt('גְּעוּ בַּמָּסָךְ כְּדֵי לְהַתְחִיל', cxm, 78 * u, 6 * u, '#a5ec6a');
    } else if (state === 'pause') {
      dim(0.7); txt('הַפְסָקָה', cxm, 17 * u, 12 * u, '#ffc93a');
      button('הֶמְשֵׁךְ', cxm, 36 * u, 56 * u, 12 * u, GR, function () { go('play'); }); button('הַתְחָלַת הַשָּׁלָב מֵחָדָשׁ', cxm, 52 * u, 56 * u, 12 * u, OR, function () { loadLevel(lvl); }, 5.2 * u);
      sndBtn(cxm, 68 * u, 56 * u); button('לַמָּסָךְ הָרָאשִׁי', cxm, 84 * u, 56 * u, 11 * u, RD, function () { store(); go('title'); });
    } else if (state === 'won' && stT > 30) {
      dim(0.55); txt('כָּל הַכָּבוֹד!', cxm, 36 * u, 15 * u, '#ffc93a'); txt('נִיקּוּד: ' + score, cxm, 55 * u, 8 * u, '#fff'); if (stT > 50) txt('גְּעוּ בַּמָּסָךְ כְּדֵי לְהַמְשִׁיךְ', cxm, 74 * u, 6 * u, '#a5ec6a');
    } else if (state === 'over') {
      dim(0.72); txt('הַמִּשְׂחָק נִגְמַר', cxm, 24 * u, 14 * u, '#ff6a5a'); txt('נִיקּוּד: ' + score, cxm, 42 * u, 8 * u, '#fff');
      button('לְנַסּוֹת שׁוּב אֶת הַשָּׁלָב', cxm, 60 * u, 60 * u, 13 * u, GR, function () { newGame(lvl); }, 5.6 * u); button('לַמָּסָךְ הָרָאשִׁי', cxm, 78 * u, 60 * u, 12 * u, GY, function () { go('title'); });
    }
  }
}
function sndBtnSmall(cx, cy) { button(save.snd ? 'צְלִיל: פּוֹעֵל' : 'צְלִיל: כָּבוּי', cx, cy, 31 * u, 11 * u, GY, function () { save.snd = !save.snd; if (bus) bus.gain.value = save.snd ? 0.5 : 0; store(); }, 5 * u); }

function update() {
  tick++; stT++; music();
  if (state === 'pause') return;
  if (state === 'play') { wd.step(inputs()); onEvents(); }
  if (state !== 'title' && state !== 'levels' && state !== 'worlds' && state !== 'end') { titleW = null;
    cam += (camGoal() - cam) * 0.11;
    if (shake > 0) shake--;
    fx = fx.filter(function (z) { z.x += z.vx; z.y += z.vy; z.vy += z.g; return --z.l > 0; });
    bubs = bubs.filter(function (b) { b.y -= 0.7; return --b.l > 0; });
    pops = pops.filter(function (z) { return --z.l > 0; });
    if (state === 'dying' && stT > 55) { if (lives > 0) { wd.spawn(); go('play'); } else { store(); go('over'); } }
  }
}
function resize() {
  var d = window.devicePixelRatio || 1; W = cv.width = Math.round(innerWidth * d); H = cv.height = Math.round(innerHeight * d);
  S = Math.max(1, Math.floor(H / 208)); vw = Math.ceil(W / S); vh = Math.ceil(H / S); oy = 16 + Math.max(0, Math.floor((vh - 208) / 2));
  lo.width = dk.width = vw; lo.height = dk.height = vh; u = H / 100; if (wd) cam = camGoal();
}
window.addEventListener('resize', resize); resize();
var last = 0, acc = 0;
function loop(t) {
  var d = Math.min(100, t - last); last = t; acc += d; var n = 0;
  while (acc >= 1000 / 60 - 0.5 && n++ < 6) { acc = Math.max(0, acc - 1000 / 60); update(); }
  frame(); requestAnimationFrame(loop);
}
if (!window.NOLOOP) requestAnimationFrame(loop);
