"""
Efek suara Susuk Mbah. Jalankan:  python3 src/videos/susuk-mbah/sfx.py
Hasil: public/susuk-mbah/sfx.m4a. Waktu dihitung dari awal adegan (B), sama seperti shots.tsx.
"""
import json, os, sys
AKAR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
sys.path.insert(0, os.path.join(AKAR, 'scripts'))
from sfx_lib import *  # noqa

subs = json.load(open(os.path.join(os.path.dirname(__file__), 'subs.json')))
DUR = round(subs[-1][1] + 1.2, 2)
B = [0] + [round((subs[i][1] + subs[i + 1][0]) / 2, 2) for i in range(len(subs) - 1)] + [DUR]
m = Campur(DUR)


def tawa_samar(dur=2.2, seed=4):
    """Tawa perempuan samar dari kejauhan: deret 'ha' bernada tinggi, berformant, bergema."""
    r = np.random.default_rng(seed)
    out = np.zeros(int(dur * SR))
    k, t0 = 0, 0.0
    while t0 < dur - 0.3:
        d = 0.12 + r.random() * 0.05
        t = t_(d)
        f0 = 380 - k * 12 + r.random() * 30
        src = np.sign(np.sin(2 * np.pi * f0 * t)) * 0.4 + bp(r.standard_normal(len(t)), 1500, 4000) * 0.5
        v = bp(src, 700, 1100) + bp(src, 1600, 2300) * 0.6 + bp(src, 2800, 3300) * 0.3
        v *= np.sin(np.pi * t / d) ** 2
        s = int(t0 * SR)
        out[s: s + len(v)] += v[: len(out) - s]
        t0 += d + 0.08 + r.random() * 0.05
        k += 1
    return norm(out * np.linspace(1, 0.5, len(out)), 1)


def angin_malam(dur, seed=6):
    r = np.random.default_rng(seed)
    t = t_(dur)
    x = bp(r.standard_normal(len(t)), 200, 900) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.09 * t + 1)) + bp(r.standard_normal(len(t)), 900, 2400) * 0.25 * (0.5 + 0.5 * np.sin(2 * np.pi * 0.05 * t))
    return norm(x, 1)


def api_tungku(dur, seed=2):
    """Gemeretak api kayu: derau rendah + letupan kecil acak."""
    r = np.random.default_rng(seed)
    t = t_(dur)
    x = lp(r.standard_normal(len(t)), 700) * 0.35
    for _ in range(int(dur * 6)):
        c = modal([900 + r.random() * 1500], [0.004], [1], 0.02) * (0.3 + r.random())
        s = int(r.random() * (len(t) - len(c)))
        x[s: s + len(c)] += c
    return norm(x, 1)


# --- suasana -------------------------------------------------------------------------------
m.suasana(jangkrik(9, 5, 3), 0, B[7], vol=-31, fade=1.0)                     # desa malam
m.suasana(angin_malam(12), 0, B[7], vol=-36, fade=1.0)
m.suasana(dengung(B[7] - B[1], 52, 0.6, 3), B[1], B[7], vol=-34, fade=2.0)
m.suasana(api_tungku(10), B[7], B[14], vol=-30, fade=0.6)                     # dapur
m.suasana(jangkrik(9, 4, 7), B[14], B[19], vol=-32, fade=0.8)                 # jalan malam ke rumah Mbah
m.suasana(angin_malam(12, 9), B[14], B[19], vol=-32, fade=0.8)
m.suasana(dengung(B[27] - B[19], 46, 1.1, 5), B[19], B[27], vol=-29, fade=2.0)   # ruang tengah
m.suasana(detak_jam(14, 1.0), B[19], B[27], vol=-36, fade=0.5)
m.suasana(jangkrik(9, 3, 11), B[27], B[29], vol=-34, fade=1.0)               # kamar Raka
m.suasana(angin_malam(10, 12), B[27], B[29], vol=-30, fade=1.0)
m.suasana(burung(12, 6, 5), B[29], B[35], vol=-36, fade=1.0)                  # senja di pagar
m.suasana(api_tungku(10, 8), B[35], B[40], vol=-34, fade=0.8)                 # rumah dukun: bara kemenyan
m.suasana(dengung(B[40] - B[35], 41, 0.8, 7), B[35], B[40], vol=-31, fade=1.5)
m.suasana(jangkrik(9, 5, 13), B[40], B[50], vol=-33, fade=1.0)               # jendela Mbah
m.suasana(dengung(B[50] - B[40], 44, 1.3, 9), B[40], B[50], vol=-28, fade=2.0)
m.suasana(burung(14, 8, 9), B[50], B[56], vol=-34, fade=1.0)                  # pagi rumah kosong
m.suasana(dengung(B[56] - B[52], 50, 0.9, 10), B[52], B[56], vol=-31, fade=1.5)
m.suasana(jangkrik(9, 4, 15), B[56], DUR, vol=-33, fade=1.0)                  # tengah malam
m.suasana(dengung(DUR - B[56], 49, 1.2, 12), B[56], DUR, vol=-29, fade=2.0)

