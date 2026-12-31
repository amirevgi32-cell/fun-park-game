# לפני כל העלאה לפארק

כמה צ'אטים מעלים למאגר הזה במקביל, ולחלקם יש עותק מקור משלהם. כדי שמשחק לא יימחק:

1. `git fetch && git merge --ff-only origin/main` לפני בנייה, ושוב לפני push. לא לדחוף בכוח (`--force`).
2. לא למחוק תיקייה תחת `games/`: `gidi`, `geut`, `crown`, `gomi`, `chess`, `hoops`, `dunes`, `neon`, `deep`, `phoenix`, `isles`, `glass`, `storm`, `liquid`, `horizon`, `fractal`.
3. שני משחקים ארוזים גם בתוך `index.html`, כדי שיעבדו באפליקציות שכבר הותקנו: `<script type="text/plain" id="big-gomi">` ו-`id="big-chess"`. אחרי בנייה מהמקור מעתיקים את שני הבלוקים מ-`index.html` שב-`origin/main`.
4. ב-`index.html` וב-`play.html` חייבים להישאר `gomi` ו-`chess` בתוך `BIG`, `BIGI` ו-`bigIds`.
5. מספר הגרסה (`html` ב-`version.json`, `APPV`, ו-`sw.js`) תמיד גבוה מזה שב-`origin/main`.

בדיקה לפני push:

    for g in gidi geut crown gomi chess; do test -f games/$g/index.html || echo "חסר $g"; done
    grep -q 'id="big-chess"' index.html && grep -q 'id="big-gomi"' index.html && grep -q "chess:{" play.html && grep -q "gomi:{" play.html && echo תקין

## גומי לכוכבים: שכבת הגרפיקה

מגרסה 29, `games/gomi/index.html` והבלוק `id="big-gomi"` כוללים שכבת גרפיקה (מזוהה לפי המילה `hdPatch`) שנבנית בשיחה "פארק משחקים לילדים". העלאה של גומי בלי השכבה מחזירה את הגרפיקה הישנה, ולכן את גומי מעדכנים מהשיחה הזו.

## אחד־עשר המשחקים היפים (מגרסה 30)

`hoops`, `dunes`, `neon`, `deep`, `phoenix`, `isles`, `glass`, `storm`, `liquid`, `horizon`, `fractal`: הגרסה המלאה בתיקיית `games/` (קובץ אחד לכל משחק), והגרסה הדחוסה בתוך `index.html` בבלוקים `id="big-<שם>" data-gz="1"` (gzip ואז base64), שנפתחים דרך הפונקציה `bigGz`. אחרי בנייה מהמקור מעתיקים גם אותם מ-`origin/main`, ומשאירים אותם ב-`BIG`, `BIGI` ו-`bigIds`.

    for g in hoops dunes neon deep phoenix isles glass storm liquid horizon fractal; do test -f games/$g/index.html && grep -q "id=\"big-$g\"" index.html && grep -q "$g:{" play.html || echo "חסר $g"; done
