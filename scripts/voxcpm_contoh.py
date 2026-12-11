"""
Contoh suara VoxCPM2 (openbmb/VoxCPM2, Apache-2.0) dengan desain suara lewat deskripsi dalam kurung.
Dijalankan di GitHub Actions (RAM 16 GB) karena model 2B tidak muat di lingkungan kerja 8 GB.
Keluaran: suara-contoh/*.wav
"""
import os, time, soundfile as sf, torch
from voxcpm import VoxCPM

torch.set_num_threads(os.cpu_count() or 4)
os.makedirs('suara-contoh', exist_ok=True)
m = VoxCPM.from_pretrained('openbmb/VoxCPM2', load_denoiser=False, optimize=False)
sr = m.tts_model.sample_rate

SUARA = {
    'A_lembut_misterius': 'Perempuan Indonesia usia tiga puluhan, suara lembut dan hangat, logat Indonesia yang natural, bercerita kisah horor dengan nada misterius dan pelan',
    'B_rendah_berbisik': 'Wanita Indonesia dewasa, suara rendah dan sedikit serak, sering berbisik, pencerita horor yang membuat merinding',
    'C_muda_takut': 'Perempuan muda Indonesia, suara jernih dan bernapas, bercerita seolah ia sendiri ketakutan dan berada di tempat kejadian',
}
# kalimat uji: narasi, berbisik, takut, dan pertanyaan
KALIMAT = [
    ('misterius', 'Di sebuah desa, hiduplah seorang nenek yang wajahnya tidak pernah berubah sejak puluhan tahun lalu.'),
    ('berbisik', 'Namanya... Mbah Sarmi.'),
    ('berbisik, takut', 'Rumah itu gelap. Pintu depannya... terbuka sedikit.'),
    ('takut, suara gemetar', 'Mbah Sarmi sedang mengeluarkan benda kecil berwarna hitam dari bagian pipinya.'),
    ('bertanya dengan heran dan penasaran', 'Bu, kenapa wajah Mbah Sarmi nggak pernah tua?'),
    ('berbisik dingin', 'Tetapi setiap kali tersenyum... tidak pernah terlihat bayangan di belakangnya.'),
]
for kode, desk in SUARA.items():
    potong = []
    for emosi, teks in KALIMAT:
        t0 = time.time()
        w = m.generate(text=f'({desk}, {emosi}){teks}', cfg_value=2.0, inference_timesteps=10)
        potong += [w, torch.zeros(int(0.6 * sr)).numpy()]
        print(kode, emosi, round(len(w) / sr, 1), 'detik audio,', round(time.time() - t0), 'detik proses', flush=True)
    import numpy as np
    sf.write(f'suara-contoh/voxcpm2-{kode}.wav', np.concatenate(potong), sr)
