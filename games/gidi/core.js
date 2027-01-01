/* Game rules and levels. No drawing here, so it can also be run by the level checker. */
'use strict';
var T = 16, ROWS = 12;

/* # rock  = one-way ledge  H vine  ^ spikes  ~ lava  f fire
   1/2/3 gems  h heart  K key  D door  P start  G blaster  J jetpack
   w beetle  b bat  s spider  m stone face (shoots)  B boss */
var LEVELS = [
{ name: 'פֶּתַח הַמְּעָרָה הַזּוֹהֶרֶת', theme: 0, w: 40, tip: 'מִצְאוּ אֶת הַפַּעֲמוֹן, וְהוּא יִפְתַּח אֶת שַׁעַר הַקֶּשֶׁת', map: [
'########################################',
'#',
'#      1 1 1        2 2        K',
'#     =======      =====     =====',
'#  1            1                   1',
'# ===         ====     ===         ===',
'#       1 1          1       1 1',
'#      =====        ===     =====',
'#   1          1           1        1',
'#  ===        ###         ###      ===',
'# P                 ^^               D',
'########################################'] },
{ name: 'שְׁבִיל הַחֶלְזוֹנוֹת', theme: 0, w: 46, tip: 'נְגִיחָה מְגַלְגֶּלֶת חֶלְזוֹנוֹת! עַל צֶמַח מְטַפֵּס מַחֲזִיקִים קְפִיצָה', map: [
'##############################################',
'#',
'#  1 1       3       1 1 1             K',
'#  ===     =====     =====     H=========',
'#                              H          2',
'#      ===      ===     ===    H         ===',
'#    1                1        H   1',
'#   ===             =====      H  ===',
'#          2     w    1                    1',
'#        ###########      ###            ###',
'# P   ^        1        f    w     ^       D',
'###############################~~#############'] },
{ name: 'גַּן הַפְּרָחִים הַתְּלוּיִים', theme: 1, w: 52, tip: 'מְצָאתֶם מַקֵּל בּוּעוֹת? מַכְנִיסִים יְצוּרִים לְבוּעָה', map: [
'####################################################',
'#',
'#        1 1         2        1 1 1       3',
'#   H=========     =====    ========    =====    H',
'#   H           s          s        s            H',
'#   H                ===                   ===   H',
'#   H  1 1                    1 1                H',
'#   H =====    ===         ========    ===       H',
'#                      1               s         H',
'#      G      ###    #####      ###          ##  H',
'# P   ===  ^        w    1  f          w ^  D  #K #',
'##################~~###############~~###############'] },
{ name: 'מַגְלֵשַׁת הַכְּפוֹר', theme: 3, w: 54, tip: 'עֲנָנוֹן: בָּאֲוִויר, לַחֲצוּ שׁוּב עַל קְפִיצָה וְהַחְזִיקוּ', map: [
'######################################################',
'#            #                                #',
'#   1 1      #    2    2                1 1   #   K',
'#  =====     #  ====  ====     ===    =====   #  ===',
'#            #                                #',
'# ===   ===  #        b     1     b           #',
'#            #             ===         1      #   h',
'#     1      #   1               1    ===     #  ===',
'#    ===         #               #            #',
'#  J         #   #   1   1   1   #            #',
'# ===   P    #   #               #     w   3       D',
'###############~~#~~~~~~~~~~~~~~~##~~#################'] },
{ name: 'בִּיצַּת הַצְּפַרְדְּעִים', theme: 2, w: 56, tip: 'הַצְּפַרְדְּעִים מַשְׁפְּרִיצוֹת. חַכּוּ לָרֶגַע הַנָּכוֹן', map: [
'########################################################',
'#                                                      ',
'#  2 2 2           1 1 1          K             3 ',
'# =======    H=================  ===   H===========',
'#            H                         H              ',
'#       ===  H  1     1     1          H    1    1',
'#            H                m        H           ',
'#  1      ######################    ##############H   ',
'# ===                                             H   ',
'#        1    G    1        1         ===    1    H   ',
'# P   ^      ===       w   ===  w  ^       w     m    D',
'###################~~###################~~##############'] },
{ name: 'לַיְלָה שֶׁל גַּחְלִילִיּוֹת', theme: 4, w: 56, dark: 1, tip: 'חָשׁוּךְ כָּאן. הַגַּחְלִילִית שֶׁל גִּידִי מְאִירָה אֶת הַדֶּרֶךְ', map: [
'########################################################',
'#                 #                        #',
'#   1    1    1   #      2   2       1     #    3',
'#  ===  ===  ===  #   H=======    =====    #  ====',
'#                 #   H                    #',
'# H      b          b H      ===        b      ===',
'# H                   H',
'# H=====   =======#   H   =====    H=====#         ===',
'# H  1    G    1  #   H 1     1    H   1 #    1',
'#   ===  ===  === #  ###     ###   H     #   ====',
'# P          D    #     w    ^     H w ^ #        w  K',
'###################~~############~~###########~~########'] },
{ name: 'נְהַר הַזּוֹהַר', theme: 5, w: 64, tip: 'הָעֲנָנוֹן נָח כְּשֶׁעוֹמְדִים עַל הַקַּרְקַע', map: [
'################################################################',
'#',
'#  1 1          2           1 1          2         3',
'# =====        ===   s     =====   s    ===      =====',
'#',
'#       1  b          1            1          b        1',
'#      ===           ===          ===    b            ===   K',
'#                                                            ===',
'#   J        f    1        ===              1',
'#  ===      ###  ===    G         ###      ===    ===',
'# P                    ===    m      w                     1 D',
'######~~~~~~~~~~~~~~~~~~~~~~####~~#####~~~~~~~~~~~~~~~~~~#######'] },
{ name: 'מֶלֶךְ הַצְּפַרְדְּעִים', theme: 2, w: 40, boss: 1, tip: 'הַכְנִיסוּ אֶת הַמֶּלֶךְ לְבוּעוֹת, וְהוּא יַחֲזִיר אֶת הַפַּעֲמוֹן', map: [
'########################################',
'#',
'#    1 1                        1 1',
'#   =====                      =====',
'#',
'# ===       =====    B  =====       ===',
'#',
'#     ====        ====        ====',
'#  h                                  ',
'#      G   ===            ===       ',
'# P   ===                            D',
'########################################'] }
];

