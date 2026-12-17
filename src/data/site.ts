// Facts only from veon/client.json (UnitFab). Nothing here is invented.
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

export const contacts = {
  phoneMain: { tel: "+380931700042", label: "093 170 00 42", full: "+38 093 170 00 42" },
  phonePartner: { tel: "+380635640605", label: "063 564 06 05", full: "+38 063 564 06 05" },
  email: "sales@unitfab.com",
  whatsapp: "https://wa.me/380931700042",
};

export const wa = (text: string) => `${contacts.whatsapp}?text=${encodeURIComponent(text)}`;

export const NBSP = " ";
export const fmtPrice = (n: number) => n.toLocaleString("uk-UA").replace(/\s/g, NBSP).replace(/ /g, NBSP) + NBSP + "$";

export type Group = "life" | "hotel";
export interface Model {
  id: string;
  name: string;
  group: Group;
  area: string;
  from: number;
  to: number;
  kind: string; // one short descriptor
  bedrooms?: string;
  finish: string;
  price: number | null;
  prefix?: string;
  img?: string;
  pos?: string;
  lane: number; // lane on the scale without JS
  laneJs: number; // lane on the scale when one group is shown
}

const fixed = "Повне оздоблення, ціна фіксується в договорі";

export const models: Model[] = [
  { id: "shelter", name: "Shelter", group: "life", area: "54–106 м²", from: 54, to: 106, kind: "Одноповерхові барни", bedrooms: "1–3 спальні", finish: "Оздоблення включено", price: 49500, prefix: "від", img: "hero", pos: "30% 55%", lane: 0, laneJs: 0 },
  { id: "barn80", name: "Barn 80", group: "life", area: "57–75,6 м²", from: 57, to: 75.6, kind: "Барнхаус", bedrooms: "2–3 спальні", finish: "Оздоблення включено", price: 68550, img: "barn80", pos: "50% 50%", lane: 1, laneJs: 1 },
  { id: "flathouse", name: "Flathouse", group: "life", area: "72–116,6 м²", from: 72, to: 116.6, kind: "Заміський будинок", bedrooms: "2–3 спальні", finish: "Під оздоблення", price: 53350, prefix: "від", img: "flathouse", pos: "50% 50%", lane: 2, laneJs: 2 },
  { id: "u2", name: "U2", group: "life", area: "106 м²", from: 106, to: 106, kind: "Два поверхи", bedrooms: "3–4 спальні", finish: "Під оздоблення", price: 66150, img: "u2", pos: "50% 55%", lane: 1, laneJs: 1 },
  { id: "u3", name: "U3", group: "life", area: "133 м²", from: 133, to: 133, kind: "Друге світло", bedrooms: "3–4 спальні", finish: "Під оздоблення", price: null, img: "u3", pos: "50% 50%", lane: 0, laneJs: 0 },
  { id: "imagine", name: "Imagine", group: "hotel", area: "15 м²", from: 15, to: 15, kind: "Будинок на колесах", finish: fixed, price: null, img: "imagine", pos: "50% 50%", lane: 3, laneJs: 0 },
  { id: "shayan", name: "Shayan", group: "hotel", area: "27 м²", from: 27, to: 27, kind: "Готельна капсула", finish: fixed, price: null, img: "shayan", pos: "50% 50%", lane: 4, laneJs: 1 },
  { id: "escape", name: "Escape", group: "hotel", area: "30 м²", from: 30, to: 30, kind: "Модуль для готелів", finish: fixed, price: null, lane: 3, laneJs: 0 },
  { id: "barn38", name: "Barn 38", group: "hotel", area: "38 м²", from: 38, to: 38, kind: "Модуль для готелів", finish: fixed, price: null, lane: 4, laneJs: 1 },
  { id: "l1", name: "L1", group: "hotel", area: "49 м²", from: 49, to: 49, kind: "Модуль для готелів", finish: fixed, price: null, lane: 3, laneJs: 0 },
];

export const SCALE_MIN = 10;
export const SCALE_MAX = 140;

export interface ImgMeta { w: number; h: number; widths: number[]; }
export const images: Record<string, ImgMeta> = {
  hero: { w: 2880, h: 1918, widths: [480, 800, 1280, 1920, 2400] },
  barn80: { w: 2880, h: 1920, widths: [480, 800, 1280, 1920, 2400] },
  flathouse: { w: 1920, h: 1272, widths: [480, 800, 1280, 1920] },
  u2: { w: 2880, h: 1919, widths: [480, 800, 1280, 1920, 2400] },
  u3: { w: 2880, h: 2033, widths: [480, 800, 1280, 1920, 2400] },
  shayan: { w: 2880, h: 1920, widths: [480, 800, 1280, 1920, 2400] },
  imagine: { w: 2880, h: 1907, widths: [480, 800, 1280, 1920, 2400] },
  hotel: { w: 2880, h: 1916, widths: [480, 800, 1280, 1920, 2400] },
};
