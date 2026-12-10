"""Dessins des tailles vues de dessus (SVG, trait or), pour la page Tarifs.

Chaque forme est un contour (liste de points) ; les tailles facettées ajoutent une table
(contour réduit) reliée au rondiste, les tailles à degrés des contours emboîtés.
"""
import math

W = H = 120
C = 60


def _pts(pts):
    return " ".join(f"{x:.1f},{y:.1f}" for x, y in pts)


def _scale(pts, k, cx=C, cy=C):
    return [(cx + (x - cx) * k, cy + (y - cy) * k) for x, y in pts]


def _ring(fn, n):
    return [fn(2 * math.pi * i / n) for i in range(n)]


def _round(a=44, b=44, n=16):
    return _ring(lambda t: (C + a * math.sin(t), C - b * math.cos(t)), n)


def _cushion(a=44, b=44, n=24, e=0.55):
    def f(t):
        s, c = math.sin(t), math.cos(t)
        return (C + a * math.copysign(abs(s) ** e, s), C - b * math.copysign(abs(c) ** e, c))
    return _ring(f, n)


def _marquise(n=24, w=28, h=50):
    pts = []
    for i in range(n):
        t = 2 * math.pi * i / n
        y = -h * math.cos(t)
        x = w * math.sin(t) * (1 - (y / h) ** 2) ** 0.35 if abs(y) < h else 0
        pts.append((C + x, C + y))
    return pts


def _pear(n=24):
    pts = []
    for i in range(n):
        t = 2 * math.pi * i / n
        y = -math.cos(t)               # -1 en haut (pointe), 1 en bas (rond)
        k = (1 + y) / 2                 # 0 à la pointe, 1 en bas
        x = 34 * math.sin(t) * (k ** 0.45 if y < 0.3 else 1)
        pts.append((C + x, C + 8 + 46 * y))
    return pts


def _trillion(n=8):
    pts = []
    corners = [(-math.pi / 2), (math.pi / 6), (5 * math.pi / 6)]
    P = [(C + 48 * math.cos(a), C + 6 + 48 * math.sin(a)) for a in corners]
    for i in range(3):
        (x1, y1), (x2, y2) = P[i], P[(i + 1) % 3]
        mx, my = (x1 + x2) / 2, (y1 + y2) / 2
        ox, oy = mx - C, my - C - 6
        L = math.hypot(ox, oy)
        for j in range(n):
            s = j / n
            bulge = 6 * math.sin(math.pi * s)
            x = x1 + (x2 - x1) * s + ox / L * bulge
            y = y1 + (y2 - y1) * s + oy / L * bulge
            pts.append((x, y))
    return pts


def _heart(n=32):
    pts = []
    for i in range(n):
        t = 2 * math.pi * i / n
        x = 16 * math.sin(t) ** 3
        y = -(13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t))
        pts.append((C + x * 2.8, C - 4 + y * 2.8))
    return pts


def _octo(w, h, c):
    return [(C - w + c, C - h), (C + w - c, C - h), (C + w, C - h + c), (C + w, C + h - c),
            (C + w - c, C + h), (C - w + c, C + h), (C - w, C + h - c), (C - w, C - h + c)]


def _brilliant(out, cy=C):
    """Contour + table + étoile : chaque sommet de la table relié à trois points du rondiste."""
    n = len(out)
    cx = sum(x for x, _ in out) / n
    cyy = sum(y for _, y in out) / n
    tab = [_scale([out[i]], 0.52, cx, cyy)[0] for i in range(0, n, 2)]
    lines = []
    for k, (tx, ty) in enumerate(tab):
        for d in (-1, 0, 1):
            ox, oy = out[(2 * k + d) % n]
            lines.append(f'<line x1="{tx:.1f}" y1="{ty:.1f}" x2="{ox:.1f}" y2="{oy:.1f}"/>')
    return (f'<polygon class="o" points="{_pts(out)}"/><polygon points="{_pts(tab)}"/>' + "".join(lines))


def _steps(w, h, c, n=3):
    out = ""
    for i in range(n):
        k = 1 - i * 0.2
        cls = ' class="o"' if i == 0 else ""
        out += f'<polygon{cls} points="{_pts(_octo(w * k, h * k, c * k))}"/>'
    a, b = _octo(w, h, c), _octo(w * (1 - (n - 1) * 0.2), h * (1 - (n - 1) * 0.2), c * (1 - (n - 1) * 0.2))
    out += "".join(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}"/>' for (x1, y1), (x2, y2) in zip(a, b))
    return out


def svg(kind):
    if kind == "rond":
        body = _brilliant(_round())
    elif kind == "ovale":
        body = _brilliant(_round(34, 48))
    elif kind == "coussin":
        body = _brilliant(_cushion(42, 42, 16))
    elif kind == "marquise":
        body = _brilliant(_marquise(16))
    elif kind == "poire":
        body = _brilliant(_pear(16))
    elif kind == "trillion":
        body = _brilliant(_trillion(4))
    elif kind == "emeraude":
        body = _steps(32, 46, 10)
    elif kind == "coeur":
        body = _brilliant(_heart(16))
    elif kind == "cabochon":
        body = ('<ellipse class="o" cx="60" cy="60" rx="40" ry="48"/>'
                '<ellipse cx="60" cy="60" rx="28" ry="35" opacity=".45"/>'
                '<path d="M40 38 Q48 26 62 24" stroke-width="3" stroke-linecap="round" opacity=".8"/>')
    elif kind == "retaille":
        body = (f'<polygon class="d" points="{_pts(_round(52, 52, 24))}"/>' + _brilliant(_round(40, 40)))
    elif kind == "preforme":
        rough = [(60, 12), (88, 22), (104, 50), (98, 84), (72, 106), (40, 102), (18, 78), (16, 44), (34, 20)]
        body = f'<polygon class="o" points="{_pts(rough)}"/><polygon points="{_pts(_scale(rough, .62))}" opacity=".5"/>'
    else:
        raise ValueError(kind)
    return (f'<svg class="x-cut" viewBox="0 0 {W} {H}" aria-hidden="true" fill="none" stroke="currentColor" '
            f'stroke-width=".9" stroke-linejoin="round">{body}</svg>')
