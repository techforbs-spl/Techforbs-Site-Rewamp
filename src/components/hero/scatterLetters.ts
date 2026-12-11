export const HERO_MANIFESTO_TITLE = "Empowering global brands with scalable IT solutions";

export interface ScatterCharSeed {
  id: string;
  wordIdx: number;
  charIdx: number;
  char: string;
  randX: number;
  randY: number;
  randRot: number;
  randScale: number;
  timeOffset: number;
}

const SELECTED_COORDS: ReadonlyArray<[number, number]> = [
  [0, 0], // E in Empowering
  [0, 4], // w in Empowering
  [1, 0], // g in global
  [1, 4], // a in global
  [2, 0], // b in brands
  [2, 5], // s in brands
  [4, 0], // s in scalable
  [4, 5], // b in scalable
  [5, 0], // I in IT
  [6, 2], // l in solutions
  [6, 7], // n in solutions
];

const TITLE_WORDS = HERO_MANIFESTO_TITLE.split(" ");

export const SCATTER_CHAR_LOOKUP = new Map<string, string>(
  SELECTED_COORDS.map(([wIdx, cIdx]) => [`${wIdx}-${cIdx}`, `c-${wIdx}-${cIdx}`])
);

export const HERO_SCATTER_CHARS: ScatterCharSeed[] = SELECTED_COORDS.map(([wordIdx, charIdx], idx) => {
  const s = idx + 3;
  const word = TITLE_WORDS[wordIdx] ?? "";
  const char = word[charIdx] ?? "";
  return {
    id: `c-${wordIdx}-${charIdx}`,
    wordIdx,
    charIdx,
    char,
    randX: Math.sin(s * 17.42) * 195 + 160,
    randY: Math.cos(s * 53.91) * 155 - 30,
    randRot: Math.sin(s * 29.33) * 165,
    randScale: 0.85 + ((Math.cos(s * 14.8) + 1) * 0.5) * 0.65,
    timeOffset: Math.sin(s * 37.2) * 0.075,
  };
});

const CIPHER_POOL = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789/#<>";

/** Scrambles a single character mid-flight, then unscrambles cleanly back to its real character. */
export function scrambleSingleChar(targetChar: string, tokT: number, seedIdx: number): string {
  if (tokT <= 0.05 || tokT >= 0.82) return targetChar;
  const step = Math.floor(tokT * 26);
  const hash = Math.abs(Math.floor(Math.sin((seedIdx + 1) * 89.7 + step * 19.3) * 1000));
  return CIPHER_POOL[hash % CIPHER_POOL.length];
}
