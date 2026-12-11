import type { Cerita, Sub } from '../../engine/Cerita';
import { SHOTS, DURASI } from './shots';
import subs from './subs.json';
import { ThumbSusukMbah } from './Thumb';

export const susukMbah: Cerita = {
  id: 'SusukMbah',
  judul: 'SUSUK MBAH',
  durasi: DURASI,
  audio: 'susuk-mbah/narasi.m4a',
  sfx: 'susuk-mbah/sfx.m4a',
  shots: SHOTS,
  subs: subs as Sub[],
  Thumb: ThumbSusukMbah,
  thumbTegak: true,
};
