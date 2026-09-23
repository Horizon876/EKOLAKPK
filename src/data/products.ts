import { routes } from "./routes";

export type ProductCategory = "poliestrowe" | "epoksydowe" | "strukturalne" | "specjalne" | "antykorozyjne";

export interface ProductItem {
  slug: string;
  name: string;
  ral: string;
  ralName: string;
  finish: string;
  weight: string;
  price: string;
  oldPrice: string | null;
  badge: string | null;
  badgeColor: string;
  swatch: string;
  category: ProductCategory;
}

export const products: readonly ProductItem[] = [
  {
    slug: "farba-poliestrowa-ral-9005",
    name: "Farba proszkowa poliestrowa",
    ral: "RAL 9005",
    ralName: "Głęboka czerń",
    finish: "Mat",
    weight: "25 kg",
    price: "259,00",
    oldPrice: "299,00",
    badge: "Bestseller",
    badgeColor: "bg-secondary",
    swatch: "#0f0f0f",
    category: "poliestrowe",
  },
  {
    slug: "farba-poliestrowa-ral-9010",
    name: "Farba proszkowa poliestrowa",
    ral: "RAL 9010",
    ralName: "Biel czysta",
    finish: "Połysk",
    weight: "25 kg",
    price: "239,00",
    oldPrice: null,
    badge: "Nowość",
    badgeColor: "bg-emerald-500",
    swatch: "#f5f5f0",
    category: "poliestrowe",
  },
  {
    slug: "farba-epoksydowo-poliestrowa-ral-7016",
    name: "Farba proszkowa epoksydowo-poliestrowa",
    ral: "RAL 7016",
    ralName: "Szary antracyt",
    finish: "Satyna",
    weight: "25 kg",
    price: "279,00",
    oldPrice: null,
    badge: null,
    badgeColor: "",
    swatch: "#383e42",
    category: "epoksydowe",
  },
  {
    slug: "farba-metalik-ral-9006",
    name: "Farba proszkowa efekt metalik",
    ral: "RAL 9006",
    ralName: "Biały aluminium",
    finish: "Metalik",
    weight: "20 kg",
    price: "319,00",
    oldPrice: "359,00",
    badge: "-11%",
    badgeColor: "bg-red-500",
    swatch: "#a8a9ad",
    category: "specjalne",
  },
  {
    slug: "farba-strukturalna-ral-3020",
    name: "Farba proszkowa strukturalna",
    ral: "RAL 3020",
    ralName: "Czerwień drogowa",
    finish: "Struktura",
    weight: "25 kg",
    price: "265,00",
    oldPrice: null,
    badge: null,
    badgeColor: "",
    swatch: "#cc0605",
    category: "strukturalne",
  },
  {
    slug: "farba-termoodporna-ral-9005",
    name: "Farba proszkowa termoodporna",
    ral: "RAL 9005",
    ralName: "Czerń termoodporna",
    finish: "Mat · do 600°C",
    weight: "10 kg",
    price: "349,00",
    oldPrice: null,
    badge: "Specjalna",
    badgeColor: "bg-orange-500",
    swatch: "#1a1a1a",
    category: "specjalne",
  },
  {
    slug: "farba-poliestrowa-ral-5015",
    name: "Farba proszkowa poliestrowa",
    ral: "RAL 5015",
    ralName: "Niebieski nieba",
    finish: "Połysk",
    weight: "25 kg",
    price: "255,00",
    oldPrice: null,
    badge: null,
    badgeColor: "",
    swatch: "#007cb0",
    category: "poliestrowe",
  },
  {
    slug: "farba-efekt-rdzy-ral-8004",
    name: "Farba proszkowa efekt rdzy",
    ral: "RAL 8004",
    ralName: "Brąz miedziany",
    finish: "Efekt rdzy",
    weight: "20 kg",
    price: "369,00",
    oldPrice: "420,00",
    badge: "Promocja",
    badgeColor: "bg-red-500",
    swatch: "#8e402a",
    category: "specjalne",
  },
  {
    slug: "farba-poliestrowa-ral-9016",
    name: "Farba proszkowa poliestrowa",
    ral: "RAL 9016",
    ralName: "Biały beskidzki",
    finish: "Gładki mat",
    weight: "25 kg",
    price: "245,00",
    oldPrice: null,
    badge: "Polecane",
    badgeColor: "bg-primary",
    swatch: "#f6f6f6",
    category: "poliestrowe",
  },
  {
    slug: "farba-epoksydowa-ral-7035",
    name: "Farba proszkowa epoksydowa",
    ral: "RAL 7035",
    ralName: "Szary jasny",
    finish: "Półmat",
    weight: "25 kg",
    price: "269,00",
    oldPrice: null,
    badge: null,
    badgeColor: "",
    swatch: "#d7d7d7",
    category: "epoksydowe",
  },
  {
    slug: "farba-antykorozyjna-podklad",
    name: "Podkład epoksydowy cynkowy",
    ral: "RAL 7040",
    ralName: "Szary okienny",
    finish: "Mat zynkowy",
    weight: "25 kg",
    price: "329,00",
    oldPrice: null,
    badge: "Ochrona",
    badgeColor: "bg-blue-600",
    swatch: "#9da3a6",
    category: "antykorozyjne",
  },
  {
    slug: "farba-mlotkowa-ral-6005",
    name: "Farba proszkowa efekt młotkowy",
    ral: "RAL 6005",
    ralName: "Zieleń mchowa",
    finish: "Efekt 3D / Antyk",
    weight: "20 kg",
    price: "359,00",
    oldPrice: "399,00",
    badge: "Antyk",
    badgeColor: "bg-purple-600",
    swatch: "#114232",
    category: "specjalne",
  },
] as const;

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getProductHref(slug: string) {
  return routes.produkt(slug);
}

