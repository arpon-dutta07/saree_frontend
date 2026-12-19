// Every saree on the site. Sections, search and the bag all read from here.

export type Collection = "new-arrivals" | "heritage" | "atelier";

export interface Product {
  id: string; // URL-safe slug, also the photo's file name
  name: string;
  subtitle: string;
  category: string; // weave or edit, shown on cards and used for filters
  collection: Collection;
  image: string;
  price: number; // INR, taxes included
  craft: string;
  colour: string; // swatch colour
  shade: string; // colour words for search ("green" finds sage and pista too)
  story: string; // what the saree is like, shown on its page
}

export const COLLECTION_LABELS: Record<Collection, string> = {
  "new-arrivals": "New Arrivals",
  heritage: "Heritage",
  atelier: "Atelier Edit",
};

export const PRODUCTS: Product[] = [
  // New Arrivals
  {
    id: "rani-pink",
    name: "Rani Pink",
    subtitle: "Bold Traditions",
    category: "Silk Sarees",
    collection: "new-arrivals",
    image: "/sarees/rani-pink.webp",
    price: 46500,
    craft: "Pure Mulberry Silk · 24k Gold Zari",
    colour: "#D91656",
    shade: "pink magenta",
    story:
      "Rani pink silk with a gold zari border and small flowers stitched across the body. The colour holds up under wedding lights and still looks right at a morning pujo.",
  },
  {
    id: "coral-orange",
    name: "Coral Orange",
    subtitle: "Vibrant Stories",
    category: "Cotton Sarees",
    collection: "new-arrivals",
    image: "/sarees/coral-orange.webp",
    price: 34000,
    craft: "Fine Chanderi Cotton · Temple Border",
    colour: "#F2775E",
    shade: "orange peach",
    story:
      "Soft coral cotton with red flowers stitched along the pallu and a narrow temple border. Light enough for a long summer day out.",
  },
  {
    id: "lavender",
    name: "Lavender",
    subtitle: "Graceful Appeal",
    category: "Linen Sarees",
    collection: "new-arrivals",
    image: "/sarees/lavender.webp",
    price: 38500,
    craft: "Artisanal French Linen · Floral Resham",
    colour: "#B9A2E0",
    shade: "purple lilac",
    story:
      "Pale lavender linen with loose blue and pink flowers and a thin silver edge. It drapes softly and stays comfortable through a long evening.",
  },
  {
    id: "sunshine-yellow",
    name: "Sunshine Yellow",
    subtitle: "Radiant You",
    category: "Festive Edit",
    collection: "new-arrivals",
    image: "/sarees/sunshine-yellow.webp",
    price: 52000,
    craft: "Tissue Organza Silk · Hand Embroidered",
    colour: "#F5D04A",
    shade: "yellow",
    story:
      "Bright yellow tissue organza with white and green flowers embroidered by hand down the pallu. Made with haldi mornings in mind.",
  },

  // Heritage
  {
    id: "emerald-green",
    name: "Emerald Green",
    subtitle: "Regal Heritage",
    category: "Banarasi Silk",
    collection: "heritage",
    image: "/sarees/emerald-green.webp",
    price: 68000,
    craft: "Kadhwa Weave · Pure Silver & Gold Zari",
    colour: "#0F5B3A",
    shade: "green",
    story:
      "Deep green Banarasi silk with pink flower buttas and a gold border, woven in kadhwa, where every motif is woven on its own. It has real weight and is meant to be handed down.",
  },
  {
    id: "royal-indigo",
    name: "Royal Indigo",
    subtitle: "Midnight Opulence",
    category: "Kanchipuram",
    collection: "heritage",
    image: "/sarees/royal-indigo.webp",
    price: 74500,
    craft: "Korvai Technique · Heavy Silk Brocade",
    colour: "#1B2A5C",
    shade: "blue navy",
    story:
      "Navy Kanchipuram silk with large pink and red flowers and a wide woven border. The korvai join lets the border and the body be two different colours.",
  },
  {
    id: "blush-rose",
    name: "Blush Rose",
    subtitle: "Palace Glow",
    category: "Chanderi Weaves",
    collection: "heritage",
    image: "/sarees/blush-rose.webp",
    price: 62000,
    craft: "Real Zari Thread · Heritage Motifs",
    colour: "#F2A7B5",
    shade: "pink",
    story:
      "Sheer blush Chanderi scattered with pink roses, with a fine zari line at the edge. Easy to carry through a long evening reception.",
  },
  {
    id: "azure-blue",
    name: "Azure Blue",
    subtitle: "Palace Serenade",
    category: "Royal Zari Edit",
    collection: "heritage",
    image: "/sarees/azure-blue.webp",
    price: 59000,
    craft: "Tissue Brocade · Royal Mughal Buttas",
    colour: "#8EC3EB",
    shade: "blue sky",
    story:
      "Sky blue tissue with blue Mughal flower buttas and a darker blue edge. It is sheer and light, so it moves a lot when you walk.",
  },

  // Atelier Edit (the rest of the drapes in the corridor)
  {
    id: "midnight-zardozi",
    name: "Midnight Zardozi",
    subtitle: "Candlelit Bloom",
    category: "Zardozi Silk",
    collection: "atelier",
    image: "/sarees/midnight-zardozi.webp",
    price: 82000,
    craft: "Hand Zardozi on Pure Silk · Floral Pallu",
    colour: "#231A1E",
    shade: "black",
    story:
      "Black silk with a hand-worked zardozi border of red and pink flowers that climbs into the pallu. The darkest piece in the house, and the most detailed.",
  },
  {
    id: "peony-pink",
    name: "Peony Pink",
    subtitle: "Courtyard Blush",
    category: "Organza",
    collection: "atelier",
    image: "/sarees/peony-pink.webp",
    price: 41000,
    craft: "Pure Organza · Hand-Painted Peonies",
    colour: "#F4A6C0",
    shade: "pink",
    story:
      "Pink organza with peonies hand-painted in a deeper pink and a matching border. Sheer and light, so it drapes in a few minutes.",
  },
  {
    id: "sage-garden",
    name: "Sage Garden",
    subtitle: "Quiet Elegance",
    category: "Tussar Silk",
    collection: "atelier",
    image: "/sarees/sage-garden.webp",
    price: 44500,
    craft: "Tussar Silk · Rose Resham Work",
    colour: "#9CAF88",
    shade: "green",
    story:
      "Sage green tussar with pink roses embroidered in resham along a wide border. A quiet colour with a lot of handwork up close.",
  },
  {
    id: "marigold-gold",
    name: "Marigold",
    subtitle: "Festive Sun",
    category: "Organza",
    collection: "atelier",
    image: "/sarees/marigold-gold.webp",
    price: 39000,
    craft: "Organza · Marigold Thread Work",
    colour: "#F2B632",
    shade: "yellow gold",
    story:
      "Marigold yellow organza with pink and red thread flowers along the border and pallu. Made with haldi and Saraswati Puja in mind.",
  },
  {
    id: "lilac-courtyard",
    name: "Lilac Mist",
    subtitle: "Evening Calm",
    category: "Georgette",
    collection: "atelier",
    image: "/sarees/lilac-courtyard.webp",
    price: 36500,
    craft: "Pure Georgette · Floral Resham",
    colour: "#C3A6D8",
    shade: "purple lilac",
    story:
      "Lilac georgette with pink resham flowers on the border. Georgette falls close to the body and does not crease easily.",
  },
  {
    id: "pista-bloom",
    name: "Pista Bloom",
    subtitle: "Spring Garden",
    category: "Jamdani",
    collection: "atelier",
    image: "/sarees/pista-bloom.webp",
    price: 33000,
    craft: "Dhakai Jamdani · Woven Floral Buttis",
    colour: "#C5D6A0",
    shade: "green",
    story:
      "Pistachio green Dhakai jamdani with pink flower buttis woven into the cloth, not printed. Each motif is added by hand on the loom, so no two are exactly alike.",
  },
];

export const formatPrice = (rupees: number) => `₹${rupees.toLocaleString("en-IN")}`;

export const getProduct = (id: string) => PRODUCTS.find((p) => p.id === id);

export const productsIn = (collection: Collection) =>
  PRODUCTS.filter((p) => p.collection === collection);
