set -e
cd "$(dirname "$0")/.."; KEY=${KEY_DIR:-key}; node tools/build.mjs; mkdir -p android/assets android/res/mipmap-xxhdpi android/res/mipmap-xhdpi; J=/usr/lib/android-sdk/platforms/android-23/android.jar
cp dist/index.html android/assets/; for s in "xxhdpi 144" "xhdpi 96"; do set -- $s; rsvg-convert -w $2 -h $2 icon.svg -o android/res/mipmap-$1/ic.png 2>/dev/null || convert -background none icon.svg -resize $2x$2 android/res/mipmap-$1/ic.png; done
rm -rf out; mkdir -p out/c; unset JAVA_TOOL_OPTIONS
javac -source 8 -target 8 -Xlint:-options -nowarn -encoding UTF-8 -bootclasspath $J -d out/c $(find android/src -name '*.java')
dalvik-exchange --dex --min-sdk-version=24 --output=out/classes.dex out/c
aapt package -f -M android/AndroidManifest.xml -S android/res -A android/assets -I $J -0 arsc -F out/u.apk
(cd out && aapt add u.apk classes.dex >/dev/null)
zipalign -f 4 out/u.apk out/a.apk
[ -f "$KEY/release.jks" ] || { echo "مفتاح التوقيع مش موجود في $KEY. المفتاح عند إسلام بس"; exit 1; }
apksigner sign --ks $KEY/release.jks --ks-key-alias app --ks-pass file:$KEY/password.txt --out dist/machine-designer.apk out/a.apk
apksigner verify --verbose --min-sdk-version 24 dist/machine-designer.apk | head -5; aapt dump badging dist/machine-designer.apk | head -8; zipalign -c 4 dist/machine-designer.apk && echo aligned; unzip -v dist/machine-designer.apk | grep -E 'arsc|dex|html'; ls -l dist
