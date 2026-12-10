"""
Pustaka efek suara sintetis (tanpa unduhan): semua bunyi dibuat dari rumus (resonansi, derau tersaring, sapuan nada).
Dipakai oleh skrip sfx per video (mis. src/videos/piring-keempat/sfx.py). Keluaran stereo 48 kHz.

Pola pakai:
    from sfx_lib import *
    mix = Campur(durasi)
    mix.taruh(sendok_jatuh(), 47.7, vol=-8, pan=-0.2)
    mix.simpan('public/<slug>/sfx.m4a')
"""
import subprocess
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve

SR = 48000
rng = np.random.default_rng(7)


def t_(dur):
    return np.arange(int(dur * SR)) / SR


def db(x):
    return 10 ** (x / 20)


def bp(x, lo, hi, order=2):
    return sosfilt(butter(order, [lo, hi], 'bandpass', fs=SR, output='sos'), x)


def lp(x, f, order=2):
    return sosfilt(butter(order, f, 'lowpass', fs=SR, output='sos'), x)


def hp(x, f, order=2):
    return sosfilt(butter(order, f, 'highpass', fs=SR, output='sos'), x)


def norm(x, peak=1.0):
    m = np.max(np.abs(x)) or 1
    return x / m * peak


def env_ad(n, a=0.002, d=0.2):
    t = np.arange(n) / SR
    e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) / d)
    return e


def modal(freqs, decays, amps, dur=1.5, jitter=0.0):
    """Resonansi benda padat: jumlah sinus teredam."""
    t = t_(dur)
    out = np.zeros_like(t)
    for f, d, a in zip(freqs, decays, amps):
        f2 = f * (1 + jitter * (rng.random() - 0.5))
        out += a * np.sin(2 * np.pi * f2 * t + rng.random() * 6.28) * np.exp(-t / d)
    out[: int(0.0015 * SR)] *= np.linspace(0, 1, int(0.0015 * SR))
    return out


def ruang(x, panjang=0.7, basah=0.22, gelap=3500):
    """Gema ruangan sederhana (IR derau meluruh)."""
    n = int(panjang * SR)
    ir = rng.standard_normal(n) * np.exp(-np.arange(n) / (panjang * SR / 6))
    ir = lp(ir, gelap)
    ir[0] = 0
    w = fftconvolve(x, ir)
    w = norm(w, np.max(np.abs(x)) * 0.9) * basah
    y = np.zeros(len(w))
    y[: len(x)] += x * (1 - basah * 0.5)
    return y + w


# ----------------------------------------------------------------- benda
def denting_piring(keras=1.0):
    """Piring keramik bersentuhan / diletakkan."""
    x = modal([2380, 3900, 5650, 7400], [0.12, 0.08, 0.05, 0.03], [1, 0.6, 0.4, 0.25], 0.6, 0.06)
    x += lp(rng.standard_normal(len(x)), 3000) * env_ad(len(x), 0.001, 0.01) * 0.6
    return norm(x, keras)


def denting_sendok_piring(keras=1.0):
    """Sendok logam mengetuk piring."""
    x = modal([3150, 5200, 7900, 9600], [0.25, 0.15, 0.08, 0.05], [1, 0.7, 0.4, 0.3], 0.8, 0.05)
    x += modal([2380, 3900], [0.08, 0.05], [0.5, 0.3], 0.8)
    return norm(x, keras)


def sendok_lantai(n_pantul=4, jarak=0.22):
    """Sendok jatuh ke lantai papan: benturan logam + pantulan yang makin kecil dan makin rapat."""
    total = jarak * n_pantul + 1.2
    out = np.zeros(int(total * SR))
    pos = 0.0
    for i in range(n_pantul):
        k = 0.55 ** i
        hit = modal([1850, 4300, 6900, 9800, 12100], [0.35, 0.22, 0.12, 0.07, 0.04], [1, 0.8, 0.55, 0.35, 0.2], 1.0, 0.08) * k
        thump = lp(rng.standard_normal(int(0.05 * SR)), 900) * env_ad(int(0.05 * SR), 0.001, 0.012) * 0.8 * k
        s = int(pos * SR)
        out[s: s + len(hit)] += hit[: len(out) - s]
        out[s: s + len(thump)] += thump[: len(out) - s]
        pos += jarak * (0.85 ** i)
    return norm(out, 1)


