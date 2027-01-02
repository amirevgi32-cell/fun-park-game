/* Game rules and levels. No drawing here, so it can also be run by the level checker. */
'use strict';
var T = 16, ROWS = 12;

/* # rock  = one-way ledge  H vine  ^ spikes  ~ lava  f fire
   1/2/3 gems  h heart  K key  D door  P start  G blaster  J jetpack
   w beetle  b bat  s spider  m stone face (shoots)  B boss
   S קפיץ  % מדף מתפורר  M V במות זזות (לצדדים, למעלה ולמטה)  j פטרייה קופצת  e קיפוד (לא קופצים עליו)  q דג שקופץ מהמים */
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
'# H===  ===  ===  #   H=======    =====    #  ====',
'# H               #   H                    #',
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


/* ---------- העולמות הבאים: כל שלב מורכב מקטעים שתוכננו ביד, וכל קטע נכנס ויוצא בקרקע יציבה (שורה 10) ---------- */
var CH = {
  hill:   { w: 12, 6: '....1.1.....', 7: '...=====....', 8: '.1........1.', 9: '###......###', 10: '......w.....', 11: '############' },
  steps:  { w: 12, 4: '.......2.2..', 5: '......=====.', 6: '....1.......', 7: '...===......', 8: '.1.......j..', 9: '===.........', 10: '........1...', 11: '############' },
  gap:    { w: 11, 8: '....1.1....', 9: '...........', 10: '...........', 11: '###~~~#####' },
  gap2:   { w: 14, 7: '.....1.........'.slice(0, 14), 8: '....1.1...1...', 9: '.....##.......', 10: '.....##.......', 11: '###~~##~~#####' },
  spikes: { w: 12, 8: '...1....1...', 10: '...^...^....', 11: '############' },
  bush:   { w: 12, 7: '.....3......', 8: '....===.....', 10: '..f.....f...', 11: '############' },
  walkers:{ w: 13, 7: '...1.1.1.....', 8: '...=====.....', 10: '...w....1.w..', 11: '#############' },
  hogs:   { w: 13, 6: '.....2.2.....', 7: '....=====....', 9: '..==.........', 10: '.1....e...1..', 11: '#############' },
  hops:   { w: 12, 7: '...1.1.1....', 10: '...j.....j..', 11: '############' },
  moths:  { w: 14, 6: '.....1..1.....', 7: '....b.........', 9: '...===..===...', 10: '.1..........1.', 11: '####~~~~~~####' },
  plants: { w: 13, 3: '...s.....s...', 7: '.....1.1.....', 8: '....=====....', 10: '.1.........1.', 11: '#############' },
  frog:   { w: 13, 7: '....1..1.....', 8: '..====.......', 9: '........##...', 10: '.1......##m..', 11: '#############' },
  spring: { w: 13, 2: '.....3.......', 3: '.............', 4: '...1.1.1.....', 5: '..=======....', 10: '.....S.......', 11: '#############' },
  tower:  { w: 14, 4: '.....2.2......', 5: '....=====.....', 7: '...####.......', 8: '...####..1....', 9: '...####.===...', 10: '.S.####.....1.', 11: '##############' },
  crumb:  { w: 15, 7: '....1..1..1....', 9: '...%%.%%.%%....', 11: '###~~~~~~~~####' },
  crumb2: { w: 16, 5: '........3.......', 6: '.......%%.......', 8: '....%%....%%....', 10: '..1..........1..', 11: '####~~~~~~~~####' },
  ferry:  { w: 15, 7: '......1.1......', 9: '......M........', 11: '###~~~~~~~~~###' },
  lift:   { w: 14, 4: '.......1.1.1..', 5: '......======..', 8: '...V..........', 10: '............1.', 11: '##############' },
  fish:   { w: 14, 7: '....1....1....', 9: '.....####.....', 10: '...q.####q....', 11: '###~~####~~###' },
  vine:   { w: 13, 2: '.....1.1.1...', 3: '....H=====...', 4: '....H........', 5: '....H....b...', 6: '....H........', 7: '....H...1....', 8: '....H..===...', 9: '....H........', 10: '....H......1.', 11: '#############' },
  tunnel: { w: 14, 5: '...1.1.1.1....', 6: '...########...', 7: '..=########...', 8: '...########...', 9: '==............', 10: '.....1..w.1...', 11: '##############' },
  pit:    { w: 15, 6: '......2........', 7: '.....===.......', 8: '.............1.', 9: '..##.....##....', 10: '..##..^..##.j..', 11: '###############' },
  nest:   { w: 14, 4: '....h.........', 5: '...===..b.....', 7: '.......===....', 9: '..===.........', 10: '..........e.1.', 11: '##############' },
  stair:  { w: 15, 5: '.......3.......', 6: '......###......', 7: '......###......', 8: '....#######....', 9: '....#######....', 10: '..###########.w', 11: '###############' },
  cloudy: { w: 18, 4: '.......1...1......', 5: '..J....b....b.....', 6: '.===....1.1.......', 8: '..................', 9: '.==............==.', 10: '.................1', 11: '####~~~~~~~~~~~###' },
  skyway: { w: 16, 4: '....1.1..1.1....', 5: '...====..====...', 6: '.......b........', 7: '.==..........==.', 9: '==............==', 10: '.....f....f.....', 11: '################' },
  frogs2: { w: 15, 6: '.....1...1.....', 7: '....===.===....', 9: '..##.......##..', 10: '..##m..1...##..', 11: '###############' },
  mix:    { w: 15, 5: '......2.2......', 6: '.....%%%%......', 8: '...S.......1...', 9: '..###......==..', 10: '..###..^.......', 11: '###############' },
  gems:   { w: 12, 4: '....3..3....', 5: '...======...', 7: '.==......==.', 9: '..==....==..', 10: '.....11.....', 11: '############' },
  /* קטעי פעמון: K תמיד דורש טיפוס קטן */
  bell1:  { w: 14, 3: '......K.......', 4: '.....===......', 6: '..===...===...', 8: '...1.===.1....', 9: '..............', 10: '.====....====.', 11: '##############' },
  bell2:  { w: 13, 2: '......K......', 3: '.....===.....', 4: '..1.......1..', 5: '.===.....===.', 10: '......S......', 11: '#############' },
  bell3:  { w: 14, 2: '.......K......', 3: '....H=====....', 4: '....H.........', 5: '....H....s....', 6: '....H.........', 7: '....H.........', 8: '....H.1.1.1...', 9: '....H.........', 10: '....H.........', 11: '##############' },
  bell4:  { w: 16, 4: '.......K........', 5: '......===.......', 7: '...%%.....%%....', 9: '..===......===..', 10: '.......1........', 11: '####~~~~~~~~####' },
  bell5:  { w: 15, 3: '........K......', 4: '.......###.....', 5: '.......###.....', 9: '............==.', 10: '...V...w.......', 11: '###############' },
  start:  { w: 8, 7: '........', 9: '........', 10: '..P.....', 11: '########' },
  startG: { w: 11, 8: '...........', 9: '......G....', 10: '..P..===...', 11: '###########' },
  startJ: { w: 11, 9: '......J....', 10: '..P..===...', 11: '###########' },
  end:    { w: 9, 8: '..1.1....', 10: '.....D...', 11: '#########' }
};
function compose(list) {
  var rows = [], x, y; for (y = 0; y < ROWS; y++) rows.push('');
  list.split(' ').forEach(function (k) {
    var flip = k[0] === '-', c = CH[flip ? k.slice(1) : k]; if (!c) throw new Error('chunk ' + k);
    for (y = 0; y < ROWS; y++) { var s = y === 0 ? '' : (c[y] || ''); while (s.length < c.w) s += y === 0 ? '#' : '.'; s = s.slice(0, c.w); if (flip) s = s.split('').reverse().join(''); rows[y] += s.replace(/\./g, ' '); }
  });
  rows = rows.map(function (q) { return '#' + q.slice(0) + '#'; }); return { w: rows[0].length, map: rows };
}
var ARENA = {
  flat:  ['########################################', '#', '#', '#', '#     1 1                      1 1', '#    =====        ====        =====', '#', '#  h', '# ===        ====      ====       ===', '#      G', '# P   ===                            D', '########################################'],
  water: ['########################################', '#', '#', '#      1 1                    1 1', '#     =====                  =====', '#', '#  h       ====          ====', '# ===                               ===', '#', '#      G        ==========', '# P   ===                            D', '#############~~~##########~~~###########'],
  high:  ['########################################', '#', '#     1 1                      1 1', '#    =====                    =====', '#', '#            =====    =====', '# ===                              ===', '#  h', '#       ====      ====      ====', '#      G', '# P   ===                            D', '########################################']
};
var WORLDS = [{ n: 'הַמְּעָרָה הַזּוֹהֶרֶת', from: 0, to: 7, boss: 'מֶלֶךְ הַצְּפַרְדְּעִים', col: '#2f9a86' }];
/* כל עולם: שלושה שלבים ואחריהם בוס */
[
  { n: 'גַּן הַחֶלְזוֹנוֹת', th: 6, col: '#4f9a3a', boss: 'מַלְכַּת הַחֶלְזוֹנוֹת', k: 2, ar: 'flat', hp: 28, tip: 'כְּשֶׁהִיא מִסְתַּתֶּרֶת בַּקּוֹנְכִיָּה הִיא מִתְגַּלְגֶּלֶת. קוֹפְצִים מֵעָלֶיהָ!', l: [
    ['שְׁבִיל הַטַּל', 'startG hill walkers gap steps -bell1 spikes end', 'עַל הַפִּטְרִיָּה הַקְּפִיצִית קוֹפְצִים הֲכִי גָּבוֹהַּ'],
    ['הַגִּנָּה הַסּוֹדִית', 'startG spring hops gap2 -walkers bell2 pit end', 'פִּטְרִיּוֹת קוֹפְצוֹת: מְחַכִּים שֶׁיִּנְחֲתוּ, וְקוֹפְצִים עֲלֵיהֶן'],
    ['מַדְרֵגוֹת הָאֵזוֹב', 'startG -steps hogs tunnel spring gap bell3 bush end', 'עַל קִפּוֹד לֹא קוֹפְצִים. בּוּעָה אוֹ נְגִיחָה עוֹבְדוֹת'] ] },
  { n: 'מְרוֹמֵי הָעָשִׁים', th: 7, col: '#8a5ac8', boss: 'עָשׁ הַיָּרֵחַ', k: 3, ar: 'high', hp: 16, tip: 'הָאַבְקָה הַנּוֹצֶצֶת נוֹפֶלֶת לְאַט. זָזִים הַצִּדָּה וְיוֹרִים לְמַעְלָה', l: [
    ['מַדְרֵגוֹת הָעֲנָנִים', 'startG skyway moths -gap2 lift bell1 cloudy end', 'עַל בָּמָה זָזָה פָּשׁוּט עוֹמְדִים, וְהִיא לוֹקַחַת'],
    ['לַיְלָה שֶׁל כְּנָפַיִם', 'startJ moths crumb -skyway gems bell4 plants end', 'מַדָּף סָדוּק מִתְפּוֹרֵר. לֹא נֶעֱצָרִים עָלָיו'],
    ['הַגֶּשֶׁר הַמִּתְפּוֹרֵר', 'startG crumb2 -moths ferry tower -bell2 crumb end', 'הַמַּדָּפִים חוֹזְרִים אַחֲרֵי כַּמָּה שְׁנִיּוֹת'] ] },
  { n: 'יָם הַלְּחָשִׁים', th: 8, col: '#1f86b8', boss: 'תְּמָנוּן הַדְּיוֹ', k: 4, ar: 'water', hp: 18, tip: 'הוּא מַשְׁפְּרִיץ לְכָל הַכִּוּוּנִים. עוֹמְדִים בָּרֶוַח בֵּין הַטִּפּוֹת', l: [
    ['הַמַּפָּל הַשָּׁקֵט', 'startG fish gap -ferry frog bell1 -fish end', 'הַדָּגִים קוֹפְצִים מֵהַמַּיִם בְּקֶצֶב קָבוּעַ'],
    ['שׁוּנִית הָאַלְמֻגִּים', 'startG ferry fish hill -gap2 bell4 frogs2 end', 'מְחַכִּים לַבָּמָה, וְקוֹפְצִים כְּשֶׁהִיא קְרוֹבָה'],
    ['מְעָרַת הַגֵּאוּת', 'startG -crumb fish ferry nest -bell5 gap2 fish end', 'בָּמָה עוֹלָה וְיוֹרֶדֶת מַגִּיעָה גָּבוֹהַּ'] ] },
  { n: 'אַרְמוֹן הַכְּפוֹר', th: 9, col: '#4f9ad8', slip: 1, boss: 'דְּרָקוֹן הַכְּפוֹר', k: 5, ar: 'high', hp: 15, tip: 'נְטִיפֵי קֶרַח נוֹפְלִים מֵהַתִּקְרָה. מִסְתַּכְּלִים לְמַעְלָה!', l: [
    ['אוּלַם הַמַּרְאוֹת', 'startG gap spikes -steps hops bell1 lift end', 'הָרִצְפָּה כָּאן חֲלָקָה. עוֹצְרִים מֻקְדָּם'],
    ['גִּנַּת הַנְּטִיפִים', 'startG -hill crumb hogs tower bell2 -gap2 end', 'עַל קֶרַח כְּדַאי לִקְפֹּץ בְּלִי לָרוּץ'],
    ['מִגְדַּל הַכְּפוֹר', 'startJ skyway plants cloudy -pit bell3 stair end', 'עִם הָעֲנָנוֹן: קוֹפְצִים, וְאָז לוֹחֲצִים וּמַחְזִיקִים'] ] },
  { n: 'מַמְלֶכֶת הַפִּטְרִיּוֹת', th: 10, col: '#d0487a', boss: 'מֶלֶךְ הַפִּטְרִיּוֹת', k: 6, ar: 'flat', hp: 32, tip: 'כְּשֶׁהוּא נוֹחֵת יוֹצֵא גַּל לִשְׁנֵי הַצְּדָדִים. קוֹפְצִים מֵעָלָיו', l: [
    ['יַעַר הַכּוֹבָעִים', 'startG spring hops -hops hill bell2 mix end', 'כָּל הַפִּטְרִיּוֹת קוֹפְצוֹת, וְחֶלְקָן גַּם מַקְפִּיצוֹת'],
    ['הַסִּיר הָעֲנָק', 'startG mix -tower pit walkers bell5 spring end', 'קְפִיץ, וְאָז מַדָּף, וְאָז תּוּת גָּדוֹל'],
    ['רִקּוּד הַנְּבָגִים', 'startG hops crumb2 -mix nest -bell1 tunnel hops end', 'מְדַלְּגִים מִמָּקוֹם לְמָקוֹם בְּקֶצֶב'] ] },
  { n: 'מִכְרֵה הַגְּבִישִׁים', th: 11, col: '#c8862a', boss: 'סַרְטַן הַגְּבִישִׁים', k: 7, ar: 'flat', hp: 36, tip: 'הוּא זוֹרֵק גְּבִישִׁים בְּקֶשֶׁת. מִתְקָרְבִים אֵלָיו, וְהֵם עוֹבְרִים מֵעַל', l: [
    ['עֶגְלַת הָאֲבָנִים', 'startG tunnel stair -hogs lift bell3 pit end', 'בְּתוֹךְ הַמִּנְהָרָה אֵין לְאָן לִקְפֹּץ. נוֹגְחִים'],
    ['וְרִידֵי הַזָּהָב', 'startG gems -stair crumb frogs2 bell5 -tunnel end', 'תַּפּוּחֵי זָהָב שָׁוִים הֲכִי הַרְבֵּה'],
    ['לֵב הַמִּכְרֶה', 'startG -pit hogs ferry tower -gems bell4 stair end', 'לְאַט וּבָטוּחַ. יֵשׁ כָּאן הַרְבֵּה קִפּוֹדִים'] ] },
  { n: 'יַעַר הַקּוּרִים', th: 12, dark: 1, col: '#3f6a4a', boss: 'הָעַכְבִישָׁה הַסּוֹרֶגֶת', k: 8, ar: 'high', hp: 15, tip: 'הִיא יוֹרֶדֶת עַל חוּט. כְּשֶׁהִיא לְמַטָּה מִתְרַחֲקִים וְיוֹרִים', l: [
    ['שְׁבִיל הַלְּחִישׁוֹת', 'startG plants vine -plants gap bell3 hogs end', 'מְחַכִּים שֶׁהַפֶּרַח יַעֲלֶה, וְעוֹבְרִים מִתַּחְתָּיו'],
    ['הָעֵצִים הַמִּסְתּוֹבְבִים', 'startG vine crumb -frogs2 plants bell1 moths end', 'עַל צֶמַח מְטַפֵּס מַחְזִיקִים קְפִיצָה'],
    ['סְבַךְ הַלַּיְלָה', 'startG nest -vine fish crumb2 bell4 -nest plants end', 'הַגַּחְלִילִית מַרְאָה אֶת הַדֶּרֶךְ'] ] },
  { n: 'פִּסְגַּת הַסְּעָרָה', th: 13, col: '#4a5ab0', boss: 'עֲנַן הַסְּעָרָה', k: 9, ar: 'flat', hp: 20, tip: 'פַּס אוֹר עַל הָרִצְפָּה? עוֹד רֶגַע יִפְגַּע שָׁם בָּרָק. זָזִים!', l: [
    ['עוֹלִים אֶל הָרוּחַ', 'startJ lift cloudy skyway -crumb bell5 moths end', 'הָעוֹלָם הָאַחֲרוֹן. הַפַּעֲמוֹן הַגָּדוֹל מְחַכֶּה לְמַעְלָה'],
    ['מֵעַל הָעֲנָנִים', 'startG ferry tower -crumb2 mix nest bell2 -ferry end', 'נוֹשְׁמִים עָמֹק, וְקוֹפְצִים'],
    ['שַׁעַר הָרַעַם', 'startJ -skyway stair fish pit -lift bell4 cloudy gems end', 'כָּל מַה שֶּׁלְּמַדְתֶּם, בְּשָׁלָב אֶחָד'] ] }
].forEach(function (q) {
  var from = LEVELS.length; q.l.forEach(function (a) { var c = compose(a[1]); LEVELS.push({ name: a[0], theme: q.th, w: c.w, map: c.map, tip: a[2], dark: q.dark && a === q.l[2] ? 1 : 0, slip: q.slip || 0 }); });
  LEVELS.push({ name: q.boss, theme: q.th, w: 40, boss: q.k, hp: q.hp, tip: q.tip, map: ARENA[q.ar], slip: 0 });
  WORLDS.push({ n: q.n, from: from, to: LEVELS.length - 1, boss: q.boss, col: q.col });
});
function worldOf(n) { for (var i = 0; i < WORLDS.length; i++) if (n <= WORLDS[i].to) return i; return WORLDS.length - 1; }

