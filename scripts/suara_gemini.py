"""
Voice over banyak tokoh dengan Gemini TTS, hemat kuota: naskah dipecah menjadi blok berisi paling banyak
2 tokoh berurutan, dan tiap blok dibuat dalam SATU permintaan multi-speaker (narasi mengalir alami).
Waktu subtitle lalu dicari dengan scripts/waktu.py (whisper bila tersedia).

Pakai:
    python scripts/suara_gemini.py src/videos/<slug>/naskah.txt public/<slug>/narasi.m4a src/videos/<slug>/narasi.txt
    python scripts/waktu.py public/<slug>/narasi.m4a src/videos/<slug>/narasi.txt src/videos/<slug>/subs.json

Format naskah sama dengan scripts/suara.py; baris !suara memakai tier "gemini":
    !suara narator = gemini, Sulafat;perempuan pencerita horor yang misterius, 1.0, 0, 0
Kunci API: GEMINI_API_KEY atau ~/.rahasia/gemini (tidak pernah disimpan di repo).
Model dicoba berurutan (kuota gratis dihitung per model); ganti lewat GEM_MODELS="a,b,c".
"""
import base64, json, os, re, subprocess, sys, time, urllib.request, urllib.error
import numpy as np

SR = 24000
naskah, out_audio, out_narasi = sys.argv[1:4]
MODELS = os.environ.get('GEM_MODELS', 'gemini-3.8-flash-tts,gemini-3.1-flash-tts-preview,gemini-2.5-pro-preview-tts,gemini-2.5-flash-preview-tts').split(',')
MAKS = int(os.environ.get('MAKS_BARIS', '8'))
MAKS_TOKOH = int(os.environ.get('MAKS_TOKOH', '2'))  # 1 untuk model tanpa multi-speaker (mis. flash-lite)  # blok terlalu panjang membuat model melompati kalimat
EMOSI = {'misterius': 'misterius', 'tegang': 'tegang, napas tertahan', 'merinding': 'suara merinding', 'cepat': 'agak cepat', 'berbisik': 'berbisik', 'pelan': 'pelan', 'marah': 'membentak marah', 'teriak': 'berteriak', 'menangis': 'menangis terisak',
         'takut': 'ketakutan', 'berat': 'suara berat', 'serak': 'serak', 'dingin': 'dingin dan datar'}

kunci = os.environ.get('GEMINI_API_KEY')
if not kunci:
    for p in ('~/.rahasia/gemini', '/home/claude/.rahasia/gemini'):
        if os.path.exists(os.path.expanduser(p)):
            kunci = open(os.path.expanduser(p)).read().strip()
            break

suara, baris = {}, []
for raw in open(naskah, encoding='utf-8'):
    l = raw.strip()
    if not l or l.startswith('#'):
        continue
    if l.startswith('!suara'):
        nama, v = l[6:].split('=', 1)
        bag = [x.strip() for x in v.split(',')]
        tier, spk = bag[0], ', '.join(bag[1:-3])  # gaya boleh berisi koma
        vn, gaya = (spk.split(';', 1) + [''])[:2]
        suara[nama.strip()] = (vn, gaya)
    elif l.startswith('@jeda'):
        baris.append(('jeda', float(l.split()[1]), ''))
    else:
        m = re.match(r'@(\w+)\s*(?:\[([^\]]+)\])?\s*:\s*(.+)', l)
        baris.append((m.group(1), m.group(3), (m.group(2) or '').lower()))

# --- blok: maksimal 2 tokoh berurutan --------------------------------------------------------
blok, cur, tok = [], [], set()
for b in baris:
    if b[0] == 'jeda':  # jeda tidak memutus blok (hemat permintaan); cukup jeda alami pembaca
        continue
    if (b[0] not in tok and len(tok) == MAKS_TOKOH) or len(cur) >= MAKS:
        blok.append(cur); cur, tok = [], set()
    cur.append(b); tok.add(b[0])
