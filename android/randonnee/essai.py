"""Essaie build/sentiers.apk sur l'Android branché : ouverture, carte, fiche, bouton retour, position. Captures dans captures/."""
import os, re, subprocess, sys, time

ADB = os.environ["ANDROID_HOME"] + "/platform-tools/adb"
APP = "com.gemsofrod.sentiers"
os.makedirs("captures", exist_ok=True)


def adb(*a, limit=90):
    return subprocess.run([ADB, *a], capture_output=True, timeout=limit).stdout


def text(*a, **k):
    return adb(*a, **k).decode("utf8", "replace")


def screen(name):
    open(f"captures/{name}.png", "wb").write(adb("exec-out", "screencap", "-p"))


def find(words, wait=60):
    """Centre du premier élément affiché dont le texte contient `words`."""
    end = time.time() + wait
    while time.time() < end:
        text("shell", "uiautomator", "dump", "/sdcard/ui.xml")
        ui = text("shell", "cat", "/sdcard/ui.xml")
        for node in re.findall(r"<node [^>]*>", ui):
            if re.search(rf'(?:text|content-desc)="[^"]*{words}', node):
                x1, y1, x2, y2 = map(int, re.search(r'bounds="\[(-?\d+),(-?\d+)\]\[(-?\d+),(-?\d+)\]"', node).groups())
                if x2 > x1 and y2 > y1:
                    return (x1 + x2) // 2, (y1 + y2) // 2
        time.sleep(2)
    open("captures/ecran.xml", "w").write(ui)
    raise SystemExit(f"« {words} » absent de l'écran")


def tap(words, wait=60):
    x, y = find(words, wait)
    text("shell", "input", "tap", str(x), str(y))


def run():
    end = time.time() + 400
    while text("shell", "getprop", "sys.boot_completed").strip() != "1":
        if time.time() > end:
            print(open("captures/emulateur.log").read()[-3000:])
            raise SystemExit("le téléphone simulé n'a pas démarré")
        time.sleep(3)
    time.sleep(15)
    print(text("shell", "dumpsys webviewupdate | grep -m1 Current.WebView"))
    print(text("install", "-r", "android/randonnee/build/sentiers.apk", limit=200))
    adb("logcat", "-c")
    text("shell", "am", "start", "-W", "-n", f"{APP}/.MainActivity")
    try:
        find("Commencer par")
        screen("1-accueil")
        tap("Commencer par")
        time.sleep(40)
        screen("2-carte")
        tap("Agrandir ou r")
        time.sleep(3)
        screen("3-lieux")
        tap("Grotte de")
        time.sleep(12)
        screen("4-fiche")
        tap("Vue immersive")
        time.sleep(75)
        screen("5-immersive")
        for i in range(4):  # le bouton retour ferme ce qui est ouvert, puis met l'application de côté
            text("shell", "input", "keyevent", "BACK")
            time.sleep(3)
            screen(f"6-retour-{i + 1}")
        text("emu", "geo", "fix", "4.4162", "44.3826")
        text("shell", "am", "start", "-W", "-n", f"{APP}/.MainActivity")
        time.sleep(4)
        tap("Me localiser")
        time.sleep(4)
        screen("7-permission")
        tap("(?:While using|Only this time)")
        text("emu", "geo", "fix", "4.4162", "44.3826")
        time.sleep(25)
        screen("8-position")
    finally:
        screen("fin")
        log = text("logcat", "-d")
        open("captures/journal.txt", "w").write(log)
    crash = [l for l in log.splitlines() if "aw_browser_terminator" in l or ("FATAL EXCEPTION" in l) or (APP in l and "has died" in l)]
    print("\n".join(crash) or "aucun plantage")
    if crash or not text("shell", "pidof", APP).strip():
        raise SystemExit("l'application a planté")


run()
