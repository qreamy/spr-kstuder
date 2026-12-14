/**
 * Språkstudiers priser 2027 (prisblad "Spanska i Málaga – priser 2027", 7 dec 2026)
 * och CSN:s belopp för 2027 enligt csn.se. Med reservation för ändringar.
 */

/** Kurs med 20 lektioner i veckan. Anmälningsavgiften ingår. */
export const kurspris = [
  { veckor: 2, kr: 5590 },
  { veckor: 4, kr: 9990 },
  { veckor: 8, kr: 17990 },
  { veckor: 12, kr: 25900 },
  { veckor: 24, kr: 44900 },
];

/** CSN 2027, heltid utomlands, per vecka. */
export const csn2027 = {
  bidrag: 1037,
  lan: 2384,
  merkostnadslan: 745,
  kursavgiftMax: 1907,
  forsakringMax: 238,
  resaPerHalvar: 5960,
};

/**
 * Malacas boendepriser 2027 i euro ("Dates & Fees 2027", s. 9–10). Ankomst söndag, avresa lördag:
 * 2 veckor = 13 nätter, 4 veckor = 27 nätter osv. Högsäsongstillägg (8 €/natt, 30 maj–11 sep) räknas inte in.
 */
export const boendeEur = {
  /** Club Hispánico, standard enkelrum 42 €/natt + halvpension (2 v 300 €, 4 v 600 €). Längre än 4 veckor: fråga Malaca. */
  campus: (v: number) => (v === 2 ? 13 * 42 + 300 : v === 4 ? 27 * 42 + 600 : null),
  /** Delad lägenhet, eget rum: 474 € för 2 veckor, 237 € per extra vecka, städtillägg 10 €/vecka. */
  lagenhet: (v: number) => 474 + (v - 2) * 237 + 10 * v,
  /** Värdfamilj, eget rum, halvpension: 572 € för 2 veckor (13 nätter), 44 € per extra natt. */
  familj: (v: number) => 572 + (7 * v - 1 - 13) * 44,
};

export type Boende = keyof typeof boendeEur | "inget";

export const boendeNamn: Record<Boende, string> = {
  campus: "Campus, eget rum med frukost och middag",
  lagenhet: "Delad lägenhet, eget rum",
  familj: "Värdfamilj, eget rum med frukost och middag",
  inget: "Eget boende",
};

/** ECB:s kurs som reserv om dagens kurs inte går att hämta. Kalkylatorn hämtar aktuell kurs i webbläsaren. */
export const eurSekReserv = { rate: 11.2315, datum: "2026-12-08" };

export const tillKr = (eur: number, rate: number) => Math.round((eur * rate) / 10) * 10;

/** Vad CSN kan ge för ett visst antal veckor på heltid, givet kursens pris i kronor. */
export function csnFor(veckor: number, kursKr: number) {
  const bidrag = csn2027.bidrag * veckor;
  const leva = (csn2027.lan + csn2027.merkostnadslan) * veckor;
  const kursOchForsakring = Math.min(csn2027.kursavgiftMax * veckor, kursKr) + csn2027.forsakringMax * veckor;
  return { bidrag, leva, kursOchForsakring, totalt: bidrag + leva + kursOchForsakring };
}

/** 12 444 kr med hårda mellanslag, så att talet inte bryts. Samma resultat på server och i webbläsare. */
export const kr = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0") + "\u00a0kr";

/* ------------------------------------------------------------------ */
/* Malaca Institutos kurspriser 2027 i euro ("Dates & Fees 2027", s. 1–6). Anmälningsavgift 70 € per bokning. */

export const ANMALAN_EUR = 70;

const tabell = (...p: number[]) => Object.fromEntries(p.map((v, i) => [i + 1, v])) as Record<number, number>;

export type Kurs = {
  id: string;
  namn: string;
  text: string;
  /** Veckor som går att välja. */
  veckor: number[];
  /** Kurspris i euro utan anmälningsavgift, eller null om längden inte finns. */
  eur: (v: number) => number | null;
  /** Våra fasta priser i kronor, inklusive anmälningsavgift (prisbladet 2027). Går före omräkningen. */
  sek?: Record<number, number>;
  ungdom?: boolean;
};

const int20 = tabell(230, 446, 654, 854, 1046, 1234, 1417, 1600, 1783, 1966, 2149, 2332, 2480, 2628, 2776, 2924);
const int24 = tabell(272, 530, 779, 1018, 1249, 1474, 1693, 1912, 2131, 2350, 2569, 2788, 2962, 3136, 3310, 3484);
const int26 = tabell(292, 570, 838, 1096, 1344, 1584, 1818, 2052, 2286, 2520, 2754, 2988, 3174, 3360, 3546, 3732);
const sup30 = tabell(334, 654, 962, 1258, 1542, 1818, 2084, 2350, 2615, 2880, 3145, 3410, 3670, 3930, 4190, 4450);
const upp16 = Array.from({ length: 16 }, (_, i) => i + 1);

