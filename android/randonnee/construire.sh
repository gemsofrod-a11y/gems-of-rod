#!/usr/bin/env bash
# Fabrique build/sentiers.apk avec les seuls outils du SDK Android (platforms;android-36, build-tools;36.0.0) et Java 17 ou plus.
# L'application embarque docs/randonnee : une seule source pour le web et Android.
# Usage : ANDROID_HOME=… SENTIERS_KEYSTORE=…/sentiers.jks SENTIERS_PASSWORD_FILE=…/motdepasse.txt ./construire.sh
# La clé de signature ne va jamais dans le dépôt : sans elle, plus aucune mise à jour possible.
set -euo pipefail
cd "$(dirname "$0")"
VERSION_CODE=1 VERSION_NAME=1.0
T="$ANDROID_HOME/build-tools/36.0.0" JAR="$ANDROID_HOME/platforms/android-36/android.jar" B=build
rm -rf "$B"; mkdir -p "$B/classes" "$B/gen"
"$T/aapt2" compile --dir res -o "$B/res.zip"
"$T/aapt2" link -I "$JAR" --manifest AndroidManifest.xml -A ../../docs/randonnee --java "$B/gen" -o "$B/base.apk" \
  --min-sdk-version 26 --target-sdk-version 36 --version-code $VERSION_CODE --version-name $VERSION_NAME "$B/res.zip"
javac -Xlint:all,-options,-deprecation -Werror --release 17 -classpath "$JAR" -d "$B/classes" $(find java "$B/gen" -name '*.java')
"$T/d8" --release --min-api 26 --lib "$JAR" --output "$B" $(find "$B/classes" -name '*.class')
(cd "$B" && zip -qj base.apk classes.dex)
"$T/zipalign" -f -P 16 4 "$B/base.apk" "$B/aligne.apk"
"$T/apksigner" sign --ks "$SENTIERS_KEYSTORE" --ks-key-alias sentiers --ks-pass "file:$SENTIERS_PASSWORD_FILE" --min-sdk-version 26 --out "$B/sentiers.apk" "$B/aligne.apk"
"$T/apksigner" verify --print-certs "$B/sentiers.apk"
