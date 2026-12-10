export const STUDIO_LOGO = "/logos/klex-logo.png";

export const products = {
  noxa: {
    name: "Noxa",
    accent: "#3B6DFF",
    accentRgb: "59, 109, 255",
    logo: "/logos/noxa-logo.png",
    photo: "/images/home/noxa-friends-v2.webp",
    previewCategory: "Social Discovery",
    previewAccent: "#7193ff",
  },
  reson: {
    name: "Reson",
    accent: "#A66CFF",
    accentRgb: "166, 108, 255",
    logo: "/logos/reson-logo.png",
    photo: "/images/home/reson-date-v2.webp",
    previewCategory: "Dating",
    previewAccent: "#c399ff",
  },
  elixa: {
    name: "Elixa",
    accent: "#38F06F",
    accentRgb: "56, 240, 111",
    logo: "/logos/elixa-logo.png",
    photo: "/images/home/elixa-game-night-v2.webp",
    previewCategory: "Party Games",
    previewAccent: "#69f997",
  },
} as const;

export type ProductKey = keyof typeof products;
export const productKeys = Object.keys(products) as ProductKey[];

export function isProductKey(value: string): value is ProductKey {
  return Object.hasOwn(products, value);
}