export const kursutbud: Kurs[] = [
  {
    id: "intensiv20",
    namn: "Intensiv, 20 lektioner i veckan",
    text: "Vanligast. Alla nivåer, start varje måndag.",
    veckor: [...upp16, 20, 24, 30, 36, 40],
    eur: (v) => (v <= 16 ? int20[v] : int20[16] + 148 * (v - 16)),
    sek: Object.fromEntries(kurspris.map((k) => [k.veckor, k.kr])),
  },
  { id: "intensiv24", namn: "Intensiv, 24 lektioner i veckan", text: "Fler lektioner i liten grupp.", veckor: upp16, eur: (v) => int24[v] ?? null },
  { id: "intensiv26", namn: "Intensiv, 26 lektioner i veckan", text: "Fler lektioner i liten grupp.", veckor: upp16, eur: (v) => int26[v] ?? null },
  { id: "super30", namn: "Superintensiv, 30 lektioner i veckan", text: "Så mycket spanska det går.", veckor: upp16, eur: (v) => sup30[v] ?? null },
  { id: "young-adults", namn: "Young Adults, 15–20 år", text: "15 lektioner och aktiviteter varje dag.", veckor: [1, 2, 3, 4, 5, 6], eur: (v) => tabell(317, 554, 820, 1080, 1334, 1585)[v] ?? null, ungdom: true },
  { id: "dele", namn: "DELE-förberedelse, 20 lektioner", text: "Inför DELE på nivå B1 eller B2.", veckor: [1, 2, 3, 4], eur: (v) => tabell(250, 486, 714, 934)[v] ?? null },
  { id: "matlagning", namn: "Spanska och matlagning", text: "20 lektioner och matlagning.", veckor: [1, 2], eur: (v) => ({ 1: 445, 2: 830 })[v] ?? null },
  { id: "dans", namn: "Spanska och dans", text: "20 lektioner och 5 danspass i veckan.", veckor: [1, 2], eur: (v) => ({ 1: 444, 2: 874 })[v] ?? null },
  { id: "hispanic", namn: "Spanska + Hispanic Studies", text: "Sabbatsår, 36 veckor från augusti.", veckor: [36], eur: (v) => (v === 36 ? 5884 : null) },
];

/** Kurspris i kronor: vårt fasta pris om det finns, annars Malacas europris plus anmälningsavgift, omräknat. */
export function kursKr(k: Kurs, v: number, rate: number): { kr: number; fast: boolean } | null {
  if (k.sek?.[v]) return { kr: k.sek[v], fast: true };
  const e = k.eur(v);
  return e === null ? null : { kr: tillKr(e + ANMALAN_EUR, rate), fast: false };
}

/* Boende och mat, per person, i euro. */
export type Rum = { id: string; namn: string };
export type Mat = { id: string; namn: string };

export const boendeVal = {
  campus: {
    namn: "Campus",
    text: "Skolans residens. Alla rum med eget badrum.",
    rum: [
      { id: "enkel", namn: "Enkelrum", natt: 42 },
      { id: "dubbel", namn: "Dubbelrum, delat", natt: 36 },
      { id: "trippel", namn: "Trebäddsrum, delat", natt: 28 },
    ],
    mat: [
      { id: "ingen", namn: "Ingen mat" },
      { id: "frukost", namn: "Frukost" },
      { id: "halv", namn: "Frukost och middag" },
      { id: "hel", namn: "Frukost, lunch och middag" },
    ],
  },
  lagenhet: {
    namn: "Delad lägenhet",
    text: "Upp till sex elever. Du lagar själv.",
    rum: [
      { id: "enkel", namn: "Eget rum", tva: 474, extra: 237 },
      { id: "dubbel", namn: "Dubbelrum", tva: 350, extra: 175 },
    ],
    mat: [{ id: "ingen", namn: "Du lagar själv" }],
  },
  familj: {
    namn: "Värdfamilj",
    text: "Bo hos en spansk familj nära skolan.",
    rum: [
      { id: "enkel", namn: "Eget rum" },
      { id: "dubbel", namn: "Dubbelrum, två som reser ihop" },
    ],
    mat: [
      { id: "halv", namn: "Frukost och middag" },
      { id: "hel", namn: "Frukost, lunch och middag (under 18)" },
    ],
  },
  inget: { namn: "Eget boende", text: "Bara kursen.", rum: [], mat: [] },
} as const;

export type BoendeTyp = keyof typeof boendeVal;

const campusMat: Record<string, Record<number, number>> = {
  frukost: { 2: 90, 3: 135, 4: 180 },
  halv: { 2: 300, 3: 450, 4: 600 },
  hel: { 2: 440, 3: 660, 4: 880 },
};
const familjPris: Record<string, { 1: number; 2: number; natt: number }> = {
  "halv-enkel": { 1: 264, 2: 572, natt: 44 },
  "halv-dubbel": { 1: 228, 2: 494, natt: 38 },
  "hel-enkel": { 1: 300, 2: 650, natt: 50 },
  "hel-dubbel": { 1: 264, 2: 572, natt: 44 },
};

/**
 * Boende och mat i euro. Ankomst söndag, avresa lördag: nätter = 7 × veckor − 1.
 * null = priset står inte i Malacas lista (t.ex. mat på campus längre än 4 veckor) och räknas fram i prisförslaget.
 */
export function boendeOchMatEur(typ: BoendeTyp, rum: string, mat: string, v: number): { boende: number; mat: number | null } | "ej" {
  const natter = 7 * v - 1;
  if (typ === "inget") return { boende: 0, mat: 0 };
  if (typ === "campus") {
    const r = boendeVal.campus.rum.find((x) => x.id === rum)!;
    const m = mat === "ingen" ? 0 : (campusMat[mat]?.[v] ?? null);
    return { boende: r.natt * natter, mat: m };
  }
  if (typ === "lagenhet") {
    if (v < 2) return "ej";
    const r = boendeVal.lagenhet.rum.find((x) => x.id === rum)!;
    return { boende: r.tva + (v - 2) * r.extra + 10 * v, mat: 0 };
  }
  const p = familjPris[`${mat}-${rum}`];
  const total = v === 1 ? p[1] : p[2] + (natter - 13) * p.natt;
  return { boende: total, mat: 0 };
}
