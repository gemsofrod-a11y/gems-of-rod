"""Essaie build/sentiers.apk sur l'Android branché : essai.py parcours, retours, insolites, pierres ou horsligne. Captures dans captures/."""
import html, os, re, subprocess, sys, time

ADB = os.environ["ANDROID_HOME"] + "/platform-tools/adb"
APP = "com.gemsofrod.sentiers"
os.makedirs("captures", exist_ok=True)


def adb(*a, limit=90):
    return subprocess.run([ADB, *a], capture_output=True, timeout=limit).stdout


def text(*a, **k):
    return adb(*a, **k).decode("utf8", "replace")


def screen(name):
    open(f"captures/{name}.png", "wb").write(adb("exec-out", "screencap", "-p"))


def ui():
    text("shell", "rm", "-f", "/sdcard/ui.xml")  # sinon, si l'écran bouge encore, on relirait l'ancien
    text("shell", "uiautomator", "dump", "/sdcard/ui.xml")
    return html.unescape(text("shell", "cat", "/sdcard/ui.xml"))


def look(words):
    """Centre du premier élément affiché dont le texte contient `words` (« ^ » : dont le texte commence par)."""
    start, words = ("", words[1:]) if words.startswith("^") else ('[^"]*', words)
    for node in re.findall(r"<node [^>]*>", ui()):
        if re.search(rf'(?:text|content-desc)="{start}{words}', node):
            x1, y1, x2, y2 = map(int, re.search(r'bounds="\[(-?\d+),(-?\d+)\]\[(-?\d+),(-?\d+)\]"', node).groups())
            if x2 - x1 > 20 and y2 - y1 > 20:
                return (x1 + x2) // 2, (y1 + y2) // 2


def story(log):
    """Ce qu'Android dit de la vie de l'application : fermetures, relances, mises à jour en cours."""
    keep = rf"(?:Kill|Force stop|Start proc|died|Displayed|START u0|finish|moveTask|Config).*{APP}|{APP}.*(?:died|kill|crash)|PACKAGE_(?:REPLACED|ADDED|REMOVED)|installPackage|deletePackage|WebViewUpdate|webview.*(?:relro|chang)|Killing .*(?:gms|webview|depend)|overlay.*chang|aw_browser_term|FATAL EXC|ANR in"
    print("--- vie de l'application ---", *[l[:260] for l in log.splitlines() if re.search(keep, l)][-40:], "---", sep="\n")


def find(words, wait=60, scroll=False):
    end = time.time() + wait
    while time.time() < end:
        spot = look(words)
        if spot:
            print("vu :", words)
            return spot
        if scroll:
            swipe()
        time.sleep(1)
    page = ui()
    open("captures/ecran.xml", "w").write(page)
    print(text("shell", "dumpsys window | grep mCurrentFocus"), re.findall(r'(?:text|content-desc)="([^"]+)"', page)[:60])
    story(text("logcat", "-d"))
    raise SystemExit(f"« {words} » absent de l'écran")


def swipe():
    text("shell", "input", "swipe", "540", "2050", "540", "1650", "500")


def tap(words, wait=90, scroll=False, then=None):
    """Touche `words` une fois immobile ; recommence tant que `then` n'apparaît pas."""
    for _ in range(4):
        spot, end = find(words, wait, scroll), time.time() + 60
        while (again := look(words)) != spot and time.time() < end:
            spot = again or spot
        text("shell", "input", "tap", *map(str, spot))
        time.sleep(2)
        if not then:
            return
        end = time.time() + 30
        while time.time() < end:
            if look(then):
                print("vu :", then)
                return
        screen(f"sans-effet-{int(time.time())}")
        print("sans effet :", words, "; à l'écran :", re.findall(r'(?:text|content-desc)="([^"]+)"', ui())[:60])
    raise SystemExit(f"« {words} » n'amène pas « {then} »")


def back():
    text("shell", "input", "keyevent", "BACK")
    time.sleep(3)


def start():
    text("shell", "am", "start", "-W", "-n", f"{APP}/.MainActivity")


def ardeche():
    tap("Commencer par", then="^Randonnées")
    time.sleep(30)
    tap("Agrandir ou r", then="lieux dans un rayon")


def retours():
    """Même suite que la fin du parcours, répétée : fiche, vue immersive, retours jusqu'à l'accueil, réouverture."""
    ardeche()
    for i in range(5):
        print("tour", i + 1)
        tap("Grotte de", then="^Y aller")
        tap("^Vue immersive")
        time.sleep(45)
        for _ in range(4):
            back()
            print(text("shell", "dumpsys window | grep mCurrentFocus").split("/")[-1].strip(), bool(look("lieux dans un rayon")), bool(look("Me localiser")))
        start()
        time.sleep(4)
        find("Me localiser")
        tap("Agrandir ou r", then="lieux dans un rayon")


