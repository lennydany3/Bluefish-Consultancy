import type { PixelArtData } from "./pixel-art";

/**
 * Builds pixel art from a text grid: each character is one pixel, "." is
 * empty, and every other character picks a colour from `palette`.
 * Runs on the server only (the result is plain SVG paths).
 */
export function pixelGrid(rows: readonly string[], palette: Record<string, string>): PixelArtData {
  const paths = new Map<string, string>();
  rows.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      if (ch === "." || !palette[ch]) return;
      paths.set(ch, (paths.get(ch) ?? "") + `M${x} ${y}h1v1h-1z`);
    });
  });
  const width = Math.max(...rows.map((r) => r.length));
  return {
    viewBox: `0 0 ${width} ${rows.length}`,
    layers: [...paths].map(([ch, d]) => [palette[ch], d] as const),
  } as PixelArtData;
}

const ink = { a: "#8DB8F0", b: "#CFE1FA", c: "#5A8FDD" };

/** Small footer icons, 8 x 8 pixels (the arrow is 7 x 5). */
export const footerIcons = {
  phone: pixelGrid(
    [
      ".aa.....",
      "aaaa....",
      "aaa.....",
      ".aa.....",
      "..aa....",
      "...aa.cc",
      "....aaaa",
      ".....aa.",
    ],
    ink,
  ),
  mail: pixelGrid(
    [
      "........",
      "aaaaaaaa",
      "ab....ba",
      "a.b..b.a",
      "a..bb..a",
      "a......a",
      "aaaaaaaa",
      "........",
    ],
    ink,
  ),
  pin: pixelGrid(
    [
      "..aaaa..",
      ".aaaaaa.",
      "aaa..aaa",
      "aaa..aaa",
      ".aaaaaa.",
      "..aaaa..",
      "...aa...",
      "..cccc..",
    ],
    ink,
  ),
  clock: pixelGrid(
    [
      "..aaaa..",
      ".a....a.",
      "a...b..a",
      "a...b..a",
      "a...bb.a",
      "a......a",
      ".a....a.",
      "..aaaa..",
    ],
    ink,
  ),
  chat: pixelGrid(
    [
      ".aaaaaa.",
      "aaaaaaaa",
      "aa....aa",
      "aa.bb.aa",
      "aaaaaaaa",
      ".aaaaaa.",
      ".aa.....",
      "aa......",
    ],
    ink,
  ),
  arrow: pixelGrid(
    [
      "...a...",
      "....a..",
      "aaaaaa.",
      "....a..",
      "...a...",
    ],
    ink,
  ),
} as const;

/** Deterministic pseudo-random numbers, so the seabed is identical on every render. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

/**
 * Pixel seabed along the bottom of the footer: a far ridge, a near ridge
 * and a few strands of seaweed. 160 x 12 pixels.
 */
export const seabed: PixelArtData = (() => {
  const W = 160;
  const H = 12;
  const rand = seeded(7);
  let far = "";
  let near = "";
  let weed = "";
  let hFar = 4;
  let hNear = 2;
  for (let x = 0; x < W; x++) {
    hFar = Math.max(3, Math.min(7, hFar + Math.round(rand() * 2 - 1)));
    hNear = Math.max(1, Math.min(4, hNear + Math.round(rand() * 2 - 1)));
    far += `M${x} ${H - hFar}h1v${hFar}h-1z`;
    near += `M${x} ${H - hNear}h1v${hNear}h-1z`;
    if (rand() < 0.07) {
      const tall = 3 + Math.floor(rand() * 4);
      for (let i = 0; i < tall; i++) {
        const sway = i % 2 === 0 ? 0 : 1;
        weed += `M${x + sway} ${H - hNear - i - 1}h1v1h-1z`;
      }
    }
  }
  return {
    viewBox: `0 0 ${W} ${H}`,
    layers: [
      ["#132a63", far],
      ["#2F66BF", weed],
      ["#1F4E9E", near],
    ],
  } as PixelArtData;
})();

/** 5 x 7 pixel digits for the 404 page. */
const digits: Record<string, string[]> = {
  "4": ["a...a", "a...a", "a...a", "aaaaa", "....a", "....a", "....a"],
  "0": [".aaa.", "a...a", "a...a", "a...a", "a...a", "a...a", ".aaa."],
};

/**
 * Big pixel "404": white digits with a soft blue drop shadow one pixel
 * down and to the right, like the rest of the site's pixel art.
 */
export const notFoundDigits: PixelArtData = (() => {
  const text = "404";
  const gap = 2;
  const W = text.length * 5 + (text.length - 1) * gap + 1;
  const H = 8;
  const on = new Set<string>();
  [...text].forEach((ch, i) => {
    digits[ch].forEach((row, y) => {
      [...row].forEach((c, x) => {
        if (c === "a") on.add(`${i * (5 + gap) + x},${y}`);
      });
    });
  });
  let face = "";
  let shadow = "";
  for (const key of on) {
    const [x, y] = key.split(",").map(Number);
    face += `M${x} ${y}h1v1h-1z`;
    if (!on.has(`${x + 1},${y + 1}`)) shadow += `M${x + 1} ${y + 1}h1v1h-1z`;
  }
  return {
    viewBox: `0 0 ${W} ${H}`,
    layers: [
      ["#5A8FDD", shadow],
      ["#FFFFFF", face],
    ],
  } as PixelArtData;
})();

/** Pixel question mark in a speech bubble, for the lost fish. */
export const questionBubble = pixelGrid(
  [".aaaaa.", "aabbbaa", "aaaabaa", "aaabbaa", "aaabaaa", "aaaaaaa", "aaabaaa", ".aaaaa.", "..a....", ".a....."],
  { a: "#FFFFFF", b: "#1F4E9E" },
);
