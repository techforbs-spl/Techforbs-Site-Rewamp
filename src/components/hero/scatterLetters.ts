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

// Target coordinates inside HERO_MANIFESTO_TITLE ("Empowering global brands with scalable IT solutions")
// Every selected character exists cleanly in the Hero supporting paragraph so source letters scramble directly into Section 2.
const SELECTED_COORDS: ReadonlyArray<[number, number]> = [
  [0, 2], // p in Empowering
  [0, 4], // w in Empowering
  [0, 8], // n in Empowering
  [1, 0], // g in global
  [1, 1], // l in global
  [1, 4], // a in global
  [2, 1], // r in brands
  [2, 4], // d in brands
  [4, 1], // c in scalable
  [6, 0], // s in solutions
  [6, 4], // t in solutions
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

/**
 * Distributes source scatter coordinates cleanly across the words of the Hero supporting paragraph
 * (`supportingText`) so individual letters scramble and fly directly into Section 2's heading.
 */
export function buildSourceScatterLookup(descText: string): Map<string, string> {
  const words = descText.split(/\s+/).filter(Boolean);
  const lookup = new Map<string, string>();
  const usedCoords = new Set<string>();
  const usedWords = new Set<number>();

  for (const seed of HERO_SCATTER_CHARS) {
    const target = seed.char.toLowerCase();
    let placed = false;

    // Pass 1: prefer spread across distinct words so scattered letters originate evenly across the paragraph
    for (let wIdx = 0; wIdx < words.length && !placed; wIdx++) {
      if (usedWords.has(wIdx)) continue;
      const word = words[wIdx];
      for (let cIdx = 0; cIdx < word.length; cIdx++) {
        const key = `${wIdx}-${cIdx}`;
        if (!usedCoords.has(key) && word[cIdx]?.toLowerCase() === target) {
          lookup.set(key, seed.id);
          usedCoords.add(key);
          usedWords.add(wIdx);
          placed = true;
          break;
        }
      }
    }

    // Pass 2: fallback to any remaining word if shorter custom CMS copy reuses words
    for (let wIdx = 0; wIdx < words.length && !placed; wIdx++) {
      const word = words[wIdx];
      for (let cIdx = 0; cIdx < word.length; cIdx++) {
        const key = `${wIdx}-${cIdx}`;
        if (!usedCoords.has(key) && word[cIdx]?.toLowerCase() === target) {
          lookup.set(key, seed.id);
          usedCoords.add(key);
          placed = true;
          break;
        }
      }
    }
  }

  return lookup;
}

const CIPHER_POOL = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789/#<>";

/** Scrambles a single character mid-flight, then unscrambles cleanly back to its real character. */
export function scrambleSingleChar(targetChar: string, tokT: number, seedIdx: number): string {
  if (tokT <= 0.05 || tokT >= 0.82) return targetChar;
  const step = Math.floor(tokT * 26);
  const hash = Math.abs(Math.floor(Math.sin((seedIdx + 1) * 89.7 + step * 19.3) * 1000));
  return CIPHER_POOL[hash % CIPHER_POOL.length];
}
