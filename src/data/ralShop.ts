import { routes } from "./routes";
import { getProductHref, products } from "./products";

/**
 * Status dostępności koloru RAL w sklepie.
 * Docelowo mapowany 1:1 z rekordu w bazie danych (np. tabela ral_shop_availability).
 */
export type RalShopStatus = "in_shop" | "on_request";

export type RalShopRecord = {
  code: string;
  status: RalShopStatus;
  /** Slug produktu w sklepie – null gdy brak dedykowanej karty produktu. */
  productSlug: string | null;
  /** Alternatywny link kategorii / landing page – null gdy nie dotyczy. */
  categoryHref: string | null;
};

export type RalShopAction = {
  status: RalShopStatus;
  shopHref: string | null;
  orderHref: string;
};

const productByRal = new Map(
  products.map((product) => [product.ral.replace("RAL ", ""), product.slug] as const),
);

/** Landing pages dla popularnych kolorów bez osobnego produktu w katalogu. */
const categoryHrefByCode: Record<string, string> = {
  "7016": routes.farby.antracytRal7016,
  "9005": routes.farby.czernRal9005,
  "9016": routes.farby.bialyBeskidzkiRal9016,
  "7035": routes.farby.szaryJasnyRal7035,
  "9006": routes.farby.srebrnyAluminiowyRal9006,
  "9010": routes.farby.bielRal9010,
};

/**
 * Tymczasowe nadpisania statusu – symulacja danych z bazy.
 * Po podłączeniu DB zastąpić wywołaniem API / zapytania SQL.
 */
const shopOverridesByCode: Record<string, RalShopStatus> = {
  "1003": "in_shop",
  "3020": "in_shop",
  "5015": "in_shop",
  "8004": "in_shop",
};

function buildOrderHref(code: string): string {
  const params = new URLSearchParams({
    temat: "zamowienie-koloru",
    ral: code,
  });

  return `${routes.kontakt}?${params.toString()}`;
}

function resolveStatus(code: string): RalShopStatus {
  if (shopOverridesByCode[code]) return shopOverridesByCode[code];
  if (productByRal.has(code)) return "in_shop";
  if (categoryHrefByCode[code]) return "in_shop";
  return "on_request";
}

/**
 * Zwraca informacje sklepowe dla kodu RAL.
 * W przyszłości: async fetch z bazy zamiast lokalnej mapy.
 */
export function getRalShopRecord(code: string): RalShopRecord {
  const status = resolveStatus(code);
  const productSlug = productByRal.get(code) ?? null;
  const categoryHref = categoryHrefByCode[code] ?? null;

  return {
    code,
    status,
    productSlug,
    categoryHref,
  };
}

export function getRalShopAction(code: string): RalShopAction {
  const record = getRalShopRecord(code);

  const shopHref =
    record.status === "in_shop"
      ? record.productSlug
        ? getProductHref(record.productSlug)
        : record.categoryHref
      : null;

  return {
    status: record.status,
    shopHref,
    orderHref: buildOrderHref(code),
  };
}

/**
 * Docelowo: pobranie wszystkich rekordów sklepowych jednym zapytaniem do bazy.
 */
export function getAllRalShopRecords(codes: string[]): RalShopRecord[] {
  return codes.map(getRalShopRecord);
}
