# machine-designer
ملفات تحديث برنامج "مصمم المكن". البرنامج بيقرا `latest.json` من الفرع `main`.

لنشر تحديث محتوى (مكنة جديدة أو تعديل):
1. زوّد رقم `web` في `version.json` في السورس وابني `index.html` بـ `node build.mjs`.
2. ارفع `index.html` الجديد هنا.
3. في `latest.json`: زوّد `web.version` لنفس الرقم، وحط الـ `sha256` الجديد، واكتب `notes`.

لنشر APK جديد: لازم يتوقع بنفس المفتاح، وارفعه في Releases، وحط `apk.versionCode` ولينك `https://github.com/...` في `latest.json`.
متحطش مفتاح التوقيع هنا.
