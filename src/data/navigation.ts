export { routes } from "./routes";
export { products, getProductBySlug, getProductHref } from "./products";

import { routes } from "./routes";

export const mainNavLinks = [
  { label: "Strona główna", href: routes.home },
  { label: "Farby proszkowe", href: routes.farbyProszkowe },
  { label: "Wzornik RAL", href: routes.wzornikRal },
  { label: "Kontakt", href: routes.kontakt },
] as const;

export const megaMenuCategories = [
  { label: "Farby Poliestrowe (Zewnętrzne)", href: routes.farby.poliestrowe, active: true },
  { label: "Farby Epoksydowe (Wewnętrzne)", href: routes.farby.epoksydowe, active: false },
  { label: "Podkłady Antykorozyjne", href: routes.farby.antykorozyjne, active: false },
  { label: "Efekty Specjalne & Antyki", href: routes.farby.dekoracyjne, active: false },
] as const;

export const megaMenuFinishes = [
  { label: "Gładki Połysk", href: routes.farby.gladkiPolysk, active: false },
  { label: "Gładki Mat", href: routes.farby.gladkiMat, active: false },
  { label: "Drobna Struktura (Drobnouziarnista)", href: routes.farby.strukturyPiaskowe, active: false },
  { label: "Gruba Struktura (Gruchowata)", href: routes.farby.grubaStruktura, active: false },
  { label: "Efekt Antyczny (Młotkowy)", href: routes.farby.efektMlotkowy, active: false },
] as const;

export const megaMenuPopularRal = [
  { label: "Antracyt RAL 7016", href: routes.farby.antracytRal7016 },
  { label: "Czarny Głęboki RAL 9005", href: routes.farby.czernRal9005 },
  { label: "Biały Beskidzki RAL 9016", href: routes.farby.bialyBeskidzkiRal9016 },
  { label: "Szary Jasny RAL 7035", href: routes.farby.szaryJasnyRal7035 },
  { label: "Srebrny Aluminiowy RAL 9006", href: routes.farby.srebrnyAluminiowyRal9006 },
] as const;

export const headerActions = [
  { icon: "user" as const, badge: null, label: "Konto", href: routes.konto },
  { icon: "heart" as const, badge: 1, label: "Ulubione", href: routes.ulubione },
  { icon: "cart" as const, badge: 1, label: "Koszyk", href: routes.koszyk },
] as const;

export const footerLinks = [
  {
    heading: "Produkty",
    links: [
      { label: "Farby przemysłowe", href: routes.farby.przemyslowe },
      { label: "Farby architektoniczne", href: routes.farby.architektoniczne },
      { label: "Farby antykorozyjne", href: routes.farby.antykorozyjne },
      { label: "Efekty dekoracyjne", href: routes.farby.dekoracyjne },
      { label: "Farby termoodporne", href: routes.farby.termoodporne },
      { label: "Podkłady proszkowe", href: routes.farby.podkladyProszkowe },
    ],
  },
  {
    heading: "Informacje",
    links: [
      { label: "O firmie", href: routes.oNas },
      { label: "Certyfikaty", href: routes.certyfikaty },
      { label: "Doradztwo", href: routes.doradztwo },
      { label: "Wzornik RAL", href: routes.wzornikRal },
    ],
  },
  {
    heading: "Obsługa klienta",
    links: [
      { label: "Kontakt", href: routes.kontakt },
      { label: "FAQ", href: routes.faq },
      { label: "Śledzenie zamówień", href: routes.sledzenieZamowien },
      { label: "Zwroty i reklamacje", href: routes.zwroty },
      { label: "Regulamin", href: routes.regulamin },
      { label: "Polityka prywatności", href: routes.politykaPrywatnosci },
    ],
  },
] as const;

export const siteConfig = {
  brand: "EKOLAK",
  phone: "+48 607 175 722",
  phoneHref: "tel:+48607175722",
  searchPlaceholder: "Szukaj po kolorze, kodzie RAL, zastosowaniu...",
  homeSearchPlaceholder: "Czego szukasz? Szukaj po kodzie RAL, strukturze...",
  phoneCta: "Masz pytania zadzwoń",
  openStatus: "Teraz otwarte",
} as const;

export const homePaintDropdownLinks = [
  { label: "Wszystkie farby proszkowe", href: routes.farbyProszkowe },
  { label: "Farby Poliestrowe", href: routes.farby.poliestrowe },
  { label: "Farby Epoksydowe", href: routes.farby.epoksydowe },
  { label: "Podkłady Antykorozyjne", href: routes.farby.antykorozyjne },
  { label: "Efekty Specjalne & Antyki", href: routes.farby.dekoracyjne },
] as const;

export const homeNavLinks = [
  { label: "Strona główna", href: routes.home },
  { label: "Wzornik RAL", href: routes.wzornikRal },
  { label: "Kontakt", href: routes.kontakt },
] as const;

export function isHomePaintDropdownActive(currentPath: string) {
  return homePaintDropdownLinks.some(
    ({ href }) => currentPath === href || currentPath.startsWith(`${href}/`),
  );
}

export function isNavLinkActive(currentPath: string, href: string) {
  if (href === routes.home) return currentPath === routes.home;
  if (href === routes.farbyProszkowe) {
    return (
      currentPath === href ||
      currentPath.startsWith("/farby/") ||
      currentPath.startsWith("/produkty/")
    );
  }
  return currentPath === href || currentPath.startsWith(`${href}/`);
}