def ketuk_kayu(keras=1.0, dalam=1.0):
    """Ketukan buku jari di meja kayu."""
    x = modal([170 * dalam, 410 * dalam, 920, 1650], [0.09, 0.05, 0.025, 0.012], [1, 0.7, 0.35, 0.15], 0.5)
    x += lp(rng.standard_normal(len(x)), 2500) * env_ad(len(x), 0.0005, 0.006) * 0.9
    return norm(x, keras)


def gelas_getar(dur=0.35):
    """Gelas bergetar di meja (dentingan halus berulang)."""
    out = np.zeros(int((dur + 0.6) * SR))
    for k in range(int(dur / 0.045)):
        g = modal([2950, 6100, 8800], [0.2, 0.1, 0.05], [1, 0.4, 0.2], 0.6) * (0.9 ** k) * (0.6 + 0.4 * rng.random())
        s = int(k * 0.045 * SR)
        out[s: s + len(g)] += g[: len(out) - s]
    return norm(out, 1)


def derit(dur=1.0, f_pulsa=(35, 70), resonan=(520, 1350), kasar=0.5):
    """Derit engsel / tali: denyut gesek-lekat (stick-slip) yang disaring resonansi kayu."""
    t = t_(dur)
    f = np.interp(t, [0, dur * 0.3, dur * 0.7, dur], [f_pulsa[0], f_pulsa[1], f_pulsa[1] * 0.8, f_pulsa[0]])
    f *= 1 + 0.15 * np.sin(2 * np.pi * 3.1 * t) * kasar
    ph = np.cumsum(f) / SR
    pulse = (np.diff(np.floor(ph), prepend=0) > 0).astype(float)
    pulse = pulse * (0.6 + 0.4 * rng.random(len(t)))
    out = np.zeros_like(t)
    for r in resonan:
        out += bp(pulse, r * 0.9, r * 1.1, 2)
    out += bp(pulse, 2500, 4200) * 0.3
    e = np.minimum(1, t / 0.05) * np.minimum(1, (dur - t) / 0.12)
    return norm(out * e, 1)


def kursi_geser(dur=1.2):
    """Kaki kursi kayu digeser di lantai papan."""
    t = t_(dur)
    f = 28 + 22 * np.sin(np.pi * t / dur)
    ph = np.cumsum(f) / SR
    pulse = (np.diff(np.floor(ph), prepend=0) > 0).astype(float)
    nz = rng.standard_normal(len(t))
    gesek = bp(nz, 300, 1800) * (0.35 + 0.65 * lp(pulse, 60) / 0.02)
    kayu = bp(pulse, 140, 260) * 2 + bp(pulse, 600, 900)
    e = np.minimum(1, t / 0.08) * np.minimum(1, (dur - t) / 0.1)
    return norm((gesek * 0.6 + kayu) * e, 1)


def langkah(keras=0.6):
    """Langkah kaki di lantai papan."""
    n = int(0.25 * SR)
    x = lp(rng.standard_normal(n), 500) * env_ad(n, 0.004, 0.035)
    x += modal([120, 260], [0.06, 0.03], [0.6, 0.3], 0.25)
    return norm(x, keras)


def kertas(dur=0.5):
    """Kertas/foto digeser atau dibalik."""
    t = t_(dur)
    nz = hp(rng.standard_normal(len(t)), 1800)
    mod = np.abs(np.sin(2 * np.pi * 14 * t)) ** 3 * 0.6 + 0.4
    e = np.sin(np.pi * t / dur) ** 1.5
    return norm(nz * mod * e, 1)


def bingkai_kayu():
    """Bingkai foto kayu diangkat / bergeser di rak."""
    return norm(modal([380, 900, 1700], [0.05, 0.03, 0.015], [1, 0.5, 0.25], 0.3), 1)


def putar_telepon(angka=(7, 3)):
    """Telepon putar: klik putaran lalu bunyi kembali (dengung pegas) untuk tiap angka."""
    parts = []
    for a in angka:
        roll = bp(rng.standard_normal(int(0.35 * SR)), 900, 3000) * 0.25
        clicks = np.zeros(int((a * 0.1 + 0.2) * SR))
        for k in range(a):
            c = modal([2600, 5100], [0.006, 0.003], [1, 0.5], 0.03)
            s = int(k * 0.1 * SR)
            clicks[s: s + len(c)] += c
        parts += [roll, clicks, np.zeros(int(0.25 * SR))]
    return norm(np.concatenate(parts), 1)


