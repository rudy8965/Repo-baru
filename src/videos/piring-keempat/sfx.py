"""
Efek suara Piring Keempat. Jalankan:  python3 src/videos/piring-keempat/sfx.py
Hasil: public/piring-keempat/sfx.m4a (diputar bersama narasi). Waktu dihitung dari awal adegan (BATAS),
sama seperti shots.tsx, supaya bunyi jatuh tepat di gerakan gambarnya.
"""
import json, os, sys
AKAR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
sys.path.insert(0, os.path.join(AKAR, 'scripts'))
from sfx_lib import *  # noqa

subs = json.load(open(os.path.join(os.path.dirname(__file__), 'subs.json')))
DUR = 120.68
B = [0] + [round((subs[i][1] + subs[i + 1][0]) / 2, 2) for i in range(len(subs) - 1)] + [DUR]
m = Campur(DUR)

# --- suasana -------------------------------------------------------------------------------
m.suasana(burung(12, 9, 5), 0, B[2] + 0.4, vol=-28, fade=1.0)              # pagi: burung
m.suasana(jangkrik(9, 5, 3), B[2], B[10] + 0.25, vol=-32, fade=0.8)         # malam: jangkrik (berhenti saat kursi kosong)
m.suasana(detak_jam(20), B[2], B[16], vol=-34, fade=0.5)                     # jam dinding berdetak
m.suasana(dengung(B[16] - B[8], 55, 1.0), B[8], B[16], vol=-30, fade=2.0)    # mencekam: kakek terlihat .. ketukan
m.suasana(jangkrik(9, 3, 8), B[16], B[22], vol=-36, fade=1.0)
m.suasana(detak_jam(12, 1.0), B[16], B[22], vol=-38, fade=0.5)
m.suasana(dengung(B[22] - B[18], 49, 0.8, 4), B[18], B[22], vol=-31, fade=2.0)  # foto lama
m.suasana(jangkrik(9, 4, 11), B[26], B[29], vol=-34, fade=1.0)
m.suasana(dengung(B[29] - B[27], 46, 1.2, 6), B[27], B[29], vol=-29, fade=2.0)  # tengah malam
m.suasana(burung(14, 10, 9), B[29], B[32], vol=-30, fade=1.0)
m.suasana(dengung(DUR - B[30], 52, 0.9, 8), B[30], DUR, vol=-31, fade=1.5)

# --- 1–3: pagi & ibu menyimpan piring -------------------------------------------------------
m.taruh(denting_piring(0.8), B[1] + 0.6, vol=-26, pan=0.3, gema=0.25)
m.taruh(denting_piring(0.9), B[2] + 0.45, vol=-20, pan=0.2, gema=0.2)        # ibu mengangkat piring keempat
for k, dt in enumerate([1.6, 2.0, 2.4]):
    m.taruh(langkah(0.6), B[2] + dt, vol=-28, pan=0.1 - k * 0.1)
m.taruh(denting_piring(0.7), B[2] + 3.1, vol=-24, pan=-0.2, gema=0.3)        # piring disimpan

# --- 4: makan malam, Sari meletakkan sendok -----------------------------------------------
for k, dt in enumerate([0.3, 0.9, 1.4, 1.9, 2.4, 3.3]):
    m.taruh(denting_sendok_piring(0.5 + 0.2 * (k % 2)), B[3] + dt, vol=-30, pan=[-0.4, 0.1, -0.2, 0.3, -0.4, 0.1][k], gema=0.2)
m.taruh(denting_sendok_piring(1.0), B[3] + 2.9, vol=-17, pan=0.25, gema=0.2)  # sendok Sari diletakkan

# --- 9–14: kakek, kursi kosong, ketukan, sendok jatuh ---------------------------------------
m.taruh(hentak(3.0), B[8] + 0.35, vol=-24, gema=0.3, panjang_gema=1.2)        # sosok kakek terlihat (lembut)
m.taruh(derit(1.3, (22, 40), (480, 1100)), B[10] + 0.15, vol=-24, pan=0.1, gema=0.3)   # tali lampu berayun berderit
m.taruh(kedip_lampu(0.35), B[11] + 2.6, vol=-26, pan=0.0)
for dt in (0.38, 0.84, 1.3):                                                  # TOK... TOK... TOK...
    m.taruh(ketuk_kayu(1.0), B[12] + dt, vol=-5, pan=0.35, gema=0.35, panjang_gema=0.9)
    m.taruh(gelas_getar(0.3), B[12] + dt + 0.01, vol=-24, pan=0.4)
