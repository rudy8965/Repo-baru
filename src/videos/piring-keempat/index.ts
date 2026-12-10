import type { Cerita, Sub } from '../../engine/Cerita';
import { SHOTS } from './shots';
import subs from './subs.json';
import { ThumbPiringKeempat } from './Thumb';

export const piringKeempat: Cerita = {
  id: 'PiringKeempat',
  judul: "PIRING KEEMPAT",
  durasi: 120.68,
  audio: 'piring-keempat/narasi.m4a',
  sfx: 'piring-keempat/sfx.m4a',
  shots: SHOTS,
  subs: subs as Sub[],
  Thumb: ThumbPiringKeempat,
  thumbTegak: true,
};