def gagang_telepon():
    """Gagang telepon diangkat/ditaruh (plastik berat)."""
    x = modal([620, 1550, 2900], [0.05, 0.03, 0.015], [1, 0.6, 0.3], 0.3)
    x += lp(rng.standard_normal(len(x)), 1200) * env_ad(len(x), 0.001, 0.02)
    return norm(x, 1)


def nada_sambung(dur=1.0):
    """Nada tunggu telepon (425 Hz) lewat saluran telepon."""
    t = t_(dur)
    x = np.sin(2 * np.pi * 425 * t) * np.minimum(1, t / 0.02) * np.minimum(1, (dur - t) / 0.02)
    return bp(x + rng.standard_normal(len(t)) * 0.02, 300, 3400)


# ----------------------------------------------------------------- suasana
def jangkrik(dur, n=4, seed=3):
    r = np.random.default_rng(seed)
    t = t_(dur)
    out = np.zeros((len(t), 2))
    for i in range(n):
        f = 4200 + r.random() * 1200
        per = 0.55 + r.random() * 0.5
        mod = ((t + r.random() * per) % per) < 0.09  # satu derik
        trill = (np.sin(2 * np.pi * (30 + r.random() * 8) * t) > 0)
        sig = np.sin(2 * np.pi * f * t) * mod * trill
        sig = lp(sig, 7000) * (0.3 + 0.7 * r.random())
        pan = r.random() * 2 - 1
        out[:, 0] += sig * (1 - pan) / 2
        out[:, 1] += sig * (1 + pan) / 2
    return out / max(1e-9, np.max(np.abs(out)))


def detak_jam(dur, per=1.0):
    t = t_(dur)
    out = np.zeros(len(t))
    k = 0
    while k * per < dur - 0.1:
        f = 2600 if k % 2 == 0 else 2150
        c = modal([f, f * 2.3, 900], [0.012, 0.006, 0.02], [1, 0.4, 0.3], 0.08)
        s = int(k * per * SR)
        out[s: s + len(c)] += c[: len(out) - s]
        k += 1
    return norm(out, 1)


def burung(dur, n=10, seed=5):
    r = np.random.default_rng(seed)
    out = np.zeros((int(dur * SR), 2))
    for i in range(n):
        st = r.random() * (dur - 1)
        m = r.integers(2, 5)
        pan = r.random() * 1.6 - 0.8
        for k in range(m):
            d = 0.06 + r.random() * 0.1
            t = t_(d)
            f0, f1 = 2500 + r.random() * 2500, 2500 + r.random() * 3000
            ph = 2 * np.pi * np.cumsum(np.linspace(f0, f1, len(t))) / SR
            c = np.sin(ph + 0.4 * np.sin(2 * np.pi * 60 * t)) * np.sin(np.pi * t / d)
            s = int((st + k * (d + 0.05)) * SR)
            e = min(len(out), s + len(c))
            out[s:e, 0] += c[: e - s] * (1 - pan) / 2
            out[s:e, 1] += c[: e - s] * (1 + pan) / 2
    return out / max(1e-9, np.max(np.abs(out)))


def dengung(dur, dasar=55.0, gelap=1.0, seed=2):
    """Latar mencekam: nada rendah berdenyut + derau angin halus + nada tinggi tipis."""
    r = np.random.default_rng(seed)
    t = t_(dur)
    x = (np.sin(2 * np.pi * dasar * t) + 0.8 * np.sin(2 * np.pi * dasar * 1.06 * t) + 0.4 * np.sin(2 * np.pi * dasar * 2.01 * t))
    x *= 0.7 + 0.3 * np.sin(2 * np.pi * 0.13 * t)
    nz = bp(r.standard_normal(len(t)), 120, 600) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.07 * t + 1))
    tinggi = np.sin(2 * np.pi * 1760 * t) * (0.5 + 0.5 * np.sin(2 * np.pi * 5.3 * t)) * 0.05 * gelap
    y = norm(x, 1) * 0.6 + norm(nz, 1) * 0.35 * gelap + tinggi
    e = np.minimum(1, t / 2.0) * np.minimum(1, (dur - t) / 2.0)
    return y * e