def parcours():
    find("Commencer par")
    screen("1-accueil")
    tap("Commencer par", then="^Randonnées")
    time.sleep(40)
    screen("2-carte")
    tap("Agrandir ou r", then="lieux dans un rayon")
    screen("3-lieux")
    tap("Grotte de", then="^Y aller")
    time.sleep(12)
    screen("4-fiche")
    tap("Vue immersive")
    time.sleep(75)
    screen("5-immersive")
    for i in range(4):  # le bouton retour ferme ce qui est ouvert, puis met l'application de côté
        back()
        screen(f"6-retour-{i + 1}")
    text("emu", "geo", "fix", "4.4162", "44.3826")
    start()
    time.sleep(4)
    tap("Me localiser")
    time.sleep(4)
    screen("7-permission")
    tap("(?:While using|Only this time)")
    text("emu", "geo", "fix", "4.4162", "44.3826")
    time.sleep(25)
    screen("8-position")


def pierres():
    ardeche()
    tap("^Pierres", then="213 lieux d'extraction")
    time.sleep(3)
    screen("1-extraction")
    tap("^(?:Toutes les pierres|Choisir une pierre)")
    time.sleep(4)
    screen("2-choix")
    print(re.findall(r'(?:text|content-desc)="([^"]+)"', ui())[:60])
    tap("^Saphir \\(", scroll=True, then="^\\d+ lieux d'extraction")
    time.sleep(8)
    screen("3-saphir")
    tap("Carte du monde")
    time.sleep(12)
    screen("4-monde")
    if not look("^Laboratoires"):
        tap("Agrandir ou r")
        time.sleep(2)
    tap("^Taille", then="22 centres de taille")
    time.sleep(6)
    screen("5-taille")
    tap("^Laboratoires", then="26 laboratoires")
    time.sleep(6)
    screen("6-laboratoires")
    tap("LFG", scroll=True, then="30 rue de la Victoire")
    time.sleep(12)
    screen("7-fiche-laboratoire")
    tap("^Y aller")
    time.sleep(12)
    screen("8-y-aller")
    print(text("shell", "dumpsys window | grep mCurrentFocus"))
    start()
    time.sleep(3)
    find("30 rue de la Victoire")


def insolites():
    """Les icônes des lieux reviennent après la carte du monde, y compris quand on ferme puis rouvre l'application."""
    find("Commencer par")
    time.sleep(5)
    text("shell", "am", "force-stop", APP)  # fermée sans avoir choisi : l'accueil doit revenir
    start()
    ardeche()
    tap("^Pierres", then="213 lieux d'extraction")
    tap("Carte du monde")
    time.sleep(10)
    screen("1-monde")
    tap("^Carnet", then="Ajouter une trouvaille")  # la carte reste au monde entier et montre tous les lieux à la fois
    find("Revenir à ma zone")
    time.sleep(10)
    screen("1b-monde-tous-les-lieux")
    tap("^Insolites", then="lieux dans un rayon")
    time.sleep(15)
    screen("2-retour-insolites")
    tap("^Pierres", then="213 lieux d'extraction")
    tap("Carte du monde")
    time.sleep(8)
    text("shell", "am", "force-stop", APP)
    start()
    time.sleep(20)
    find("^Grottes [1-9]")
    screen("3-relance")
    tap("Agrandir ou r")
    tap("^Grottes")
    time.sleep(4)
    screen("4-grottes-eteintes")
    find("^\\d+ lieux dans un rayon")
    row = str(look("^Cascades")[1])
    for _ in range(12):  # jusqu'au dernier bouton de la rangée
        if look("^Laboratoires"):
            break
        text("shell", "input", "swipe", "900", row, "250", row, "500")
        time.sleep(2)
    find("^Laboratoires", wait=5)
    screen("5-boutons-defiles")


