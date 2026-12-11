#!/usr/bin/env python3
"""
Waktu subtitle otomatis dari voice over.

Pakai:
  python3 scripts/waktu.py <audio> <narasi.txt> <keluaran subs.json>

narasi.txt: satu subtitle per baris, urut sesuai suara. Dialog tokoh ditulis "NAMA: teks".
Baris kosong diabaikan. Pakai | di dalam baris untuk memaksa pindah baris subtitle.

Cara kerja:
  1. Kalau faster-whisper terpasang dan modelnya bisa diunduh (mis. di GitHub Actions),
     kata-kata hasil dengar dicocokkan dengan naskah -> waktu tiap kalimat tepat.
  2. Kalau tidak, dipakai deteksi jeda suara (ffmpeg): kalimat dibagi menurut panjangnya
     lalu batasnya ditempel ke jeda terdekat.
"""
import json, re, subprocess, sys
from difflib import SequenceMatcher


def baca_naskah(p):
    rows = []
    for ln in open(p, encoding='utf8'):
        ln = ln.strip()
        if not ln:
            continue
        m = re.match(r'^([A-Z][A-Z .\'-]{1,24}):\s*(.+)$', ln)
        rows.append((m.group(2), m.group(1).strip()) if m else (ln, None))
    return rows


def durasi(audio):
    out = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', audio],
                         capture_output=True, text=True).stdout
    return float(out.strip())


def norm(w):
    return re.sub(r'[^a-z0-9]', '', w.lower())


def pakai_whisper(audio, rows):
    from faster_whisper import WhisperModel  # noqa
    model = WhisperModel('small', device='cpu', compute_type='int8')
    import numpy as np
    pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', audio, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True, check=True).stdout
    sinyal = np.frombuffer(pcm, np.int16).astype(np.float32) / 32768  # array langsung: tidak bergantung pada versi PyAV
    segs, _ = model.transcribe(sinyal, language='id', word_timestamps=True, vad_filter=True)
    words = [(norm(w.word), w.start, w.end) for s in segs for w in s.words if norm(w.word)]
    if not words:
        raise RuntimeError('whisper tidak mendengar kata apa pun')
    naskah = []  # (kata, index kalimat)
    for i, (txt, _) in enumerate(rows):
        for w in txt.replace('|', ' ').split():
            if norm(w):
                naskah.append((norm(w), i))
    sm = SequenceMatcher(None, [w for w, _ in naskah], [w for w, _, _ in words], autojunk=False)
    peta = {}
    for a, b, n in sm.get_matching_blocks():
        for k in range(n):
            peta[a + k] = b + k
    hasil = []
    for i in range(len(rows)):
        idx = [peta[j] for j, (_, si) in enumerate(naskah) if si == i and j in peta]
        hasil.append((words[min(idx)][1], words[max(idx)][2]) if idx else None)
    # isi kalimat yang tidak cocok dengan interpolasi
    for i, h in enumerate(hasil):
        if h is None:
            prev = next((hasil[j][1] for j in range(i - 1, -1, -1) if hasil[j]), 0.0)
            nxt = next((hasil[j][0] for j in range(i + 1, len(hasil)) if hasil[j]), durasi(audio))
            hasil[i] = (prev + 0.1, max(prev + 0.5, nxt - 0.1))
    return hasil


def jeda_suara(audio):
    """Cari jeda bicara dengan ambang adaptif (tahan musik/suasana latar). Hasil: [(mulai, selesai)]."""
    import numpy as np
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', audio, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout
    x = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
    hop = 320  # 20 ms
    n = len(x) // hop
    db = 20 * np.log10(np.sqrt((x[:n * hop].reshape(n, hop) ** 2).mean(axis=1)) + 1e-6)
    k = 150  # jendela 3 detik
    pad = np.pad(db, (k // 2, k - k // 2 - 1), mode='edge')
    win = np.lib.stride_tricks.sliding_window_view(pad, k)
    lo, hi = np.percentile(win, 15, axis=1), np.percentile(win, 85, axis=1)
    q = db < lo + (hi - lo) * 0.3
    runs, i = [], 0
    while i < n:
        if q[i]:
            j = i
            while j < n and q[j]:
                j += 1
            if (j - i) * 0.02 >= 0.2:
                runs.append((i * 0.02, j * 0.02))
            i = j
        else:
            i += 1
    return runs


def pakai_jeda(audio, rows):
    total = durasi(audio)
    jeda = jeda_suara(audio)
    ts = jeda[0][1] if jeda and jeda[0][0] < 0.1 else 0.0
    te = jeda[-1][0] if jeda and jeda[-1][1] > total - 0.1 else total
    cand = [(a, b) for a, b in jeda if ts < a and b < te]
    L = [max(4, len(r[0].replace('|', ''))) for r in rows]
    N, P = len(rows), len(cand)
    rate = (te - ts) / sum(L)
    # pemrograman dinamis: kalimat i mulai di awal[j] dan berakhir di akhir[k] (k >= j);
    # kalimat berikutnya mulai di awal[k+1]. Kalimat terakhir harus berakhir di akhir[P] (= te).
    awal = [ts] + [b for a, b in cand]
    akhir = [a for a, b in cand] + [te]
    INF = float('inf')
    dp = [[INF] * (P + 2) for _ in range(N + 1)]
    back = [[None] * (P + 2) for _ in range(N + 1)]
    dp[0][0] = 0.0
    for i in range(N):
        for j in range(P + 1):
            if dp[i][j] == INF:
                continue
            for k in ([P] if i == N - 1 else range(j, P)):
                d = akhir[k] - awal[j]
                if d <= 0.2:
                    continue
                exp = rate * L[i]
                # jeda panjang di tengah kalimat tidak wajar -> beri hukuman
                dalam = sum(max(0.0, (cand[m][1] - cand[m][0]) - 0.45) for m in range(j, k))
                c = dp[i][j] + (d - exp) ** 2 / exp + dalam * 6
                if c < dp[i + 1][k + 1]:
                    dp[i + 1][k + 1], back[i + 1][k + 1] = c, (j, k)
    if dp[N][P + 1] == INF:
        hasil, t = [], ts  # cadangan: bagi menurut panjang kalimat
        for w in L:
            hasil.append((t, t + rate * w))
            t += rate * w
        return hasil
    seq, cur = [], P + 1
    for i in range(N, 0, -1):
        j, k = back[i][cur]
        seq.append((awal[j], akhir[k]))
        cur = j
    return seq[::-1]


def main():
    audio, naskah, keluar = sys.argv[1:4]
    rows = baca_naskah(naskah)
    try:
        waktu = pakai_whisper(audio, rows)
        cara = 'whisper'
    except Exception as e:  # noqa
        print('whisper tidak dipakai:', str(e)[:120])
        waktu = pakai_jeda(audio, rows)
        cara = 'jeda suara'
    subs = []
    for (txt, siapa), (a, b) in zip(rows, waktu):
        row = [round(a, 2), round(b, 2), txt]
        if siapa:
            row.append(siapa)
        subs.append(row)
    json.dump(subs, open(keluar, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    print(f'{len(subs)} subtitle ditulis ke {keluar} (cara: {cara}), durasi audio {durasi(audio):.2f} s')


if __name__ == '__main__':
    main()