def hentak(dur=3.0):
    """Hentakan kejut: dentum rendah turun + desis naik + kluster nada sumbang."""
    t = t_(dur)
    f = 70 * np.exp(-t * 0.7) + 32
    boom = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 1.0)
    nz = bp(rng.standard_normal(len(t)), 400, 4000) * np.exp(-t / 0.4) * 0.4
    kl = sum(np.sign(np.sin(2 * np.pi * fr * t)) for fr in (1318.5, 1396.9, 1480.0))
    kl = lp(kl, 3000) * np.exp(-t / 1.2) * np.minimum(1, t / 0.05) * 0.12
    return norm(boom + nz + kl, 1)


def kotak_musik(nada, tempo=0.42, dur=None):
    """Kotak musik: lonceng sinus berharmoni, satu nada per ketukan (nada = frekuensi, 0 = diam)."""
    dur = dur or len(nada) * tempo + 2.5
    out = np.zeros(int(dur * SR))
    for i, f in enumerate(nada):
        if not f:
            continue
        b = modal([f, f * 2.01, f * 3.03, f * 4.2], [0.9, 0.4, 0.2, 0.08], [1, 0.35, 0.15, 0.08], 2.2)
        s = int(i * tempo * SR)
        out[s: s + len(b)] += b[: len(out) - s]
    return norm(out, 1)


def lonceng_seram():
    """Satu denting lonceng panjang dengan getaran — penutup."""
    b = modal([523.3, 1046.5 * 1.002, 1569, 2093 * 0.998, 3140], [3.5, 2.2, 1.4, 0.9, 0.5], [1, 0.5, 0.3, 0.2, 0.1], 4.5)
    t = t_(4.5)
    return norm(b * (1 + 0.08 * np.sin(2 * np.pi * 4.2 * t)), 1)


def kedip_lampu(dur=0.35):
    """Lampu berkedip: dengung listrik/desis api yang tersendat."""
    t = t_(dur)
    x = np.sin(2 * np.pi * 100 * t) + 0.5 * np.sin(2 * np.pi * 200 * t)
    gate = (rng.random(len(t) // 400 + 1) > 0.4).repeat(400)[: len(t)]
    x = x * gate + bp(rng.standard_normal(len(t)), 2000, 6000) * 0.3 * gate
    return norm(x * np.sin(np.pi * t / dur), 1)


# ----------------------------------------------------------------- pencampur
class Campur:
    def __init__(self, dur):
        self.buf = np.zeros((int(dur * SR) + SR, 2))
        self.dur = dur

    def taruh(self, x, mulai, vol=-12.0, pan=0.0, gema=0.0, panjang_gema=0.7):
        if gema > 0:
            x = ruang(x if x.ndim == 1 else x.mean(axis=1), panjang_gema, gema)
        if x.ndim == 1:
            x = np.stack([x * (1 - pan) / 2 * 1.41, x * (1 + pan) / 2 * 1.41], axis=1)
        s = int(mulai * SR)
        if s >= len(self.buf):
            return
        e = min(len(self.buf), s + len(x))
        self.buf[s:e] += x[: e - s] * db(vol)

    def suasana(self, x, mulai, selesai, vol=-30.0, fade=1.0):
        """Latar (stereo) diulang/dipotong ke rentang waktu, dengan fade masuk/keluar."""
        n = int((selesai - mulai) * SR)
        if x.ndim == 1:
            x = np.stack([x, x], axis=1)
        reps = int(np.ceil(n / len(x)))
        y = np.tile(x, (reps, 1))[:n].copy()
        f = min(int(fade * SR), n // 2)
        ramp = np.linspace(0, 1, f)[:, None]
        y[:f] *= ramp
        y[n - f:] *= ramp[::-1]
        s = int(mulai * SR)
        self.buf[s: s + n] += y * db(vol)

    def simpan(self, path_m4a, puncak=-3.0):
        y = self.buf[: int(self.dur * SR)]
        y = np.tanh(y * 1.2) / 1.2  # pelindung lonjakan
        m = np.max(np.abs(y))
        if m > db(puncak):
            y = y / m * db(puncak)
        pcm = (np.clip(y, -1, 1) * 32767).astype(np.int16)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'aac', '-b:a', '192k', path_m4a], input=pcm.tobytes(), check=True)