m.taruh(denting_sendok_piring(0.6), B[13] + 0.38, vol=-24, pan=-0.3)          # sendok lepas menyentuh piring
m.taruh(sendok_lantai(4, 0.224), B[13] + 0.95, vol=-7, pan=-0.3, gema=0.3)   # jatuh & memantul di lantai
m.taruh(hentak(2.5), B[14] + 0.1, vol=-27, gema=0.2)

# --- 16: kilas balik ketukan ayah (bergema jauh) --------------------------------------------
for dt in (0.8, 1.3, 1.8):
    m.taruh(ketuk_kayu(0.8, 0.9), B[15] + dt, vol=-18, pan=0.3, gema=0.6, panjang_gema=1.6)

# --- 17–22: lemari & foto ------------------------------------------------------------------
for k in range(5):
    m.taruh(langkah(0.7), B[16] + 0.2 + k * 0.38, vol=-24, pan=-0.4 + k * 0.12, gema=0.2)
m.taruh(derit(0.9, (30, 65), (600, 1500)), B[16] + 2.4, vol=-16, pan=0.3, gema=0.3)   # pintu lemari tua
m.taruh(bingkai_kayu(), B[17] + 0.7, vol=-22, pan=0.3, gema=0.2)
m.taruh(kertas(0.5), B[17] + 0.9, vol=-30, pan=0.2)
m.taruh(hentak(3.2), B[20] + 0.15, vol=-16, gema=0.35, panjang_gema=1.5)        # wajah seperti Sari
m.taruh(kertas(0.3), B[21] + 0.4, vol=-34)

# --- 23–27: telepon ------------------------------------------------------------------------
m.taruh(putar_telepon((7, 3)), B[22] + 0.05, vol=-20, pan=0.35, gema=0.15)
m.taruh(gagang_telepon(), B[22] + 1.2, vol=-20, pan=0.3, gema=0.2)
m.taruh(nada_sambung(1.0), B[22] + 1.5, vol=-30, pan=0.1)
m.taruh(nada_sambung(1.0), B[22] + 2.9, vol=-30, pan=0.1)
m.taruh(gagang_telepon(), B[23] + 0.3, vol=-28, pan=-0.3)                    # nenek mengangkat
# kenangan: kotak musik pelan (A minor) di kilas balik adik perempuan
A4, C5, E5, D5, B4, G4 = 440.0, 523.3, 659.3, 587.3, 493.9, 392.0
m.taruh(kotak_musik([E5, 0, C5, D5, B4, 0, C5, A4, 0, B4, G4, A4], 0.42), B[24] - 0.1, vol=-27, gema=0.35, panjang_gema=1.4)
m.taruh(gagang_telepon(), B[26] + 0.9, vol=-24, pan=0.3, gema=0.2)           # gagang diturunkan

# --- 29: kursi bergeser sendiri ------------------------------------------------------------
m.taruh(kursi_geser(1.2), B[28] + 2.4, vol=-12, pan=0.45, gema=0.45, panjang_gema=1.4)
m.taruh(kursi_geser(0.6), B[28] + 4.2, vol=-16, pan=0.45, gema=0.45, panjang_gema=1.4)

# --- 30–33: pagi, foto di kursi, tulisan -----------------------------------------------------
m.taruh(hentak(3.0), B[30] + 0.3, vol=-26, gema=0.3)
m.taruh(kertas(0.6), B[31] + 0.4, vol=-22, gema=0.15)
m.taruh(lonceng_seram(), B[32] + 0.3, vol=-20, gema=0.5, panjang_gema=2.0)

out = os.path.join(AKAR, 'public', 'piring-keempat', 'sfx.m4a')
m.simpan(out)
print('tersimpan', out)