if cur:
    blok.append(cur)

LABEL = lambda t: t.capitalize()

def minta(isi, cfg):
    body = {'contents': [{'parts': [{'text': isi}]}], 'generationConfig': {'responseModalities': ['AUDIO'], 'speechConfig': cfg}}
    for model in list(MODELS):
        for coba in range(3):
            try:
                req = urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent',
                                             data=json.dumps(body).encode(), headers={'Content-Type': 'application/json', 'x-goog-api-key': kunci})
                d = json.load(urllib.request.urlopen(req, timeout=300))
                data = d['candidates'][0]['content']['parts'][0]['inlineData']['data']
                print(f'    [{model}]', flush=True)
                return np.frombuffer(base64.b64decode(data), dtype=np.int16).astype(np.float64) / 32768
            except urllib.error.HTTPError as e:
                pesan = e.read().decode()[:300]
                if e.code == 429 and 'per day' in pesan.lower() or 'PerDay' in pesan:
                    print(f'    kuota harian {model} habis, coba model lain', flush=True)
                    MODELS.remove(model)
                    break
                print(f'    ulang {e.code}', flush=True)
                time.sleep(15 * (coba + 1))
            except (KeyError, urllib.error.URLError) as e:
                print('    ulang', e, flush=True)
                time.sleep(10)
    raise SystemExit('Semua model gagal / kuota habis.')

potong, n = [np.zeros(int(0.4 * SR))], 0
for bl in blok:
    if bl[0][0] == 'jeda':
        potong.append(np.zeros(int(bl[0][1] * SR)))
        continue
    tokoh = list(dict.fromkeys(b[0] for b in bl))
    gaya = '\n'.join(f'- {LABEL(t)}: {suara[t][1]}' for t in tokoh)
    isi_baris = []
    for t, teks, emo in bl:
        e = ', '.join(v for k, v in EMOSI.items() if k in emo)
        isi_baris.append(f"{LABEL(t)}{f' ({e})' if e else ''}: {teks.replace('|', ' ').strip(chr(34))}")
    isi = ('Ini drama audio horor Jawa berbahasa Indonesia. Hidupkan setiap kalimat seolah para tokoh benar-benar berada di tempat itu '
           'dan mengalami kejadiannya sekarang — jangan terdengar seperti membaca. Pakai napas, jeda, bisikan, dan getaran suara bila suasananya menegangkan. '
           'Ikuti petunjuk dalam kurung, jangan ucapkan nama tokoh atau petunjuknya.\n' + gaya + '\n\n' + '\n'.join(isi_baris))
    if len(tokoh) == 1:
        cfg = {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': suara[tokoh[0]][0]}}}
    else:
        cfg = {'multiSpeakerVoiceConfig': {'speakerVoiceConfigs': [{'speaker': LABEL(t), 'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': suara[t][0]}}} for t in tokoh]}}
    print(f'  blok {n + 1}: {", ".join(tokoh)} ({len(bl)} kalimat)', flush=True)
    potong.append(minta(isi, cfg))
    potong.append(np.zeros(int(0.5 * SR)))
    n += 1
potong.append(np.zeros(int(1.0 * SR)))
y = np.concatenate(potong)
pcm = (np.clip(y / max(1e-9, np.max(np.abs(y))) * 0.89, -1, 1) * 32767).astype(np.int16)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11',
                '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', out_audio], input=pcm.tobytes(), check=True)
# narasi.txt untuk scripts/waktu.py
with open(out_narasi, 'w', encoding='utf-8') as f:
    for t, teks, _ in baris:
        if t == 'jeda':
            continue
        teks = teks.strip('"“” ')
        f.write((teks if t == 'narator' else f"{'MBAH SARMI' if t == 'mbah' else t.upper()}: {teks}") + '\n')
print(f'{n} permintaan, durasi {len(y) / SR:.1f} s')
