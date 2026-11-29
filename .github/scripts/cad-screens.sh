#!/usr/bin/env bash
# Installe Studio CAO dans l'émulateur et capture chaque écran de démonstration
# (MainActivity --es demo <nom>, voir App.kt). Usage : cad-screens.sh <apk> <dossier>
set -u
APK="$1"; OUT="$2"; mkdir -p "$OUT"
adb install -r "$APK"
adb shell settings put system screen_off_timeout 1800000
# l'appli Google de l'émulateur plante parfois (SIGILL) et ramène le lanceur au premier plan
adb shell pm disable-user --user 0 com.google.android.googlequicksearchbox > /dev/null 2>&1 || true
for d in projets chaton corps decoration deplacer echelle trilogie mesurer rapport vues rendu export; do
  adb shell am force-stop fr.gemsofrod.cad
  adb shell am start -W -n fr.gemsofrod.cad/.MainActivity --es demo "$d" > /dev/null
  # le moteur 3D (WebGL logiciel dans l'émulateur) a besoin de temps pour la première image
  sleep 40
  # si l'app n'est plus au premier plan, une seconde tentative (la cause est gardée dans les journaux)
  if ! adb shell dumpsys activity activities | grep -m1 'ResumedActivity' | grep -q gemsofrod; then
    echo "$d : app absente du premier plan, nouvelle tentative" | tee -a "$OUT/captures.txt"
    adb shell am start -W -n fr.gemsofrod.cad/.MainActivity --es demo "$d" > /dev/null; sleep 40
  fi
  adb exec-out screencap -p > "$OUT/$d.png"
  # l'app est-elle toujours au premier plan ? (sinon : arrêt, à chercher dans crash.txt)
  echo "capture $d : $(stat -c %s "$OUT/$d.png") octets · $(adb shell dumpsys activity activities | grep -m1 -o 'ResumedActivity.*' | cut -c1-90)" | tee -a "$OUT/captures.txt"
done
adb logcat -d -s chromium:I AndroidRuntime:E > "$OUT/logcat.txt" || true
adb logcat -d -b crash > "$OUT/crash.txt" || true
adb logcat -d | grep -E "gemsofrod|Render process|renderer|lowmemorykiller|ActivityManager: (Process|Killing)" | tail -300 > "$OUT/app.txt" || true
