# לפני כל העלאה לפארק

כמה צ'אטים מעלים למאגר הזה במקביל, ולחלקם יש עותק מקור משלהם. כדי שמשחק לא יימחק:

1. `git fetch && git merge --ff-only origin/main` לפני בנייה, ושוב לפני push. לא לדחוף בכוח (`--force`).
2. המשחקים הגדולים בפארק, לא למחוק אף תיקייה מהם: `gidi`, `geut`, `crown`, `gomi`, `chess`, `hoops`, `storm`, `stars`, `cards`, `shesh`.
   **הוסרו לבקשת המשתמש ב-1.1.2027, לא להחזיר:** `dunes`, `neon`, `deep`, `phoenix`, `isles`, `glass`, `liquid`, `horizon`, `fractal` (נשארו בהיסטוריה, למשל ב-b248820).
3. שני משחקים ארוזים גם בתוך `index.html`, כדי שיעבדו באפליקציות שכבר הותקנו: `<script type="text/plain" id="big-gomi">` ו-`id="big-chess"`. אחרי בנייה מהמקור מעתיקים את שני הבלוקים מ-`index.html` שב-`origin/main`.
4. ב-`index.html` וב-`play.html` חייבים להישאר `gomi` ו-`chess` בתוך `BIG`, `BIGI` ו-`bigIds`.
5. מספר הגרסה (`html` ב-`version.json`, `APPV`, ו-`sw.js`) תמיד גבוה מזה שב-`origin/main`.

בדיקה לפני push:

    for g in gidi geut crown gomi chess hoops storm stars cards shesh; do test -f games/$g/index.html || echo "חסר $g"; done
    grep -q 'id="big-chess"' index.html && grep -q 'id="big-gomi"' index.html && grep -q "chess:{" play.html && grep -q "gomi:{" play.html && echo תקין

## גומי לכוכבים: שכבת הגרפיקה

מגרסה 29, `games/gomi/index.html` והבלוק `id="big-gomi"` כוללים שכבת גרפיקה (מזוהה לפי המילה `hdPatch`) שנבנית בשיחה "פארק משחקים לילדים". העלאה של גומי בלי השכבה מחזירה את הגרפיקה הישנה, ולכן את גומי מעדכנים מהשיחה הזו.

## פרקט 27 (`hoops`) וסערה (`storm`)

הגרסה המלאה בתיקיית `games/`, והגרסה הדחוסה בתוך `index.html` בבלוקים `id="big-<שם>" data-gz="1"` (gzip ואז base64), שנפתחים דרך הפונקציה `bigGz`. אחרי בנייה מהמקור מעתיקים גם אותם מ-`origin/main`, ומשאירים אותם ב-`BIG`, `BIGI` ו-`bigIds`.

מגרסה 36 פרקט 27 כולל שכבה (מזוהה לפי המילה `hpPatch`) עם גרפיקה, כרוז, צליל טבעת וחמישה כדרורים, ומגרסה 37 גם פסק זמן, חילופים, תרגילים, קפיצה, ריבאונד, שבע זוויות ואנגלית. השכבה נבנית בשיחה "פארק משחקים לילדים". העלאה בלי השכבה מחזירה את הגרסה הישנה, ולכן את פרקט 27 מעדכנים מהשיחה הזו.

    for g in hoops storm; do test -f games/$g/index.html && grep -q "id=\"big-$g\"" index.html && grep -q "$g:{" play.html || echo "חסר $g"; done
    grep -q hpPatch games/hoops/index.html && echo תקין

## גידי הגדי בתלת ממד (מגרסה 38)

`games/gidi/v3d.js` מצייר את העולם ב-three.js, והמשחק ארוז גם בתוך `index.html` בבלוק `id="big-gidi" data-gz="1"`. נבנה בשיחה "פארק משחקים לילדים". העלאה בלי `v3d.js` מחזירה את הגרפיקה הישנה.

    test -f games/gidi/v3d.js && grep -q 'id="big-gidi"' index.html && echo תקין

## דרך הכוכבים (`stars`, מגרסה 41)