def horsligne():
    ardeche()
    tap("^Randonnées", then="^Moins de 5 km")
    tap("^Moins de 5 km")
    time.sleep(3)
    screen("1-sentiers")
    tap("(?:Boucle|Aller simple|Parcours en plusieurs)", then="^Survoler")
    tap("Garder hors ligne", 90, scroll=True)
    time.sleep(2)
    screen("2-telechargement")
    find("Disponible hors ligne", 300)
    screen("3-gardee")
    text("shell", "am", "force-stop", APP)
    text("shell", "cmd connectivity airplane-mode enable; svc wifi disable; svc data disable")
    time.sleep(8)
    net = text("shell", "ping -c 1 -W 4 8.8.8.8; ping -c 1 -W 4 data.geopf.fr 2>&1")
    print(net)
    if " 0% packet loss" in net:
        raise SystemExit("le réseau n'est pas coupé : essai sans valeur")
    start()
    time.sleep(20)
    screen("4-ouverture-sans-reseau")
    if look("Commencer par"):
        tap("Commencer par")
        time.sleep(8)
    if not look("^Carnet") or not look("Importer un GPX"):
        tap("Agrandir ou r")
        time.sleep(2)
    tap("^Carnet", then="Disponible hors ligne")
    screen("5-carnet")
    tap("Disponible hors ligne", then="^Survoler")
    time.sleep(10)
    screen("6-sentier")
    back_to = look("Agrandir ou r")
    if back_to:
        text("shell", "input", "tap", str(back_to[0]), str(back_to[1]))
        time.sleep(3)
    for _ in range(2):  # au plus près, des images jamais affichées avant : seul le téléchargement les a apportées
        text("shell", "input tap 540 900; input tap 540 900")
        time.sleep(6)
    screen("7-sentier-de-pres")
    if not look("^Pierres"):
        raise SystemExit("onglets introuvables")
    tap("^Pierres")
    time.sleep(5)
    screen("8-pierres-sans-reseau")


def settle(calm=75, limit=300):
    """Au premier démarrage, les services Google se remplacent eux-mêmes, et Android ferme alors toute application dont le moteur web s'y est raccroché
    (« depends on provider com.google.android.gms/.fonts.provider.FontsProvider in dying proc »). On attend qu'ils ne changent plus."""
    pid = lambda: text("shell", "pidof", "com.google.android.gms.persistent").strip()
    begin = since = time.time()
    last = pid()
    while time.time() - begin < limit and (not last or time.time() - since < calm):
        time.sleep(3)
        now = pid()
        if now != last:
            last, since = now, time.time()
    print(f"services Google : {'stables' if last and time.time() - since >= calm else 'encore instables'} après {time.time() - begin:.0f} s")


def crashes(log):
    found = [l for l in log.splitlines() if "aw_browser_terminator" in l or f"ANR in {APP}" in l]
    # Android nomme le programme fautif juste après « FATAL EXCEPTION ». L'outil de lecture d'écran (uiautomator) peut planter seul : on l'affiche sans accuser l'application.
    for block in re.findall(r"FATAL EXCEPTION.*(?:\n.*AndroidRuntime.*){0,12}", log):
        ours = f"Process: {APP}" in block or "Process: " not in block and not block.startswith("FATAL EXCEPTION: UiAutomation")
        print("plantage de l'application :" if ours else "plantage d'un autre programme :", block, sep="\n")
        if ours:
            found.append(block.splitlines()[0])
    return found


def run(scenario):
    end = time.time() + 400
    while text("shell", "getprop", "sys.boot_completed").strip() != "1":
        if time.time() > end:
            print(open("captures/emulateur.log").read()[-3000:])
            raise SystemExit("le téléphone simulé n'a pas démarré")
        time.sleep(3)
    settle()
    print(text("install", "-r", "android/randonnee/build/sentiers.apk", limit=200))
    for turn in range(3):
        adb("logcat", "-c")
        start()
        failure = None
        try:
            scenario()
        except SystemExit as e:
            failure = e
        screen("fin")
        log = text("logcat", "-d")
        open(f"captures/journal{turn or ''}.txt", "w").write(log)
        story(log)
        crash = crashes(log)
        print("\n".join(crash) or "aucun plantage")
        if crash or not failure and not text("shell", "pidof", APP).strip():
            raise SystemExit("l'application a planté")
        if not failure:
            return
        # Seul cas où l'on recommence, depuis une application vide : Android l'a fermée parce que les services Google se mettaient à jour (voir settle).
        if not re.search(rf"Killing \d+:{APP}/.*depends on provider com\.google\.android\.gms/.*in dying proc", log):
            raise failure
        print(f"{failure} : fermée par la mise à jour des services Google, tout le scénario est refait")
        text("shell", "cmd connectivity airplane-mode disable; svc wifi enable; svc data enable")
        text("shell", "pm", "clear", APP)
        settle()
    raise failure


run({"parcours": parcours, "retours": retours, "insolites": insolites, "pierres": pierres, "horsligne": horsligne}[sys.argv[1]])
