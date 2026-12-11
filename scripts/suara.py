"""
Voice over dari naskah dengan arboTTS (https://github.com/ARBO-TEAM/arboTTS), banyak tokoh, langsung jadi
narasi.m4a + subs.json yang waktunya tepat (tidak perlu penyelarasan).

Pakai (dengan python yang sudah terpasang arboTTS):
    python scripts/suara.py src/videos/<slug>/naskah.txt public/<slug>/narasi.m4a src/videos/<slug>/subs.json

Format naskah.txt:
    !suara narator = nina, -, 0.9, 0, 0          (tier, speaker, speed, geser_nada_semiton, gema 0..1)
    !suara mbah    = omni, female;elderly;low pitch, 1.0, 0, 0.1
    !suara narator = gemini, Sulafat;perempuan pencerita horor Jawa yang misterius, 1.0, 0, 0.1
                     (Gemini TTS: speaker = nama suara;gaya bicara. Kunci API dibaca dari GEMINI_API_KEY
                      atau ~/.rahasia/gemini — tidak pernah disimpan di repo. Emosi dijadikan petunjuk gaya.)
                     (mesin OmniVoice k2-fsa: speaker = deskripsi suara dipisah ';' — gender, umur
                      child/teenager/young adult/middle-aged/elderly, pitch very low..very high, whisper.
                      Suara tiap tokoh didesain sekali lalu dikloning untuk semua kalimatnya supaya konsisten.)
    !suara raka    = standard, dimas, 0.95, 2, 0
    @narator: Kalimat narasi. Satu baris = satu subtitle.
    @raka [berbisik]: "Kalimat dialog."
    @jeda 1.2                                    (diam tambahan, detik)
Emosi yang dikenal: berbisik, pelan, marah, teriak, menangis, takut, berat, serak, dingin.
"""
import json, re, subprocess, sys, tempfile, os
import numpy as np
import soundfile as sf

try:
    from arbotts import ArboTTS
except Exception:  # arboTTS opsional bila hanya memakai OmniVoice
    ArboTTS = None
from scipy.signal import resample_poly

naskah, out_audio, out_subs = sys.argv[1], sys.argv[2], sys.argv[3]
SR = 22050

suara, baris = {}, []
for raw in open(naskah, encoding='utf-8'):
    l = raw.strip()
    if not l or l.startswith('#'):
        continue
    if l.startswith('!suara'):
        nama, v = l[6:].split('=', 1)
        tier, spk, spd, nada, gema = [x.strip() for x in v.split(',')]
        suara[nama.strip()] = dict(tier=tier, spk=None if spk == '-' else spk, speed=float(spd), nada=float(nada), gema=float(gema))
    elif l.startswith('@jeda'):
        baris.append(('jeda', float(l.split()[1]), None, None))
    else:
        m = re.match(r'@(\w+)\s*(?:\[([^\]]+)\])?\s*:\s*(.+)', l)
        if not m:
            raise SystemExit(f'baris tidak dikenal: {l}')
        baris.append((m.group(1), m.group(3), (m.group(2) or '').lower(), None))

SR = 24000 if any(v['tier'] in ('gemini', 'omni') for v in suara.values()) else 22050

mesin = {}
def tts(tier):
    if tier not in mesin:
        mesin[tier] = ArboTTS(tier=tier)
    return mesin[tier]

_omni = {'model': None, 'klon': {}}
LANGKAH = int(os.environ.get('OMNI_LANGKAH', '16'))  # langkah difusi: 16 cepat, 32 lebih halus
REF_TEKS = 'Malam itu sunyi sekali.'
def omni(tokoh, v, teks, speed):
    import torch
    from omnivoice import OmniVoice
    if _omni['model'] is None:
        torch.set_num_threads(os.cpu_count() or 2)
        _omni['model'] = OmniVoice.from_pretrained('k2-fsa/OmniVoice', device_map='cpu', dtype=torch.float32)
    m = _omni['model']
    def ke_np(a):
        x = a[0]
        return (x.squeeze().cpu().numpy() if hasattr(x, 'cpu') else np.asarray(x).squeeze()).astype(np.float64)
    if tokoh not in _omni['klon']:
        torch.manual_seed(11)
        # suara didesain sekali dari kalimat rujukan pendek, lalu dikloning (rujukan pendek = generasi lebih cepat)
        ruj = REF_TEKS
        ref = ke_np(m.generate(text=ruj, language='id', instruct=v['spk'].replace(';', ', '), num_step=LANGKAH, speed=speed))
        _omni['klon'][tokoh] = m.create_voice_clone_prompt((torch.tensor(ref, dtype=torch.float32), 24000), ref_text=ruj)
    torch.manual_seed(11)
    x = ke_np(m.generate(text=teks, language='id', voice_clone_prompt=_omni['klon'][tokoh], num_step=LANGKAH, speed=speed))
    return x if SR == 24000 else resample_poly(x, 147, 160)

def ffx(x, filt):
    """Olah audio lewat filter ffmpeg (geser nada, gema, tremolo, dll.)."""
    with tempfile.TemporaryDirectory() as d:
        a, b = os.path.join(d, 'a.wav'), os.path.join(d, 'b.wav')
        sf.write(a, x, SR)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', a, '-af', filt, '-ar', str(SR), '-ac', '1', b], check=True)
        y, _ = sf.read(b)
    return y

EMOSI_GEMINI = {'berbisik': 'berbisik pelan', 'pelan': 'pelan', 'marah': 'membentak marah tiba-tiba', 'teriak': 'berteriak keras',
                'menangis': 'sambil menangis terisak', 'takut': 'ketakutan, suara gemetar', 'berat': 'dengan suara berat dan dalam',
                'serak': 'serak', 'dingin': 'dingin, datar, dan mencekam'}