חללית על מסלולים בין כוכבים, באותו סגנון גרפי של גידי. נבנה בשיחה "פארק משחקים לילדים", ולכן מעדכנים מהשיחה הזו. ארוז גם בתוך `index.html` בבלוק `id="big-stars" data-gz="1"`, כולל גופן ומוזיקה, כי באפליקציות ישנות אין לו תיקייה. נשאר ב-`BIG`, `BIGI` ו-`bigIds`.

בפרקט 27 נוספו בגרסה 41 תנועה חלקה, זיכרון ללחיצות (`hpBuf`), קליעה סלחנית יותר וכפתור לרוחב (`l:1` ב-`BIG`).

    test -f games/stars/v3d.js && grep -q 'id="big-stars"' index.html && grep -q "stars:{" play.html && grep -q hpBuf games/hoops/index.html && echo תקין

מגרסה 42 דרך הכוכבים כולל מצערת, עשרה עולמות ושלושים מסלולים עם כוח משיכה שונה (`WORLDS` ב-`games/stars/core.js`).

    grep -q WORLDS games/stars/core.js && echo תקין

מגרסה 43 דרך הכוכבים נפתח לאורך, ויש כפתור לרוחב (`l:1` ב-`BIG`, בלי `w:1`).

## גידי הגדי, מגרסה 44

ארבעים שלבים, תשעה עולמות (`WORLDS` ב-`games/gidi/core.js`) ותשעה בוסים. נבנה בשיחה "פארק משחקים לילדים", ולכן מעדכנים מהשיחה הזו. העלאה של גידי ממקור ישן מחזירה את המשחק לשמונה שלבים.

    grep -q WORLDS games/gidi/core.js && test -f games/gidi/music/boss2.mp3 && echo תקין

## שרשרת הצבעים (`cards`, מגרסה 45)

משחק קלפים בתלת ממד עם שם וציורים מקוריים (לא להשתמש בשם או בקלפים של משחק מסחרי). נבנה בשיחה "פארק משחקים לילדים", ולכן מעדכנים מהשיחה הזו. ארוז גם בתוך `index.html` בבלוק `id="big-cards" data-gz="1"`, ונשאר ב-`BIG`, `BIGI` ו-`bigIds`.

    test -f games/cards/v3d.js && grep -q 'id="big-cards"' index.html && grep -q "cards:{" play.html && echo תקין

מגרסה 45 קוד ההורים מופיע כל 30 דקות משחק (`ltMin:30`, ולא 10).

## פחות הפסקות (מגרסה 46)

בעקבות ביקורת של הורה: בחירת מדבקה ושאלה מילולית מגיעות רק אחת לכמה פעמים (`seldom`), ומגיל 9 עוד פחות. ההסבר לפני שלב חוזר רק בנושא חדש או אחרי טעות, ועד גיל 7 בכל שלב. לא להחזיר אותן לכל תרגיל.

    grep -q "seldom(" index.html && echo תקין

## שש-בש (`shesh`, מגרסה 47)

שש-בש בתלת ממד, עם מסע של 12 תחנות. נבנה בשיחה "פארק משחקים לילדים", ולכן מעדכנים מהשיחה הזו. ארוז גם בתוך `index.html` בבלוק `id="big-shesh" data-gz="1"`, ונשאר ב-`BIG`, `BIGI` ו-`bigIds`. המדור של המשחקים הגדולים במפה נקרא "משחק חופשי", לבקשת המשתמש.

    test -f games/shesh/v3d.js && grep -q 'id="big-shesh"' index.html && grep -q "shesh:{" play.html && echo תקין

## בלי כפל משחקים (מגרסה 49)

שש-בש וגאות מופיעים רק ב"משחק חופשי", בתלת ממד. הגרסאות הישנות שלהם (`CL.backgammon`, `CL.tide`) הוסרו לבקשת המשתמש. לא להחזיר אותן.

בשש-בש כל אחד מטיל קובייה והגדולה פותחת. הקוביות באות מ-`fair()` ב-`games/shesh/core.js`, והיריב לא נוגע בהן. הרמה הקשה היא רשת ב-`games/shesh/brain.js`.

    test -f games/shesh/brain.js && grep -q "fair()" games/shesh/core.js && ! grep -q "CL.backgammon={" index.html && echo תקין