function parseLevel(def) {
  var g = [], ents = [], start = { x: 32, y: 32 };
  for (var y = 0; y < ROWS; y++) {
    var row = def.map[y] || '';
    while (row.length < def.w - 1) row += (y === 0 || y === ROWS - 1) ? '#' : ' ';
    row = row.slice(0, def.w - 1) + '#';
    var out = [];
    for (var x = 0; x < def.w; x++) {
      var c = row[x];
      if ('#=H^~f'.indexOf(c) >= 0) { out.push(c); continue; }
      out.push(' ');
      if (c === 'P') start = { x: x * T + 3, y: y * T + 2 };
      else if (c !== ' ') ents.push({ c: c, x: x * T, y: y * T });
    }
    g.push(out);
  }
  return { g: g, ents: ents, start: start, w: def.w };
}

function World(n) {
  this.n = n;
  var L = parseLevel(LEVELS[n]);
  this.g = L.g; this.w = L.w; this.start = L.start;
  this.items = []; this.foes = []; this.shots = []; this.ev = [];
  this.t = 0; this.boss = null; this.door = { x: 0, y: 0 };
  for (var i = 0; i < L.ents.length; i++) {
    var e = L.ents[i];
    if (e.c === 'D') this.door = { x: e.x, y: e.y };
    else if ('wbsmB'.indexOf(e.c) >= 0) {
      var big = e.c === 'B';
      this.foes.push({ c: e.c, x: e.x, y: e.y, hx: e.x, hy: e.y, d: -1, on: true,
        hp: big ? 16 : e.c === 'm' ? 2 : 1, max: 16, hit: 0, cd: 80, w: big ? 32 : 16, h: big ? 32 : 16 });
    } else this.items.push({ c: e.c, x: e.x, y: e.y, on: true });
  }
  this.p = { key: false, gun: false, jet: false };
  this.spawn();
}
World.prototype = {
  spawn: function () {
    var o = this.p;
    /* אחרי פסילה חוזרים למקום הבטוח האחרון, לא לתחילת השלב */
    var s0 = this.safe || this.start;
    this.p = { x: s0.x, y: s0.y, vx: 0, vy: 0, w: 10, h: 14, ground: false, coy: 0, buf: 0,
      face: 1, climb: false, pj: true, rise: false, jetOn: false, fuel: 100, cd: 0, inv: this.safe ? 150 : 90, ram: 0, rc: 0, pf: true,
      key: o.key, gun: o.gun, jet: o.jet, dead: false, won: false, walk: 0 };
    this.shots = [];
  },
  tile: function (x, y) {
    if (x < 0 || x >= this.w || y < 0) return '#';
    if (y >= ROWS) return ' ';
    return this.g[y][x];
  },
  /* מקום בטוח: קרקע יציבה, בלי סכנה בשני משבצות ובלי יצור קרוב */
  calm: function (p) {
    var x = Math.floor((p.x + 5) / T), y = Math.floor((p.y + 7) / T), i, j, k;
    for (i = x - 2; i <= x + 2; i++) for (j = y; j <= y + 1; j++) { k = this.tile(i, j); if (k === '^' || k === 'f' || k === '~') return false; }
    k = this.tile(x, y + 1); if (k !== '#' && k !== '=') return false;
    for (i = 0; i < this.foes.length; i++) { k = this.foes[i]; if (k.on && Math.abs(k.x + k.w / 2 - p.x - 5) < 52 && Math.abs(k.y + k.h / 2 - p.y - 7) < 40) return false; }
    return true;
  },
  emit: function (t, x, y, v) { this.ev.push({ t: t, x: x, y: y, v: v }); },
  solidBox: function (x, y, w, h) {
    var x0 = Math.floor(x / T), x1 = Math.floor((x + w - 0.01) / T), y0 = Math.floor(y / T), y1 = Math.floor((y + h - 0.01) / T);
    for (var j = y0; j <= y1; j++) for (var i = x0; i <= x1; i++) if (this.tile(i, j) === '#') return true;
    return false;
  },
  movePlayer: function (inp) {
    var p = this.p, jp = inp.j && !p.pj;
    p.pj = inp.j;
    var dir = (inp.r ? 1 : 0) - (inp.l ? 1 : 0), tv = dir * (p.ground ? 1.55 : 1.7), a = p.ground ? 0.3 : 0.25, fp = inp.f && !p.pf;
    /* נגיחה: זינוק קצר קדימה */
    p.pf = inp.f; if (p.rc > 0) p.rc--;
    if (fp && !p.gun && p.ground && p.rc === 0) { p.ram = 15; p.rc = 34; this.emit('ram', p.x + 5, p.y + 12); }
    if (p.ram > 0) { p.ram--; tv = p.face * 3.3; a = 1.1; dir = 0; }
    if (dir) p.face = dir;
    if (p.vx < tv) p.vx = Math.min(tv, p.vx + a); else if (p.vx > tv) p.vx = Math.max(tv, p.vx - a);
    if (jp) p.buf = 11; else if (p.buf > 0) p.buf--;
    if (p.ground) p.coy = 10; else if (p.coy > 0) p.coy--;
    var cx = Math.floor((p.x + p.w / 2) / T);
    var vine = this.tile(cx, Math.floor((p.y + p.h - 3) / T)) === 'H' || this.tile(cx, Math.floor((p.y + 4) / T)) === 'H';
    var was = p.climb;
    if (vine && (p.climb || (inp.j && p.vy > -1.5)) && !(p.ground && !inp.j)) {
      p.climb = true; p.rise = false; p.jetOn = false;
      p.vy = inp.j ? -1.35 : 0.9;
    } else {
      p.climb = false;
      if (was && inp.j && !vine) { p.vy = -3.1; p.buf = 0; }
      if (p.buf > 0 && p.coy > 0) {
        p.vy = -4.5; p.buf = 0; p.coy = 0; p.rise = true; p.ground = false;
        this.emit('jump', p.x, p.y);
      } else if (jp && p.coy === 0 && p.jet && p.fuel > 5) { p.jetOn = true; p.buf = 0; }
      if (p.jetOn && inp.j && p.fuel > 0) {
        p.vy = Math.max(p.vy - 0.42, -1.9); p.fuel -= 0.5; p.rise = false;
        if (this.t % 3 === 0) this.emit('jet', p.x + 5 - p.face * 5, p.y + 13);
      } else p.jetOn = false;
      if (p.rise && !inp.j && p.vy < -1.6) p.vy = -1.6;
      if (p.vy >= 0) p.rise = false;
      p.vy = Math.min(p.vy + 0.2, 4);
    }
    /* sideways */
    var nx = p.x + p.vx;
    if (this.solidBox(nx, p.y, p.w, p.h)) {
      nx = p.vx > 0 ? Math.floor((nx + p.w) / T) * T - p.w : Math.floor(nx / T) * T + T;
      p.vx = 0;
      if (this.solidBox(nx, p.y, p.w, p.h)) nx = p.x;
    }
    p.x = nx;
    /* up and down */
    var ob = p.y + p.h, ny = p.y + p.vy, land = p.ground, vy0 = p.vy;
    p.ground = false;
    if (p.vy < 0) {
      if (this.solidBox(p.x, ny, p.w, p.h)) { ny = Math.floor(ny / T) * T + T; p.vy = 0; }
    } else {
      var ty = Math.floor((ny + p.h) / T), x0 = Math.floor(p.x / T), x1 = Math.floor((p.x + p.w - 0.01) / T);
      for (var i = x0; i <= x1; i++) {
        var c = this.tile(i, ty);
        if (c === '#' || (c === '=' && ob <= ty * T + 0.01)) {
          ny = ty * T - p.h; p.vy = 0; p.ground = true; p.climb = false;
        }
      }
      if (p.ground && !land && vy0 > 2) this.emit('land', p.x + 5, ty * T);
    }
    p.y = ny;
    if (p.ground && p.jet) p.fuel = Math.min(100, p.fuel + 1.5);
    p.walk = p.ground && Math.abs(p.vx) > 0.2 ? p.walk + Math.abs(p.vx) : 0;
    /* dangerous tiles */
    if (p.y > ROWS * T) return true;
    var ax = p.x + 2, bx = p.x + p.w - 2, by = p.y + p.h, ay = p.y + 2;
    for (var ry = Math.floor(ay / T); ry <= Math.floor(by / T); ry++)
      for (var rx = Math.floor(ax / T); rx <= Math.floor(bx / T); rx++) {
        var k = this.tile(rx, ry), px = rx * T, py = ry * T;
        if (k === '^' && by > py + 10 && bx > px + 5 && ax < px + 11) return true;
        if (k === 'f' && by > py + 9 && bx > px + 5 && ax < px + 11) return true;
        if (k === '~' && by > py + 8) return true;
      }
    return false;
  },
  step: function (inp) {
    var p = this.p, i, f, s;
    this.ev = []; this.t++;
    if (p.dead || p.won) return;
    var die = this.movePlayer(inp);
    if (p.inv > 0) p.inv--;
    if (!die && p.ground && this.t % 6 === 0 && this.calm(p)) this.safe = { x: p.x, y: p.y };
    /* pickups */
    for (i = 0; i < this.items.length; i++) {
      var it = this.items[i];
      if (it.on && p.x < it.x + 14 && p.x + p.w > it.x + 2 && p.y < it.y + 15 && p.y + p.h > it.y + 1) {
        it.on = false;
        if (it.c === 'K') p.key = true;
        if (it.c === 'G') p.gun = true;
        if (it.c === 'J') { p.jet = true; p.fuel = 100; }
        this.emit('get', it.x + 8, it.y + 8, it.c);
      }
    }
    /* player fire */
    if (p.cd > 0) p.cd--;
    if (inp.f && p.gun && p.cd === 0) {
      p.cd = 20;
      this.shots.push({ x: p.x + 5 + p.face * 7, y: p.y + 7, vx: p.face * 3, vy: 0, mine: true, on: true });
      this.emit('shoot', p.x + 5 + p.face * 9, p.y + 7);
    }
    /* foes */
    for (i = 0; i < this.foes.length; i++) {
      f = this.foes[i];
      if (!f.on) continue;
      if (f.hit > 0) f.hit--;
      var dx = p.x + 5 - (f.x + f.w / 2), dy = p.y + 7 - (f.y + f.h / 2);
      if (f.c === 'w') {
        var fx = f.x + f.d * 0.55, ahead = Math.floor((f.d > 0 ? fx + 14 : fx + 2) / T), fy = f.y / T;
        var below = this.tile(ahead, fy + 1), at = this.tile(ahead, fy);
        if (at === '#' || at === '^' || at === 'f' || (below !== '#' && below !== '=')) f.d = -f.d; else f.x = fx;
      } else if (f.c === 'b') {
        f.x = f.hx + Math.sin(this.t * 0.022) * 44; f.y = f.hy + Math.sin(this.t * 0.07) * 9;
        f.d = Math.cos(this.t * 0.022) > 0 ? 1 : -1;
      } else if (f.c === 's') {
        f.y = f.hy + (1 - Math.cos(this.t * 0.03)) * 24;
      } else if (f.c === 'm') {
        f.d = dx > 0 ? 1 : -1;
        if (Math.abs(dx) < 170 && Math.abs(dy) < 40) {
          if (--f.cd <= 0) {
            f.cd = 120;
            this.shots.push({ x: f.x + 8 + f.d * 9, y: f.y + 9, vx: f.d * 1.7, vy: 0, mine: false, on: true });
            this.emit('spit', f.x + 8, f.y + 8);
          }
        } else f.cd = Math.max(f.cd, 50);
      } else if (f.c === 'B') {
        var rage = f.hp <= 5 ? 1.5 : 1;
        f.ph = (f.ph || 0) + 0.012 * rage;
        f.x = f.hx - 8 + Math.sin(f.ph) * 190; f.y = f.hy - 24 + Math.sin(f.ph * 2.3) * 46;
        f.d = dx > 0 ? 1 : -1;
        if (--f.cd <= 0) {
          f.cd = rage > 1 ? 75 : 105;
          var m = Math.sqrt(dx * dx + dy * dy) || 1;
          this.shots.push({ x: f.x + 16, y: f.y + 20, vx: dx / m * 1.6, vy: dy / m * 1.6, mine: false, on: true, ghost: true });
          this.emit('spit', f.x + 16, f.y + 20);
        }
      }
      /* touching the player */
      var pad = f.c === 'B' ? 5 : 3;
      if (p.x < f.x + f.w - pad && p.x + p.w > f.x + pad && p.y < f.y + f.h - 1 && p.y + p.h > f.y + pad + 1) {
        if ((f.c === 'w' || f.c === 'b') && p.vy > 0.3 && p.y + p.h < f.y + 11) {
          this.hurt(f, 1); p.vy = inp.j ? -4 : -2.8; p.rise = false; p.ground = false;
        } else if (p.ram > 0 && f.c !== 'B') { this.hurt(f, 2); }
        else if (p.inv === 0) die = true;
      }
    }
    /* shots */
    for (i = 0; i < this.shots.length; i++) {
      s = this.shots[i]; s.x += s.vx; s.y += s.vy;
      if (s.x < 0 || s.x > this.w * T || s.y < 0 || s.y > ROWS * T) { s.on = false; continue; }
      if (!s.ghost && this.tile(Math.floor(s.x / T), Math.floor(s.y / T)) === '#') { s.on = false; this.emit('puff', s.x, s.y); continue; }
      if (s.mine) {
        for (var q = 0; q < this.foes.length; q++) {
          f = this.foes[q];
          if (f.on && s.on && s.x > f.x && s.x < f.x + f.w && s.y > f.y - 1 && s.y < f.y + f.h + 1) { s.on = false; this.hurt(f, 1); }
        }
      } else if (p.inv === 0 && s.x > p.x && s.x < p.x + p.w && s.y > p.y && s.y < p.y + p.h) { s.on = false; die = true; }
    }
    this.shots = this.shots.filter(function (z) { return z.on; });
    if (die) { p.dead = true; this.emit('die', p.x + 5, p.y + 7); return; }
    if (p.key && Math.abs(p.x + 5 - this.door.x - 8) < 7 && Math.abs(p.y + 7 - this.door.y - 8) < 9) {
      p.won = true; this.emit('win', this.door.x + 8, this.door.y + 8);
    }
  },
  hurt: function (f, n) {
    f.hp -= n; f.hit = 8;
    if (f.hp > 0) { this.emit('hit', f.x + f.w / 2, f.y + f.h / 2); return; }
    f.on = false;
    this.emit(f.c === 'B' ? 'bossdie' : 'kill', f.x + f.w / 2, f.y + f.h / 2, f);
    if (f.c === 'B') { this.items.push({ c: 'K', x: 19 * T + 8, y: 6 * T, on: true }); this.shots = []; }
  }
};
if (typeof module !== 'undefined') module.exports = { World: World, LEVELS: LEVELS, T: T, ROWS: ROWS };