def gemini(v, teks, emosi):
    import base64, urllib.request, urllib.error, time
    kunci = os.environ.get('GEMINI_API_KEY')
    if not kunci:
        for p in ('~/.rahasia/gemini', '/home/claude/.rahasia/gemini'):
            if os.path.exists(os.path.expanduser(p)):
                kunci = open(os.path.expanduser(p)).read().strip()
                break
    nama, gaya = (v['spk'].split(';', 1) + [''])[:2]
    gaya_e = ', '.join(EMOSI_GEMINI[e] for e in EMOSI_GEMINI if e in emosi)
    petunjuk = ', '.join(x for x in (gaya, gaya_e) if x)
    isi = f'Ucapkan {petunjuk}: {teks}' if petunjuk else teks
    body = {'contents': [{'parts': [{'text': isi}]}], 'generationConfig': {'responseModalities': ['AUDIO'],
            'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': nama}}}}}
    model = os.environ.get('GEM_MODEL', 'gemini-3.8-flash-tts')
    for coba in range(6):
        try:
            req = urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent',
                                         data=json.dumps(body).encode(), headers={'Content-Type': 'application/json', 'x-goog-api-key': kunci})
            d = json.load(urllib.request.urlopen(req, timeout=180))
            data = d['candidates'][0]['content']['parts'][0]['inlineData']['data']
            pcm = np.frombuffer(base64.b64decode(data), dtype=np.int16).astype(np.float64) / 32768
            return pcm if SR == 24000 else resample_poly(pcm, 147, 160)
        except (urllib.error.HTTPError, KeyError, urllib.error.URLError) as e:
            print('  ulang:', getattr(e, 'code', e), flush=True)
            time.sleep(10 * (coba + 1))
    raise SystemExit('Gemini gagal')

def efek(x, v, emosi):
    f = []
    if v['tier'] == 'gemini':  # emosi sudah lewat petunjuk gaya; cukup gema
        emosi = ' '.join(e for e in emosi.split() if e == 'dingin')
    nada = v['nada'] + (-3 if 'berat' in emosi else 0) + (-1.5 if 'serak' in emosi else 0)
    if nada:
        r = 2 ** (nada / 12)
        f.append(f'asetrate={int(SR * r)},aresample={SR},atempo={1 / r:.4f}')
    if 'berbisik' in emosi:
        f.append('highpass=f=350,volume=0.55')
    if 'menangis' in emosi or 'takut' in emosi:
        f.append('vibrato=f=6:d=0.18')
    if 'serak' in emosi:
        f.append('acrusher=bits=10:mix=0.25')
    if 'marah' in emosi or 'teriak' in emosi:
        f.append('volume=1.5,alimiter=limit=0.95')
    g = v['gema'] + (0.25 if 'dingin' in emosi or 'berat' in emosi else 0)
    if g > 0:
        f.append(f'aecho=0.8:0.7:{int(60 + 140 * g)}|{int(120 + 260 * g)}:{0.25 * g:.2f}|{0.15 * g:.2f}')
    return ffx(x, ','.join(f)) if f else x

def kecepatan(v, emosi):
    s = v['speed']
    if 'pelan' in emosi or 'berbisik' in emosi or 'dingin' in emosi:
        s *= 0.9
    if 'marah' in emosi or 'teriak' in emosi:
        s *= 1.08
    return s

potong, subs, t = [], [], 0.4
potong.append(np.zeros(int(0.4 * SR)))
sebelum = None
for tokoh, teks, emosi, _ in baris:
    if tokoh == 'jeda':
        potong.append(np.zeros(int(teks * SR)))
        t += teks
        continue
    v = suara[tokoh]
    ucap = teks.replace('|', ' ').strip('"“” ')
    if v['tier'] == 'gemini':
        a = gemini(v, ucap, emosi)
    elif v['tier'] == 'omni':
        a = omni(tokoh, v, ucap, kecepatan(v, emosi))
    else:
        a, _ = tts(v['tier']).synthesize(ucap, lang='id', speaker=v['spk'] or 'arbo', speed=kecepatan(v, emosi))
    print(f'  {round(t, 1)}s {tokoh}: {ucap[:50]}', flush=True)
    a = efek(np.asarray(a, dtype=np.float64), v, emosi)
    # jeda: lebih panjang saat ganti tokoh
    j = 0.3 if tokoh == sebelum else 0.5
    if sebelum is not None:
        potong.append(np.zeros(int(j * SR)))
        t += j
    dur = len(a) / SR
    label = '' if tokoh == 'narator' else tokoh.upper().replace('MBAH', 'MBAH SARMI') if tokoh == 'mbah' else tokoh.upper()
    subs.append([round(t, 2), round(t + dur, 2), teks.strip('"“” '), label] if label else [round(t, 2), round(t + dur, 2), teks.strip('"“” ')])
    potong.append(a)
    t += dur
    sebelum = tokoh
potong.append(np.zeros(int(1.2 * SR)))
y = np.concatenate(potong)
y = y / max(1e-9, np.max(np.abs(y))) * 0.89
with tempfile.TemporaryDirectory() as d:
    w = os.path.join(d, 'n.wav')
    sf.write(w, y, SR)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', w, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', out_audio], check=True)
json.dump(subs, open(out_subs, 'w'), ensure_ascii=False)
print(f'durasi {len(y) / SR:.2f} s, {len(subs)} subtitle')
