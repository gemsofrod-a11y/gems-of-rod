#!/usr/bin/env python3
"""Voix française hors ligne (Piper, voix « siwis ») pour chaque phrase du tutoriel.
  python3 tts.py <dossier contenant says.json> <modele.onnx>
Écrit voice/<id>.wav et voice.json (durée de chaque phrase, lue par driver.py et compose.py)."""
import json, os, re, subprocess, sys, wave

SPOKEN = [
    (r"Ø", "diamètre"), (r"\b3D\b", "3 D"), (r"\bmm\b", "millimètres"), (r"\bct\b", "carats"),
    (r"[«»“”]", ""), (r"…", ","), (r"\s+", " "),
]


def spoken(t):
    for a, b in SPOKEN: t = re.sub(a, b, t)
    return t.strip()


def main(folder, model):
    says = json.load(open(os.path.join(folder, "says.json")))["says"]
    os.makedirs(os.path.join(folder, "voice"), exist_ok=True)
    out = {}
    for s in says:
        wav = os.path.join(folder, "voice", s["id"] + ".wav")
        subprocess.run([os.environ.get("PIPER", "piper"), "--model", model, "--output_file", wav, "--length_scale", "1.04", "--sentence_silence", "0.25"],
                       input=spoken(s["tts"]), text=True, check=True, capture_output=True)
        with wave.open(wav) as w: dur = w.getnframes() / w.getframerate()
        out[s["id"]] = {"dur": round(dur, 3), "text": s["text"]}
        print(f"{s['id']} {dur:5.1f} s  {s['text'][:70]}", flush=True)
    json.dump(out, open(os.path.join(folder, "voice.json"), "w"), ensure_ascii=False, indent=1)
    print(f"total : {sum(v['dur'] for v in out.values()) / 60:.1f} min de voix")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
