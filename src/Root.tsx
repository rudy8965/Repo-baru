import React from 'react';
import { Composition } from 'remotion';
import { CeritaVideo } from './engine/Cerita';
import { FPS, W, H } from './engine/kit';
import { TW, TH } from './engine/thumb';
import { CERITA } from './videos';
import { GaleriTokoh } from './engine/Galeri';
import { GaleriGerak, UjiBayangan, UjiJalan } from './engine/GaleriGerak';
import { KarakterKakek } from './engine/KarakterKakek';
import { ReplikaTDJ00, ReplikaTDJ01, ReplikaTDJ02, ReplikaTDJ03, ReplikaTDJ04, ReplikaTDJ08, ReplikaTDJ09, ReplikaTDJ10, ReplikaTDJ12, ReplikaTDJ13, ReplikaKS13, ReplikaKS14, ReplikaKS16, ReplikaKS28, ReplikaKS32, ReplikaKS39, ReplikaKS42, ReplikaKS48, ReplikaKS00, ReplikaKS20, ReplikaKS21, ReplikaKS31, ReplikaKS35, ReplikaKS36, ReplikaKS40, ReplikaKS01, ReplikaKS03, ReplikaKS07, ReplikaKS09, ReplikaKS12, ReplikaKS18, ReplikaKS23, ReplikaKS24, ReplikaPL04, ReplikaPL05, ReplikaPL12, ReplikaPL30, ReplikaPL36, ReplikaPL39, ReplikaPL44, ReplikaPL46, ReplikaPL10, ReplikaPL11, ReplikaPL22, ReplikaPL24, ReplikaPL26, ReplikaPL32, ReplikaPL08, ReplikaPL13, ReplikaPL14, ReplikaPL15, ReplikaCeleng, ReplikaKotak, ReplikaLilin, ReplikaPintu, ReplikaTangan } from './engine/Replika';
import { GaleriBenda, UjiMalamDalam, UjiMalamLuar } from './engine/GaleriKelir';
import { UjiAngin, UjiBambu, UjiDesa, UjiHutan, UjiMakam, UjiPisang, UjiSawah } from './engine/GaleriLatar';

// komponen per cerita (props berisi fungsi tidak boleh lewat defaultProps)
const VID = Object.fromEntries(CERITA.map((c) => [c.id, () => <CeritaVideo cerita={c} />]));

// Tiap cerita jadi dua komposisi: <id> (video 1080x1920 @60) dan Thumb<id> (1280x720, atau 1080x1920 kalau thumbTegak).
export const Root: React.FC = () => (
  <>
    {CERITA.map((c) => (
      <React.Fragment key={c.id}>
        <Composition id={c.id} component={VID[c.id]} durationInFrames={Math.round(c.durasi * FPS)} fps={FPS} width={W} height={H} />
        {c.Thumb && <Composition id={`Thumb${c.id}`} component={c.Thumb} durationInFrames={1} fps={FPS} width={c.thumbTegak ? 1080 : TW} height={c.thumbTegak ? 1920 : TH} />}
      </React.Fragment>
    ))}
    <Composition id="GaleriTokoh" component={GaleriTokoh} durationInFrames={120} fps={FPS} width={W} height={H} />
    <Composition id="GaleriGerak" component={GaleriGerak} durationInFrames={120} fps={FPS} width={W} height={H} />
    <Composition id="UjiJalan" component={UjiJalan} durationInFrames={240} fps={FPS} width={W} height={H} />
    <Composition id="UjiBayangan" component={UjiBayangan} durationInFrames={360} fps={FPS} width={W} height={H} />
    {([['KarakterKakek', KarakterKakek], ['LatarDesa', UjiDesa], ['LatarHutan', UjiHutan], ['LatarMakam', UjiMakam], ['LatarSawah', UjiSawah], ['UjiPisang', UjiPisang], ['UjiAngin', UjiAngin], ['UjiBambu', UjiBambu], ['UjiMalamDalam', UjiMalamDalam], ['UjiMalamLuar', UjiMalamLuar], ['GaleriBenda', GaleriBenda], ['ReplikaPintu', ReplikaPintu], ['ReplikaLilin', ReplikaLilin], ['ReplikaKotak', ReplikaKotak], ['ReplikaTangan', ReplikaTangan], ['ReplikaCeleng', ReplikaCeleng], ['ReplikaPL13', ReplikaPL13], ['ReplikaPL15', ReplikaPL15], ['ReplikaPL08', ReplikaPL08], ['ReplikaPL14', ReplikaPL14], ['ReplikaPL10', ReplikaPL10], ['ReplikaPL11', ReplikaPL11], ['ReplikaPL22', ReplikaPL22], ['ReplikaPL24', ReplikaPL24], ['ReplikaPL26', ReplikaPL26], ['ReplikaPL32', ReplikaPL32], ...(['04', '05', '12', '30', '36', '39', '44', '46'] as const).map((k) => [`ReplikaPL${k}`, { '04': ReplikaPL04, '05': ReplikaPL05, '12': ReplikaPL12, '30': ReplikaPL30, '36': ReplikaPL36, '39': ReplikaPL39, '44': ReplikaPL44, '46': ReplikaPL46 }[k]] as const), ...(['01', '03', '07', '09', '12', '18', '23', '24'] as const).map((k) => [`ReplikaKS${k}`, { '01': ReplikaKS01, '03': ReplikaKS03, '07': ReplikaKS07, '09': ReplikaKS09, '12': ReplikaKS12, '18': ReplikaKS18, '23': ReplikaKS23, '24': ReplikaKS24 }[k]] as const), ...(['00', '20', '21', '31', '35', '36', '40'] as const).map((k) => [`ReplikaKS${k}`, { '00': ReplikaKS00, '20': ReplikaKS20, '21': ReplikaKS21, '31': ReplikaKS31, '35': ReplikaKS35, '36': ReplikaKS36, '40': ReplikaKS40 }[k]] as const), ...(['00', '01', '02', '03', '04', '08', '09', '10', '12', '13'] as const).map((k) => [`ReplikaTDJ${k}`, { '00': ReplikaTDJ00, '01': ReplikaTDJ01, '02': ReplikaTDJ02, '03': ReplikaTDJ03, '04': ReplikaTDJ04, '08': ReplikaTDJ08, '09': ReplikaTDJ09, '10': ReplikaTDJ10, '12': ReplikaTDJ12, '13': ReplikaTDJ13 }[k]] as const), ...(['13', '14', '16', '28', '32', '39', '42', '48'] as const).map((k) => [`ReplikaKS${k}`, { '13': ReplikaKS13, '14': ReplikaKS14, '16': ReplikaKS16, '28': ReplikaKS28, '32': ReplikaKS32, '39': ReplikaKS39, '42': ReplikaKS42, '48': ReplikaKS48 }[k]] as const)] as const).map(([id, C]) => (
      <Composition key={id} id={id} component={C} durationInFrames={id === 'UjiAngin' ? 720 : ['UjiBambu', 'UjiMalamLuar', 'UjiMalamDalam'].includes(id) ? 600 : 360} fps={FPS} width={W} height={H} />
    ))}
  </>
);