function parseLevel(def) {
  var g = [], ents = [], start = { x: 32, y: 32 };
  for (var y = 0; y < ROWS; y++) {
    var row = def.map[y] || '';
    while (row.length < def.w - 1) row += (y === 0 || y === ROWS - 1) ? '#' : ' ';
    row = row.slice(0, def.w - 1) + '#';
    var out = [];
    for (var x = 0; x < def.w; x++) {
      var c = row[x];
      if ('#=H^~fS%'.indexOf(c) >= 0) { out.push(c); continue; }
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
  this.t = 0; this.boss = null; this.plats = []; this.zaps = []; this.cr = {}; this.def = LEVELS[n]; this.kind = LEVELS[n].boss || 0; this.seed = n * 7919 + 17; this.door = { x: 0, y: 0 };
  for (var i = 0; i < L.ents.length; i++) {
    var e = L.ents[i];
    if (e.c === 'D') this.door = { x: e.x, y: e.y };
    else if (e.c === 'M' || e.c === 'V') this.plats.push({ c: e.c, x: e.x - 8, y: e.y, hx: e.x - 8, hy: e.y, dx: 0, dy: 0, w: 40 });
    else if ('wbsmBjeq'.indexOf(e.c) >= 0) {
      var big = e.c === 'B';
      this.foes.push({ c: e.c, x: e.x, y: e.y, hx: e.x, hy: e.y, d: -1, on: true,
        hp: big ? this.def.hp || 16 : e.c === 'm' ? 2 : 1, max: big ? this.def.hp || 16 : 1, k: big ? this.kind : 0, st: 0, vx: 0, vy: 0, hit: 0, cd: 80, w: big ? 32 : 16, h: big ? 32 : 16 });
    } else this.items.push({ c: e.c, x: e.x, y: e.y, on: true });
  }
  if (this.kind > 1) this.foes.push({ c: 'B', x: 18 * T, y: 4 * T, hx: 18 * T, hy: 4 * T, d: -1, on: true, hp: this.def.hp, max: this.def.hp, k: this.kind, hit: 0, cd: 110, w: 32, h: 32, st: 0 });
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
      key: o.key, gun: o.gun, jet: o.jet, dead: false, won: false, walk: 0, on: null };
    this.shots = []; this.zaps = []; this.cr = {};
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
    for (i = 0; i < this.zaps.length; i++) if (Math.abs(this.zaps[i].x - p.x - 5) < 40) return false;
    k = this.tile(x, y + 1); if (k !== '#' && k !== '=' || this.p.on) return false;
    for (i = 0; i < this.foes.length; i++) { k = this.foes[i]; if (k.on && Math.abs(k.x + k.w / 2 - p.x - 5) < 52 && Math.abs(k.y + k.h / 2 - p.y - 7) < 40) return false; }
    return true;
  },
  rnd: function () { this.seed = (this.seed * 16807) % 2147483647; return (this.seed & 0xfffffff) / 0x10000000; },
  emit: function (t, x, y, v) { this.ev.push({ t: t, x: x, y: y, v: v }); },
  solidBox: function (x, y, w, h) {
    var x0 = Math.floor(x / T), x1 = Math.floor((x + w - 0.01) / T), y0 = Math.floor(y / T), y1 = Math.floor((y + h - 0.01) / T);
    for (var j = y0; j <= y1; j++) for (var i = x0; i <= x1; i++) if (this.tile(i, j) === '#') return true;
    return false;
  },
  movePlayer: function (inp) {
    var p = this.p, jp = inp.j && !p.pj;
    p.pj = inp.j;
    var dir = (inp.r ? 1 : 0) - (inp.l ? 1 : 0), tv = dir * (p.ground ? 1.55 : 1.7), a = p.ground ? (this.def.slip ? 0.12 : 0.3) : 0.25, fp = inp.f && !p.pf;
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
    /* במה זזה לוקחת את מי שעומד עליה */
    if (p.on) { if (!p.ground) p.on = null; else if (!this.solidBox(p.x + p.on.dx, p.y, p.w, p.h)) p.x += p.on.dx; }
    /* sideways */
    var nx = p.x + p.vx;
    if (this.solidBox(nx, p.y, p.w, p.h)) {
      nx = p.vx > 0 ? Math.floor((nx + p.w) / T) * T - p.w : Math.floor(nx / T) * T + T;
      p.vx = 0;
      if (this.solidBox(nx, p.y, p.w, p.h)) nx = p.x;
    }
    p.x = nx;
    /* up and down */
    if (p.on) p.y = p.on.y - p.h;
    var ob = p.y + p.h, ny = p.y + p.vy, land = p.ground, vy0 = p.vy, was0 = p.on;
    p.ground = false; p.on = null;
    if (p.vy < 0) {
      if (this.solidBox(p.x, ny, p.w, p.h)) { ny = Math.floor(ny / T) * T + T; p.vy = 0; }
    } else {
      var ty = Math.floor((ny + p.h) / T), x0 = Math.floor(p.x / T), x1 = Math.floor((p.x + p.w - 0.01) / T);
      for (var i = x0; i <= x1; i++) {
        var c = this.tile(i, ty);
        if (c === '#' || ((c === '=' || c === '%' && !(this.cr[i + ',' + ty] > 34)) && ob <= ty * T + 0.01)) {
          ny = ty * T - p.h; p.vy = 0; p.ground = true; p.climb = false;
          if (c === '%' && !this.cr[i + ',' + ty]) { this.cr[i + ',' + ty] = 1; this.emit('crack', i * T + 8, ty * T + 3); }
        }
      }
      for (i = 0; i < this.plats.length && !p.ground; i++) {
        var pl = this.plats[i];
        if (p.x + p.w > pl.x + 1 && p.x < pl.x + pl.w - 1 && ob <= pl.y + 3.5 && ny + p.h >= pl.y - 0.01) { ny = pl.y - p.h; p.vy = 0; p.ground = true; p.climb = false; p.on = pl; if (was0) land = true; }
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
        if (k === 'S' && p.vy >= 0 && by > py + 7 && bx > px + 1 && ax < px + 15) { p.vy = -6.5; p.rise = false; p.ground = false; p.on = null; p.buf = 0; this.emit('spring', px + 8, py + 8, rx + ',' + ry); }
      }
    return false;
  },
  step: function (inp) {
    var p = this.p, i, f, s;
    this.ev = []; this.t++;
    if (p.dead || p.won) return;
    /* במות ומדפים */
    for (i = 0; i < this.plats.length; i++) { f = this.plats[i]; var ox = f.x, oy = f.y, ph = this.t * 0.02; if (f.c === 'M') f.x = f.hx + Math.sin(ph) * 44; else f.y = f.hy - 20 + Math.sin(ph) * 40; f.dx = f.x - ox; f.dy = f.y - oy; }
    for (var ck in this.cr) { if (++this.cr[ck] === 35) this.emit('crumble', (+ck.split(',')[0]) * T + 8, (+ck.split(',')[1]) * T + 4); if (this.cr[ck] > 200) delete this.cr[ck]; }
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
      } else if (f.c === 'j') {
        /* פטרייה קופצת: נחה רגע, ואז קפיצה בקשת */
        f.st++; var hp0 = f.st % 96; if (hp0 === 60) { var tx0 = Math.floor((f.x + 8 + f.d * 26) / T), gy0 = Math.round(f.hy / T); var okj = this.tile(tx0, gy0) === ' ' && this.tile(tx0, gy0 + 1) === '#'; if (!okj) f.d = -f.d; }
        if (hp0 >= 60) { var qj = (hp0 - 60) / 36, tx1 = Math.floor((f.x + 8 + f.d * 9) / T), gy1 = Math.round(f.hy / T); f.y = f.hy - Math.sin(qj * Math.PI) * 30; if (this.tile(tx1, gy1) === ' ' && this.tile(tx1, gy1 + 1) === '#') f.x += f.d * 0.62; } else f.y = f.hy;
      } else if (f.c === 'e') {
        var ex = f.x + f.d * 0.4, ea = Math.floor((f.d > 0 ? ex + 14 : ex + 2) / T), ey = Math.round(f.y / T), eb = this.tile(ea, ey + 1), ec = this.tile(ea, ey);
        if (ec !== ' ' || (eb !== '#' && eb !== '=')) f.d = -f.d; else f.x = ex;
      } else if (f.c === 'q') {
        var fq = (this.t + f.hx * 3) % 170; f.st = fq; f.y = f.hy + 14 - (fq < 64 ? Math.sin(fq / 64 * Math.PI) * 74 : 0); f.d = fq < 32 ? 1 : -1;
      } else if (f.c === 'B' && f.k > 1) { this.boss2(f, dx, dy); }
      else if (f.c === 'B') {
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
        if ((f.c === 'w' || f.c === 'b' || f.c === 'j') && p.vy > 0.3 && p.y + p.h < f.y + 11) {
          this.hurt(f, 1); p.vy = inp.j ? -4 : -2.8; p.rise = false; p.ground = false;
        } else if (p.ram > 0 && f.c !== 'B') { this.hurt(f, 2); }
        else if (p.inv === 0) die = true;
      }
    }
    /* shots */
    for (i = 0; i < this.shots.length; i++) {
      s = this.shots[i]; if (s.wait > 0) { s.wait--; continue; } s.x += s.vx; s.y += s.vy; if (s.g) s.vy = Math.min(3.4, s.vy + s.g);
      if (s.life && --s.life <= 0) { s.on = false; continue; }
      if (s.x < 0 || s.x > this.w * T || s.y < 0 || s.y > ROWS * T) { s.on = false; continue; }
      if (!s.ghost && this.tile(Math.floor(s.x / T), Math.floor(s.y / T)) === '#') { s.on = false; this.emit('puff', s.x, s.y); continue; }
      if (s.mine) {
        for (var q = 0; q < this.foes.length; q++) {
          f = this.foes[q];
          if (f.on && s.on && s.x > f.x && s.x < f.x + f.w && s.y > f.y - 1 && s.y < f.y + f.h + 1 && !(f.c === 'q' && f.st >= 64)) { s.on = false; if (f.arm) this.emit('tink', s.x, s.y); else this.hurt(f, 1); }
        }
      } else if (p.inv === 0 && s.x > p.x && s.x < p.x + p.w && s.y > p.y && s.y < p.y + p.h) { s.on = false; die = true; }
    }
    /* ברקים: קודם סימן על הרצפה, ורק אז הפגיעה */
    for (i = 0; i < this.zaps.length; i++) { var zz = this.zaps[i]; zz.t--; if (zz.t === 14) this.emit('zap', zz.x, 176); if (zz.t <= 14 && zz.t > 2 && p.inv === 0 && Math.abs(p.x + 5 - zz.x) < 10) die = true; }
    this.zaps = this.zaps.filter(function (z) { return z.t > 0; });
    this.shots = this.shots.filter(function (z) { return z.on; });
    if (die) { p.dead = true; this.emit('die', p.x + 5, p.y + 7); return; }
    if (p.key && Math.abs(p.x + 5 - this.door.x - 8) < 7 && Math.abs(p.y + 7 - this.door.y - 8) < 9) {
      p.won = true; this.emit('win', this.door.x + 8, this.door.y + 8);
    }
  },
  fire: function (x, y, vx, vy, o) { var s = { x: x, y: y, vx: vx, vy: vy, mine: false, on: true, ghost: true }; for (var k in o || {}) s[k] = o[k]; this.shots.push(s); },
  /* שמונת הבוסים החדשים. f.ph: שעון, f.arm: מוגן כרגע, f.cd: כמה זמן עד ההתקפה (לאנימציה) */
  boss2: function (f, dx, dy) {
    var k = f.k, rage = f.hp <= Math.ceil(f.max / 3), sp = rage ? 1.35 : 1, flo = 11 * T - f.h, cx = f.x + 16, cy = f.y + 16, m = Math.sqrt(dx * dx + dy * dy) || 1, L = T * 2, RR = (this.w - 4) * T, i, q;
    f.rage = rage; f.ph = (f.ph || 0) + 1; if (f.cd > 0) f.cd--;
    if (k === 2) { /* מלכת החלזונות: הולכת, מתכנסת, ומתגלגלת מקיר לקיר */
      f.y += (flo - f.y) * 0.2; q = f.ph % 400; f.arm = q >= 215 && q < 380; f.roll = q >= 250 && q < 380;
      if (q < 215) { f.d = dx > 0 ? 1 : -1; f.x += f.d * 0.55 * sp; if (q % 95 === 60) { f.cd = 0; this.fire(cx + f.d * 14, cy, f.d * 1.5, -1.6, { g: 0.045, s: 1 }); this.emit('spit', cx, cy); } else if (q % 95 < 60) f.cd = 60 - q % 95; }
      else if (q === 249) { f.d = dx > 0 ? 1 : -1; this.emit('ram', cx, cy + 12); }
      else if (f.roll) { f.x += f.d * 2.25 * sp; if (f.x < L) { f.x = L; f.d = 1; this.emit('thud', cx, flo + 28); } if (f.x > RR) { f.x = RR; f.d = -1; this.emit('thud', cx, flo + 28); } }
    } else if (k === 3) { /* עש הירח */
      q = f.ph * 0.011 * sp; f.x = f.hx - 8 + Math.sin(q) * 220; f.y = 3 * T + Math.sin(q * 2.7) * 26; f.d = Math.cos(q) > 0 ? 1 : -1;
      if (f.cd <= 0) { f.cd = rage ? 68 : 96; for (i = -1; i <= 1; i++) this.fire(cx + i * 9, cy + 10, i * 0.55, 0.5, { g: 0.012, s: 2 }); this.emit('spit', cx, cy); }
    } else if (k === 4) { /* תמנון הדיו */
      q = f.ph * 0.014; f.x = f.hx - 8 + Math.sin(q * 0.8) * 110; f.y = 4.6 * T + Math.sin(q * 1.7) * 34; f.d = dx > 0 ? 1 : -1;
      if (f.cd <= 0) { f.cd = rage ? 92 : 125; q = rage ? 8 : 6; var a0 = Math.atan2(dy, dx) + Math.PI / q; for (i = 0; i < q; i++) this.fire(cx, cy, Math.cos(a0 + i * 6.2832 / q) * 1.35, Math.sin(a0 + i * 6.2832 / q) * 1.35, { s: 3 }); this.emit('spit', cx, cy); }
    } else if (k === 5) { /* דרקון הכפור */
      q = f.ph * 0.009 * sp; f.x = f.hx - 8 + Math.sin(q) * 230; f.y = 3.4 * T + Math.cos(q * 3) * 18; f.d = dx > 0 ? 1 : -1;
      if (f.cd <= 0) { f.cd = rage ? 105 : 140; q = Math.atan2(dy, dx); for (i = -1; i <= 1; i++) this.fire(cx + f.d * 14, cy + 2, Math.cos(q + i * 0.3) * 1.5, Math.sin(q + i * 0.3) * 1.5, { s: 4 }); this.emit('spit', cx, cy); }
      if (f.ph % (rage ? 150 : 215) === 100) for (i = 0; i < (rage ? 3 : 2); i++) this.fire(Math.max(30, Math.min((this.w - 2) * T, this.p.x + (i - 0.5) * 62 + (this.rnd() - 0.5) * 30)), 20, 0, 0.1, { g: 0.03, s: 5, wait: 40 });
    } else if (k === 6) { /* מלך הפטריות: קופץ, ובנחיתה יוצאים שני גלים */
      q = f.ph % (rage ? 105 : 140); var J = 52; if (q === 1) { f.from = f.x; f.to = Math.max(L, Math.min(RR, this.p.x - 11)); f.to = f.from + Math.max(-150, Math.min(150, f.to - f.from)); f.d = f.to > f.from ? 1 : -1; }
      f.cd = q > J ? (rage ? 105 : 140) - q : 0; if (q <= J && f.from != null) { var u = q / J; f.x = f.from + (f.to - f.from) * u; f.y = flo - Math.sin(u * Math.PI) * 92; } else f.y = flo;
      if (q === J + 1) { this.emit('thud', cx, flo + 30); this.fire(cx - 14, 11 * T - 6, -1.75, 0, { s: 6, life: 105 }); this.fire(cx + 14, 11 * T - 6, 1.75, 0, { s: 6, life: 105 }); }
    } else if (k === 7) { /* סרטן הגבישים */
      f.y = flo; f.x += f.d * 0.95 * sp; if (f.x < L) { f.x = L; f.d = 1; } if (f.x > RR) { f.x = RR; f.d = -1; }
      if (f.ph % 260 === 0) f.d = -f.d;
      if (f.cd <= 0) { f.cd = rage ? 78 : 108; for (i = 0; i < (rage ? 3 : 2); i++) { var vx7 = Math.max(-2.1, Math.min(2.1, (dx + (i ? (i === 1 ? 46 : -46) : 0)) / 84)); this.fire(cx + (i % 2 ? 12 : -12), cy - 12, vx7, -3.1, { g: 0.075, s: 7 }); } this.emit('spit', cx, cy - 10); }
    } else if (k === 8) { /* העכבישה הסורגת */
      q = f.ph % 310; var low = q > 130 && q < 285; if (!low) f.x += Math.max(-1.15 * sp, Math.min(1.15 * sp, this.p.x - 11 - f.x)); f.x = Math.max(L, Math.min(RR, f.x)); f.d = dx > 0 ? 1 : -1;
      f.warn = q > 95 && q <= 130; var ty = low ? flo - 6 : 2.2 * T; f.y += Math.max(-1.7, Math.min(rage ? 3 : 2.4, ty - f.y));
      if (f.cd <= 0 && q < 92) { f.cd = rage ? 48 : 66; this.fire(cx, cy + 14, 0, 1.5, { s: 8 }); this.emit('spit', cx, cy); }
      if (q === 205) for (i = -1; i < 2; i += 2) this.fire(cx + i * 14, cy + 6, i * 1.6, 0, { s: 8, life: 120 });
    } else { /* ענן הסערה: נעלם, מופיע במקום אחר, וזורק ברקים */
      q = f.ph % (rage ? 200 : 250); if (q === 0) { f.hx = 5 * T + this.rnd() * (this.w - 12) * T; f.hy = (2.6 + this.rnd() * 2.4) * T; }
      f.fade = q < 22 ? q / 22 : q > (rage ? 180 : 230) ? ((rage ? 200 : 250) - q) / 20 : 1; f.x = f.hx + Math.sin(f.ph * 0.03) * 22; f.y = f.hy + Math.sin(f.ph * 0.05) * 8; f.d = dx > 0 ? 1 : -1;
      if (q === 40 || rage && q === 110) { var n9 = rage ? 4 : 3, b9 = this.p.x + 5; for (i = 0; i < n9; i++) this.zaps.push({ x: Math.max(28, Math.min((this.w - 1.8) * T, b9 + (i - (n9 - 1) / 2) * 70 + (this.rnd() - 0.5) * 16)), t: 74 }); this.emit('charge', cx, cy); }
      if (f.cd <= 0) { f.cd = rage ? 84 : 112; this.fire(cx, cy + 10, dx / m * 1.45, dy / m * 1.45, { s: 9 }); this.emit('spit', cx, cy); }
    }
  },
  hurt: function (f, n) {
    f.hp -= n; f.hit = 8;
    if (f.hp > 0) { this.emit('hit', f.x + f.w / 2, f.y + f.h / 2); return; }
    f.on = false;
    this.emit(f.c === 'B' ? 'bossdie' : 'kill', f.x + f.w / 2, f.y + f.h / 2, f);
    if (f.c === 'B') { this.items.push({ c: 'K', x: 19 * T + 8, y: f.k > 1 ? (this.tile(19, 9) === ' ' ? 9 : 7) * T : 6 * T, on: true }); this.shots = []; this.zaps = []; }
  }
};
if (typeof module !== 'undefined') module.exports = { World: World, LEVELS: LEVELS, WORLDS: WORLDS, worldOf: worldOf, T: T, ROWS: ROWS };
