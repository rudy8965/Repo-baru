// Daftar semua video. `npm run baru` menambah baris di sini secara otomatis.
import type { Cerita } from '../engine/Cerita';
import { tawa3 } from './tawa3';
import { penumpangHujan } from './penumpang-hujan';
import { piringKeempat } from './piring-keempat';
import { susukMbah } from './susuk-mbah';
// <impor-baru>

export const CERITA: Cerita[] = [
  tawa3,
  penumpangHujan,
  piringKeempat,
  susukMbah,
  // <daftar-baru>
];