# --- momen ---------------------------------------------------------------------------------
m.taruh(hentak(2.6), B[2] + 0.3, vol=-25, gema=0.3)                           # bayangan tua di dinding
m.taruh(bingkai_kayu(), B[13] + 1.7, vol=-24, pan=-0.1, gema=0.2)             # rantang diterima
for k in range(6):
    m.taruh(langkah(0.6), B[14] + 0.2 + k * 0.42, vol=-27, pan=-0.5 + k * 0.1)
m.taruh(derit(1.4, (24, 50), (500, 1300)), B[15] + 0.4, vol=-20, pan=0.2, gema=0.3)   # pintu terbuka sedikit
m.taruh(derit(1.6, (20, 45), (480, 1200)), B[17] + 0.6, vol=-18, pan=0.2, gema=0.35)  # pintu terbuka sendiri
for k in range(3):
    m.taruh(langkah(0.5), B[18] + 0.2 + k * 0.5, vol=-27, gema=0.3)
m.taruh(hentak(3.0), B[21] + 1.0, vol=-22, gema=0.35)                         # susuk dicabut dari pipi
m.taruh(hentak(2.8), B[23] + 0.02, vol=-10, gema=0.4, panjang_gema=1.2)       # JANGAN LIHAT!
m.taruh(kedip_lampu(0.3), B[23] + 0.05, vol=-20)
m.taruh(tawa_samar(2.4, 4), B[28] + 1.2, vol=-24, pan=0.5, gema=0.6, panjang_gema=1.8)  # tawa di luar jendela
m.taruh(tawa_samar(1.6, 9), B[28] + 3.6, vol=-28, pan=0.6, gema=0.6, panjang_gema=1.8)
for k in range(4):
    m.taruh(langkah(0.55), B[40] + 0.3 + k * 0.48, vol=-28, pan=-0.4 + k * 0.1)
m.taruh(hentak(3.0), B[41] + 0.8, vol=-22, gema=0.4)                          # perempuan tua di jendela
m.taruh(hentak(3.0), B[46] + 0.1, vol=-19, gema=0.4)                          # "kamu sudah melihat wajah Mbah"
m.taruh(lonceng_seram(), B[48] + 0.3, vol=-26, gema=0.5)                       # susuk di telapak tangan
m.taruh(derit(1.2, (20, 40), (450, 1100)), B[50] + 0.5, vol=-26, pan=0.3, gema=0.3)   # pintu terbuka ditiup angin pagi
m.taruh(hentak(3.0), B[55] + 0.2, vol=-20, gema=0.4)                          # tulisan di dinding
m.taruh(tawa_samar(1.8, 21), B[59] + 0.4, vol=-30, pan=-0.3, gema=0.7, panjang_gema=2.0)  # senyumnya
m.taruh(lonceng_seram(), B[60] + 0.6, vol=-22, gema=0.6, panjang_gema=2.2)

out = os.path.join(AKAR, 'public', 'susuk-mbah', 'sfx.m4a')
m.simpan(out)
print('tersimpan', out)
