export type TabKey = "classic" | "reserve" | "roasted";

export type GradeRow = { name: string; size: string; use: string; retail: string };

export const GRADES: Record<TabKey, { label: string; blurb: string; rows: GradeRow[] }> = {
  classic: {
    label: "Classic",
    blurb:
      "Built for everyday drinkers and high-volume cafés:\nconsistent quality at scale, at a sensible price.",
    rows: [
      { name: "Ceremonial Classic", size: "4 oz · 1 lb pouch", use: "Whisked straight or in lattes. Bold, smooth, a touch of umami.", retail: "$50 / $120" },
      { name: "Latte Classic", size: "4 oz · 1 lb pouch", use: "Milk-forward drinks that still taste like matcha.", retail: "$40 / $80" },
      { name: "Café Classic", size: "1 lb pouch", use: "High-volume bars. Same cup, every shift.", retail: "$75" },
      { name: "Nutty Classic", size: "1 lb pouch", use: "Rounder, toasted lattes.", retail: "$175" },
      { name: "Culinary Classic", size: "1 lb pouch", use: "Baking, desserts and kitchen work.", retail: "$60" },
      { name: "Imperial Classic", size: "4 oz · 1 lb pouch", use: "Our top everyday grade, for tea service.", retail: "$100 / $235" },
    ],
  },
  reserve: {
    label: "Reserve",
    blurb: "Specialty matcha from select farms, regions and cultivars, released in numbered batches.",
    rows: [
      { name: "Imperial Kagoshima · Batch 004", size: "30 g tin · 1 lb pouch", use: "Four-cultivar blend, fired Yame style. Nutty, savory-sweet.", retail: "$40 / $285" },
      { name: "Saemidori · Batch 002", size: "30 g tin · 1 lb pouch", use: "Single cultivar. Sweet and deep green.", retail: "$30 / $160" },
      { name: "Asanoka · Batch 002", size: "30 g tin · 1 lb pouch", use: "Single cultivar for usucha.", retail: "$30 / $200" },
      { name: "Shizu-7132 · Batch 001", size: "30 g tin · 1 lb pouch", use: "Single cultivar with a floral finish.", retail: "$50 / $320" },
      { name: "Imperial Aichi · Batch 006", size: "30 g tin · 1 lb pouch", use: "Ceremonial tea service.", retail: "$55 / $355" },
      { name: "Imperial Uji · Batch 003", size: "30 g tin", use: "Kyoto’s classic, for koicha.", retail: "$70" },
    ],
  },
  roasted: {
    label: "Hojicha & Genmaicha",
    blurb: "Roasted green tea and toasted rice blends. Warm, low in bitterness, very good with oat milk.",
    rows: [
      { name: "Hojicha San", size: "1 lb pouch", use: "Caramel, nuts and warm roast.", retail: "$80" },
      { name: "Hojicha Chan", size: "1 lb pouch", use: "A deeper roast for lattes.", retail: "$84" },
      { name: "Hojicha Kun", size: "1 lb pouch", use: "Everyday roasted bar powder.", retail: "$67" },
      { name: "Genmaicha Tea", size: "1 lb pouch", use: "Green tea with roasted rice. Savory and nutty.", retail: "$60" },
    ],
  },
};

export const TILES: { label: string; img: string; tab: TabKey }[] = [
  { label: "Classic matcha", img: "/assets/cerSmear.jpg", tab: "classic" },
  { label: "Reserve batches", img: "/assets/kagSmudge.png", tab: "reserve" },
  { label: "Culinary grade", img: "/assets/cer29.jpg", tab: "classic" },
  { label: "Hojicha & Genmaicha", img: "/assets/kagScoop.jpg", tab: "roasted" },
];

export const FEATURED = [
  { name: "Ceremonial Classic", meta: "4 oz pouch · $50", img: "/assets/cerFront.jpg", wMeta: "1 lb pouch", wImg: "/assets/cerW.png" },
  { name: "Imperial Kagoshima", meta: "Batch 004 · 30 g tin · $40", img: "/assets/kagTin.jpg", wMeta: "1 lb pouch", wImg: "/assets/impW.png" },
  { name: "Latte Classic", meta: "4 oz pouch · $40", img: "/assets/latteFront.jpg", wMeta: "1 lb pouch", wImg: "/assets/latteW.png" },
];
