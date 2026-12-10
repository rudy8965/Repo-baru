import type { Cerita, Sub } from '../../engine/Cerita';
import { SHOTS } from './shots';
import subs from './subs.json';
import { ThumbPenumpangHujan } from './Thumb';

export const penumpangHujan: Cerita = {
  id: 'PenumpangHujan',
  judul: "PENUMPANG HUJAN",
  durasi: 166.75,
  audio: 'penumpang-hujan/narasi.m4a',
  shots: SHOTS,
  subs: subs as Sub[],
  Thumb: ThumbPenumpangHujan,
};
