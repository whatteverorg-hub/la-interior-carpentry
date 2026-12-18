const P = (name) => `./images/${name}`;
const EXTS = ["jpg", "jpeg", "png", "webp"];

export const SLOTS = {
  hero: ["07-custom-wooden-gate"],
  facade: ["02-modern-exterior-facade"],
  gate: ["07-custom-wooden-gate"],
  pool: ["05-poolside-exterior-design", "01-poolside-pavilion"],
  tv: ["04-custom-tv-unit"],
  featureWall: ["06-decorative-tv-wall", "04-custom-tv-unit"],
  decor: ["06-decorative-tv-wall"],
  carpentry: ["07-custom-wooden-gate", "02-modern-exterior-facade"],
  woodFinish: ["07-custom-wooden-gate"],
  wallPanel: ["06-decorative-tv-wall"],
  lighting: ["03-night-exterior-feature-wall", "01-poolside-pavilion"],
  exteriorWood: ["07-custom-wooden-gate"],
  interior: ["04-custom-tv-unit", "06-decorative-tv-wall"],
};

const POOL = [
  "01-poolside-pavilion",
  "02-modern-exterior-facade",
  "03-night-exterior-feature-wall",
  "04-custom-tv-unit",
  "05-poolside-exterior-design",
  "06-decorative-tv-wall",
  "07-custom-wooden-gate",
];

export function srcs(slot, offset = 0) {
  const out = [];
  const seen = new Set();
  const add = (base) => {
    EXTS.forEach((ext) => {
      const full = P(`${base}.${ext}`);
      if (!seen.has(full)) {
        seen.add(full);
        out.push(full);
      }
    });
  };
  (SLOTS[slot] || []).forEach(add);
  const start = ((offset % POOL.length) + POOL.length) % POOL.length;
  for (let i = 0; i < POOL.length; i += 1) add(POOL[(start + i) % POOL.length]);
  return out;
}
