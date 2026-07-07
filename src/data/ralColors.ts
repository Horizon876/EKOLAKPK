import { ralClassicCatalog } from "./ralClassic";
import { getRalShopAction } from "./ralShop";

export type RalShopStatus = "in_shop" | "on_request";

export type RalColor = {
  code: string;
  name: string;
  nameEn: string;
  hex: string;
  group: string;
  shopStatus: RalShopStatus;
  shopHref: string | null;
  orderHref: string;
};

export { ralClassicCatalog, ralColorGroups } from "./ralClassic";
export type { RalClassicColor, RalColorGroup } from "./ralClassic";
export { getRalShopAction, getRalShopRecord, getAllRalShopRecords } from "./ralShop";
export type { RalShopRecord, RalShopAction } from "./ralShop";

export const ralColors: RalColor[] = ralClassicCatalog.map((color) => {
  const shop = getRalShopAction(color.code);

  return {
    ...color,
    shopStatus: shop.status,
    shopHref: shop.shopHref,
    orderHref: shop.orderHref,
  };
});

export function getRalColorsByGroup(groupPrefix: string): RalColor[] {
  return ralColors.filter((color) => color.group === groupPrefix);
}
