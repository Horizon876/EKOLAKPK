import { C as createComponent, S as createAstro, a as renderComponent, c as renderSlot, d as renderTemplate, f as maybeRenderHead, m as addAttribute, n as renderScript, p as renderHead } from "./server_aiZN6gX_.mjs";
import "./compiler_S03YTfN1.mjs";
/* empty css                 */
//#region src/components/layout/BrandLogo.astro
createAstro("https://astro.build");
var $$BrandLogo = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$BrandLogo;
	const { showTagline = false, taglineClass = "text-gray-500", variant = "default", size = "default", class: className = "" } = Astro.props;
	const isHero = variant === "hero";
	const isLarge = size === "lg";
	const isHeader = size === "header";
	const isHeaderCompact = size === "header-compact";
	const isMobileDrawer = size === "mobile-drawer";
	return renderTemplate`${maybeRenderHead($$result)}<a href="/"${addAttribute([
		"group inline-flex shrink-0 items-center gap-2.5",
		isHero && "flex-col gap-5 sm:flex-row sm:gap-6 lg:gap-8",
		isMobileDrawer && "flex-col items-center gap-3 text-center",
		(isHeader || isHeaderCompact) && (isHeaderCompact ? "h-10 items-center" : "h-[5.25rem] items-center"),
		className
	], "class:list")}><svg viewBox="0 0 44 44"${addAttribute(["shrink-0 transition-transform group-hover:scale-105", isHero ? "h-32 w-32 sm:h-40 sm:w-40 lg:h-48 lg:w-48" : isMobileDrawer ? "h-20 w-20" : isHeaderCompact ? "h-10 w-10" : isHeader ? "h-[5.25rem] w-[5.25rem]" : isLarge ? "h-12 w-12" : "h-9 w-9"], "class:list")} aria-hidden="true"><polygon fill="#1b7d34" points="0,0 44,0 44,44"></polygon><polygon fill="#1a8ba1" points="0,0 0,44 44,44"></polygon><path fill="white" d="M5 1 L21 19 L11 19 L27 37 L19 23 L29 23 L13 5 Z"></path></svg><div class="leading-none"><span${addAttribute(["font-black tracking-tight", isHero ? "text-5xl sm:text-6xl lg:text-7xl" : isMobileDrawer ? "text-3xl leading-none" : isHeaderCompact ? "text-2xl leading-none" : isHeader ? "text-[2rem] leading-none" : isLarge ? "text-[1.85rem]" : "text-[1.35rem]"], "class:list")}><span class="text-primary">EKO</span><span class="text-secondary">LAK</span></span>${showTagline && renderTemplate`<p${addAttribute([
		"font-semibold uppercase tracking-[0.18em]",
		isHero ? "mt-3 text-sm sm:text-base" : "mt-1 text-[0.6rem]",
		taglineClass
	], "class:list")}>Sprzedaż farb proszkowych</p>`}</div></a>`;
}, "D:/ekolakpk/src/components/layout/BrandLogo.astro", void 0);
//#endregion
//#region src/components/layout/Logo.astro
createAstro("https://astro.build");
var $$Logo = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Logo;
	const { size = "default", class: className = "" } = Astro.props;
	return renderTemplate`${renderComponent($$result, "BrandLogo", $$BrandLogo, {
		"size": size,
		"class": className
	})}`;
}, "D:/ekolakpk/src/components/layout/Logo.astro", void 0);
//#endregion
//#region src/components/ui/Icon.astro
createAstro("https://astro.build");
var $$Icon = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Icon;
	const { name, class: className = "h-4 w-4" } = Astro.props;
	const strokeIcons = {
		"chevron-down": "M19 9l-7 7-7-7",
		"chevron-right": "M9 5l7 7-7 7",
		search: "M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z",
		menu: "M4 6h16M4 12h16M4 18h16",
		user: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
		heart: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
		headset: "M3 18v-6a9 9 0 0118 0v6M3 18a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3v5zm18 0a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3v5z",
		phone: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
	};
	const strokeWidth = name === "headset" || name === "phone" || name === "user" || name === "heart" ? "1.5" : "2";
	return renderTemplate`${name === "chair" ? renderTemplate`${maybeRenderHead($$result)}<svg viewBox="0 0 80 80"${addAttribute(className, "class")} fill="currentColor" aria-hidden="true"><rect x="20" y="10" width="40" height="5" rx="2"></rect><rect x="15" y="15" width="50" height="30" rx="3"></rect><rect x="18" y="45" width="6" height="25" rx="2"></rect><rect x="56" y="45" width="6" height="25" rx="2"></rect><rect x="18" y="55" width="44" height="4" rx="2"></rect></svg>` : name === "cart" ? renderTemplate`<svg viewBox="0 0 24 24"${addAttribute(className, "class")} fill="none" stroke="currentColor" aria-hidden="true"><path stroke-linecap="square" stroke-linejoin="miter" stroke-width="1.5" d="M2.5 5H6V8"></path><path stroke-linecap="square" stroke-linejoin="miter" stroke-width="1.5" d="M6 8 8.5 15.5h8l2-8H6"></path><circle cx="10" cy="19" r="1.1" stroke-width="1.5"></circle><circle cx="17" cy="19" r="1.1" stroke-width="1.5"></circle></svg>` : renderTemplate`<svg${addAttribute(className, "class")} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round"${addAttribute(strokeWidth, "stroke-width")}${addAttribute(strokeIcons[name], "d")}></path></svg>`}`;
}, "D:/ekolakpk/src/components/ui/Icon.astro", void 0);
//#endregion
//#region src/data/routes.ts
var routes = {
	home: "/",
	oNas: "/o-nas",
	sledzenieZamowien: "/sledzenie-zamowien",
	kontakt: "/kontakt",
	faq: "/faq",
	farbyProszkowe: "/#farby-proszkowe",
	certyfikaty: "/certyfikaty",
	doradztwo: "/doradztwo",
	wzornikRal: "/wzornik-ral",
	zwroty: "/zwroty",
	regulamin: "/regulamin",
	politykaPrywatnosci: "/polityka-prywatnosci",
	konto: "/konto",
	ulubione: "/ulubione",
	koszyk: "/koszyk",
	ofertaHurtowa: "/oferta-hurtowa",
	farby: {
		poliestrowe: "/farby/poliestrowe",
		epoksydowe: "/farby/epoksydowe",
		architektoniczne: "/farby/architektoniczne",
		przemyslowe: "/farby/przemyslowe",
		antykorozyjne: "/farby/antykorozyjne",
		dekoracyjne: "/farby/dekoracyjne",
		podkladyProszkowe: "/farby/podklady-proszkowe",
		zestawyStartowe: "/farby/zestawy-startowe",
		gladkiPolysk: "/farby/gladki-polysk",
		gladkiMat: "/farby/gladki-mat",
		strukturyPiaskowe: "/farby/struktury-piaskowe",
		grubaStruktura: "/farby/gruba-struktura",
		efektMlotkowy: "/farby/efekt-mlotkowy",
		ralClassic: "/farby/ral-classic",
		satynoweWykonczenie: "/farby/satynowe-wykonczenie",
		matoweElewacyjne: "/farby/matowe-elewacyjne",
		termoodporne: "/farby/termoodporne",
		antracytRal7016: "/farby/antracyt-ral-7016",
		czernRal9005: "/farby/czern-ral-9005",
		bialyBeskidzkiRal9016: "/farby/bialy-beskidzki-ral-9016",
		szaryJasnyRal7035: "/farby/szary-jasny-ral-7035",
		srebrnyAluminiowyRal9006: "/farby/srebrny-aluminiowy-ral-9006",
		bielRal9010: "/farby/biel-ral-9010",
		stalSzczotkowana: "/farby/stal-szczotkowana",
		efektRdzy: "/farby/efekt-rdzy",
		wodoodporne: "/farby/wodoodporne"
	},
	produkt: (slug) => `/produkty/${slug}`
};
//#endregion
//#region src/data/products.ts
var products = [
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
		category: "poliestrowe"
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
		category: "poliestrowe"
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
		category: "epoksydowe"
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
		category: "specjalne"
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
		category: "strukturalne"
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
		category: "specjalne"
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
		category: "poliestrowe"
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
		category: "specjalne"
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
		category: "poliestrowe"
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
		category: "epoksydowe"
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
		category: "antykorozyjne"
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
		category: "specjalne"
	}
];
function getProductHref(slug) {
	return routes.produkt(slug);
}
routes.home, routes.farbyProszkowe, routes.wzornikRal, routes.kontakt;
routes.farby.poliestrowe, routes.farby.epoksydowe, routes.farby.antykorozyjne, routes.farby.dekoracyjne;
routes.farby.gladkiPolysk, routes.farby.gladkiMat, routes.farby.strukturyPiaskowe, routes.farby.grubaStruktura, routes.farby.efektMlotkowy;
routes.farby.antracytRal7016, routes.farby.czernRal9005, routes.farby.bialyBeskidzkiRal9016, routes.farby.szaryJasnyRal7035, routes.farby.srebrnyAluminiowyRal9006;
var headerActions = [
	{
		icon: "user",
		badge: null,
		label: "Konto",
		href: routes.konto
	},
	{
		icon: "heart",
		badge: 1,
		label: "Ulubione",
		href: routes.ulubione
	},
	{
		icon: "cart",
		badge: 1,
		label: "Koszyk",
		href: routes.koszyk
	}
];
var footerLinks = [
	{
		heading: "Produkty",
		links: [
			{
				label: "Farby przemysłowe",
				href: routes.farby.przemyslowe
			},
			{
				label: "Farby architektoniczne",
				href: routes.farby.architektoniczne
			},
			{
				label: "Farby antykorozyjne",
				href: routes.farby.antykorozyjne
			},
			{
				label: "Efekty dekoracyjne",
				href: routes.farby.dekoracyjne
			},
			{
				label: "Farby termoodporne",
				href: routes.farby.termoodporne
			},
			{
				label: "Podkłady proszkowe",
				href: routes.farby.podkladyProszkowe
			}
		]
	},
	{
		heading: "Informacje",
		links: [
			{
				label: "O firmie",
				href: routes.oNas
			},
			{
				label: "Certyfikaty",
				href: routes.certyfikaty
			},
			{
				label: "Doradztwo",
				href: routes.doradztwo
			},
			{
				label: "Wzornik RAL",
				href: routes.wzornikRal
			}
		]
	},
	{
		heading: "Obsługa klienta",
		links: [
			{
				label: "Kontakt",
				href: routes.kontakt
			},
			{
				label: "FAQ",
				href: routes.faq
			},
			{
				label: "Śledzenie zamówień",
				href: routes.sledzenieZamowien
			},
			{
				label: "Zwroty i reklamacje",
				href: routes.zwroty
			},
			{
				label: "Regulamin",
				href: routes.regulamin
			},
			{
				label: "Polityka prywatności",
				href: routes.politykaPrywatnosci
			}
		]
	}
];
var siteConfig = {
	brand: "EKOLAK",
	phone: "+48 607 175 722",
	phoneHref: "tel:+48607175722",
	searchPlaceholder: "Szukaj po nazwie, firmie, RAL...",
	homeSearchPlaceholder: "Szukaj po nazwie, firmie, RAL...",
	phoneCta: "Masz pytania zadzwoń",
	openStatus: "Teraz otwarte"
};
var homeNavLinks = [
	{
		label: "Strona główna",
		href: routes.home
	},
	{
		label: "Farby proszkowe",
		href: routes.farbyProszkowe
	},
	{
		label: "Wzornik RAL",
		href: routes.wzornikRal
	},
	{
		label: "Kontakt",
		href: routes.kontakt
	}
];
function isNavLinkActive(currentPath, href) {
	if (href === routes.home) return currentPath === routes.home;
	if (href === routes.farbyProszkowe) return currentPath === href || currentPath.startsWith("/farby") || currentPath.startsWith("/produkty");
	return currentPath === href || currentPath.startsWith(`${href}/`);
}
//#endregion
//#region src/components/layout/SearchBar.astro
createAstro("https://astro.build");
var $$SearchBar = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SearchBar;
	const { variant = "default" } = Astro.props;
	const isHero = variant === "hero";
	const isXkom = variant === "xkom";
	return renderTemplate`${maybeRenderHead($$result)}<form${addAttribute(routes.wzornikRal, "action")} method="get"${addAttribute(["flex min-w-0 overflow-hidden bg-white", isXkom ? "h-9 flex-1 border border-gray-200 shadow-sm" : isHero ? "w-full border border-gray-300 shadow-md" : "max-w-xl flex-1 rounded border border-gray-300"], "class:list")}><input type="search" name="q"${addAttribute(isHero ? "heroSearchInput" : void 0, "id")}${addAttribute(isXkom ? siteConfig.homeSearchPlaceholder : siteConfig.searchPlaceholder, "placeholder")}${addAttribute(["min-w-0 flex-1 bg-white outline-none placeholder:text-gray-400", isXkom ? "px-3 py-1.5 text-sm" : isHero ? "px-5 py-4 text-base" : "px-3 py-2 text-sm"], "class:list")}><button type="submit"${addAttribute(["flex shrink-0 items-center justify-center bg-primary transition-colors hover:bg-primary-hover", isXkom ? "px-3.5" : isHero ? "px-6" : "px-4"], "class:list")} aria-label="Szukaj">${renderComponent($$result, "Icon", $$Icon, {
		"name": "search",
		"class:list": ["text-white", isHero ? "h-5 w-5" : "h-4 w-4"]
	})}</button></form>`;
}, "D:/ekolakpk/src/components/layout/SearchBar.astro", void 0);
//#endregion
//#region src/components/ui/IconButton.astro
createAstro("https://astro.build");
var $$IconButton = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$IconButton;
	const { icon, label, href, badge = null } = Astro.props;
	const className = "relative flex h-9 w-9 items-center justify-center text-gray-500 transition-colors hover:bg-black/10";
	return renderTemplate`${href ? renderTemplate`${maybeRenderHead($$result)}<a${addAttribute(href, "href")}${addAttribute(className, "class")}${addAttribute(label, "aria-label")}>${renderComponent($$result, "Icon", $$Icon, {
		"name": icon,
		"class": icon === "cart" ? "h-8 w-8" : "h-7 w-7"
	})}${badge !== null && renderTemplate`<span class="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">${badge}</span>`}</a>` : renderTemplate`<button type="button"${addAttribute(className, "class")}${addAttribute(label, "aria-label")}>${renderComponent($$result, "Icon", $$Icon, {
		"name": icon,
		"class": icon === "cart" ? "h-8 w-8" : "h-7 w-7"
	})}${badge !== null && renderTemplate`<span class="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">${badge}</span>`}</button>`}`;
}, "D:/ekolakpk/src/components/ui/IconButton.astro", void 0);
//#endregion
//#region src/components/layout/HeaderActions.astro
createAstro("https://astro.build");
var $$HeaderActions = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$HeaderActions;
	const { compact = false } = Astro.props;
	const cartAction = headerActions.find(({ icon }) => icon === "cart");
	return renderTemplate`${compact ? renderTemplate`${maybeRenderHead($$result)}<a${addAttribute(siteConfig.phoneHref, "href")} class="flex h-9 items-center gap-2 rounded-l-full bg-secondary pl-3.5 pr-2.5 text-[10px] font-bold uppercase tracking-wide text-white transition-colors hover:bg-secondary-hover shadow-sm"${addAttribute(`Zadzwoń: ${siteConfig.phone}`, "title")}><span>${siteConfig.openStatus}</span>${renderComponent($$result, "Icon", $$Icon, {
		"name": "phone",
		"class": "h-4 w-4"
	})}</a>` : renderTemplate`<div class="inline-grid grid-cols-[auto_auto] items-center gap-x-2 gap-y-2"><a${addAttribute(siteConfig.phoneHref, "href")} class="col-start-1 row-start-1 hidden h-9 w-9 items-center justify-center text-gray-500 transition-colors hover:bg-black/10 xl:flex"${addAttribute(siteConfig.phone, "aria-label")}>${renderComponent($$result, "Icon", $$Icon, {
		"name": "phone",
		"class": "h-7 w-7"
	})}</a><a${addAttribute(siteConfig.phoneHref, "href")} class="col-start-2 row-start-1 hidden leading-tight transition-opacity hover:opacity-80 xl:block"><p class="text-[11px] text-gray-400">${siteConfig.phoneCta}</p><p class="text-xs font-semibold text-gray-700">${siteConfig.phone}</p></a><div class="col-span-2 row-start-1 flex items-center gap-2 xl:row-start-2"><span class="flex h-9 items-center rounded-l-full bg-secondary px-3 text-[10px] font-bold uppercase tracking-wide text-white">${siteConfig.openStatus}</span>${cartAction && renderTemplate`${renderComponent($$result, "IconButton", $$IconButton, {
		"icon": cartAction.icon,
		"badge": cartAction.badge,
		"label": cartAction.label,
		"href": cartAction.href
	})}`}</div></div>`}`;
}, "D:/ekolakpk/src/components/layout/HeaderActions.astro", void 0);
//#endregion
//#region src/components/layout/MobileMenu.astro
var $$MobileMenu = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<div id="mobile-menu-overlay" class="fixed inset-0 z-[100] hidden bg-slate-900/50 backdrop-blur-sm transition-opacity duration-300 opacity-0" aria-hidden="true"></div><div id="mobile-menu" class="fixed top-0 right-0 z-[101] h-full w-[85%] max-w-sm bg-white shadow-2xl transition-transform duration-300 translate-x-full overflow-y-auto flex flex-col justify-between" aria-modal="true" role="dialog" aria-label="Menu nawigacji"><div><div class="flex items-center justify-between p-4 border-b border-gray-100">${renderComponent($$result, "Logo", $$Logo, { "size": "header-compact" })}<button id="close-mobile-menu" class="rounded-md p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary" aria-label="Zamknij menu"><svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg></button></div><nav class="px-5 py-4"><ul class="space-y-1">${homeNavLinks.map(({ label, href }) => renderTemplate`<li><a${addAttribute(href, "href")} class="block rounded-lg px-4 py-2.5 text-xl font-bold text-gray-900 hover:bg-gray-50 hover:text-primary transition-colors text-left">${label}</a></li>`)}</ul></nav><div class="px-6 py-4 border-t border-gray-100 flex flex-col items-center text-center"><a${addAttribute(siteConfig.phoneHref, "href")} class="flex flex-col items-center justify-center gap-2 rounded-xl px-4 py-2 transition-colors hover:text-primary w-full text-center group"><div class="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary shrink-0 transition-transform group-hover:scale-110"><svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg></div><div class="text-center"><p class="text-xs font-semibold text-gray-500">${siteConfig.phoneCta}</p><p class="text-lg font-extrabold text-gray-900 group-hover:text-primary transition-colors">${siteConfig.phone}</p></div></a></div></div><div class="px-6 py-6 border-t border-gray-100 bg-gray-50/50 mt-auto"><div class="w-full space-y-2.5"><p class="font-bold text-gray-900 uppercase tracking-wider text-xs mb-3 text-center">Godziny otwarcia</p><div class="flex justify-between items-center text-sm text-gray-700 px-1 font-medium"><span>Pon. – Pt.:</span><span class="font-bold text-gray-900">8:00 – 16:00</span></div><div class="flex justify-between items-center text-sm text-gray-700 px-1 font-medium"><span>Sobota:</span><span class="font-bold text-red-600">Zamknięte</span></div><div class="flex justify-between items-center text-sm text-gray-700 px-1 font-medium"><span>Niedziela:</span><span class="font-bold text-red-600">Zamknięta</span></div></div></div></div>${renderScript($$result, "D:/ekolakpk/src/components/layout/MobileMenu.astro?astro&type=script&index=0&lang.ts")}`;
}, "D:/ekolakpk/src/components/layout/MobileMenu.astro", void 0);
//#endregion
//#region src/components/layout/Navbar.astro
createAstro("https://astro.build");
var $$Navbar = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Navbar;
	const currentPath = Astro.url.pathname;
	const isHomePage = currentPath === "/" || currentPath === "";
	const contentWidthClass = "mx-auto w-full max-w-lg lg:max-w-xl xl:max-w-2xl";
	return renderTemplate`${maybeRenderHead($$result)}<header class="sticky top-0 z-50 w-full border-b border-gray-200 bg-white shadow-sm transition-all duration-300 ease-in-out" id="site-header"><div class="mx-auto w-full max-w-[1440px] px-4 md:px-8">${isHomePage ? renderTemplate`<div class="relative w-full overflow-hidden"><!-- 1. Compact Navbar (Top of Homepage: Low height, shrunken logo, phone pastylka) --><div id="nav-compact" class="flex h-16 items-center justify-between gap-4 transition-all duration-300 ease-in-out"><div class="flex items-center shrink-0">${renderComponent($$result, "Logo", $$Logo, { "size": "header-compact" })}</div><!-- Hamburger (mobile) --><div class="flex items-center gap-4 lg:hidden"><div class="hidden sm:block">${renderComponent($$result, "HeaderActions", $$HeaderActions, { "compact": true })}</div><button id="open-mobile-menu" class="rounded-md p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary" aria-label="Otwórz menu"><svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"></path></svg></button></div><!-- Desktop Nav --><nav class="hidden lg:flex items-center justify-center gap-4 sm:gap-8" aria-label="Nawigacja główna">${homeNavLinks.map(({ label, href }) => {
		const isHomeLink = href === "/";
		const isPaintsLink = href === "/#farby-proszkowe";
		return renderTemplate`<a${addAttribute(href, "href")}${addAttribute(isHomeLink ? "home" : isPaintsLink ? "paints" : "other", "data-nav-link")}${addAttribute(["nav-link-item whitespace-nowrap text-xs font-semibold transition-colors lg:text-sm", isHomeLink ? "text-primary font-bold border-b-2 border-primary py-1" : "text-gray-600 hover:text-primary"], "class:list")}>${label}</a>`;
	})}</nav><div class="hidden lg:flex items-center shrink-0">${renderComponent($$result, "HeaderActions", $$HeaderActions, { "compact": true })}</div></div><!-- 2. Full Expanded Navbar with SearchBar (Scrolled to #farby-proszkowe) --><div id="nav-full" class="hidden lg:grid grid-cols-[auto_1fr_auto] grid-rows-[3.5rem_2.5rem] items-center gap-x-3 lg:gap-x-4 transition-all duration-300 ease-in-out"><div class="row-span-2 flex h-full items-center self-stretch py-1">${renderComponent($$result, "Logo", $$Logo, { "size": "header" })}</div><div class="flex h-14 min-w-0 items-center"><div${addAttribute(contentWidthClass, "class")}>${renderComponent($$result, "SearchBar", $$SearchBar, { "variant": "xkom" })}</div></div><div class="row-span-2 flex items-end self-stretch py-1">${renderComponent($$result, "HeaderActions", $$HeaderActions, {})}</div><div class="col-start-2 flex h-10 min-w-0 items-center"><div${addAttribute(contentWidthClass, "class")}><nav class="flex h-10 items-center justify-between gap-3 sm:gap-6" aria-label="Nawigacja główna">${homeNavLinks.map(({ label, href }) => {
		const isHomeLink = href === "/";
		const isPaintsLink = href === "/#farby-proszkowe";
		return renderTemplate`<a${addAttribute(href, "href")}${addAttribute(isHomeLink ? "home" : isPaintsLink ? "paints" : "other", "data-nav-link")}${addAttribute(["nav-link-item whitespace-nowrap text-xs font-semibold transition-colors lg:text-sm", isPaintsLink ? "text-primary font-bold border-b-2 border-primary py-1" : "text-gray-600 hover:text-primary"], "class:list")}>${label}</a>`;
	})}</nav></div></div></div></div>` : renderTemplate`<div class="flex lg:grid h-16 lg:h-auto items-center justify-between lg:grid-cols-[auto_1fr_auto] lg:grid-rows-[3.5rem_2.5rem] gap-x-3 lg:gap-x-4"><div class="lg:row-span-2 flex h-full items-center self-stretch py-1">${renderComponent($$result, "Logo", $$Logo, {
		"size": "header",
		"class": "hidden lg:flex"
	})}${renderComponent($$result, "Logo", $$Logo, {
		"size": "header-compact",
		"class": "lg:hidden"
	})}</div><!-- Hamburger (mobile) --><div class="flex items-center lg:hidden"><button id="open-mobile-menu" class="rounded-md p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary" aria-label="Otwórz menu"><svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"></path></svg></button></div><div class="hidden lg:flex h-14 min-w-0 items-center"><div${addAttribute(contentWidthClass, "class")}>${renderComponent($$result, "SearchBar", $$SearchBar, { "variant": "xkom" })}</div></div><div class="hidden lg:flex row-span-2 items-end self-stretch py-1">${renderComponent($$result, "HeaderActions", $$HeaderActions, {})}</div><div class="hidden lg:flex col-start-2 h-10 min-w-0 items-center"><div${addAttribute(contentWidthClass, "class")}><nav class="flex h-10 items-center justify-between gap-3 sm:gap-6" aria-label="Nawigacja główna">${homeNavLinks.map(({ label, href }) => {
		const isActive = isNavLinkActive(currentPath, href);
		return renderTemplate`<a${addAttribute(href, "href")}${addAttribute(["whitespace-nowrap text-xs font-semibold transition-colors lg:text-sm", isActive ? "text-primary font-bold border-b-2 border-primary py-1" : "text-gray-600 hover:text-primary"], "class:list")}${addAttribute(isActive ? "page" : void 0, "aria-current")}>${label}</a>`;
	})}</nav></div></div></div>`}</div></header>${renderComponent($$result, "MobileMenu", $$MobileMenu, {})}${renderScript($$result, "D:/ekolakpk/src/components/layout/Navbar.astro?astro&type=script&index=0&lang.ts")}`;
}, "D:/ekolakpk/src/components/layout/Navbar.astro", void 0);
//#endregion
//#region src/components/layout/Footer.astro
var $$Footer = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<footer class="bg-slate-900 text-slate-400 text-sm"><div class="mx-auto w-full max-w-[1440px] px-4 py-14 md:px-8"><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10"><!-- Brand --><div>${renderComponent($$result, "BrandLogo", $$BrandLogo, {
		"showTagline": true,
		"taglineClass": "text-slate-400",
		"class": "mb-5"
	})}<p class="text-xs leading-relaxed text-slate-500 mb-5">Profesjonalne farby proszkowe dla przemysłu i budownictwa. Dystrybucja hurtowa i detaliczna. Doradztwo techniczne gratis.</p><div class="flex gap-3">${[
		"facebook",
		"linkedin",
		"youtube"
	].map((s) => renderTemplate`<a href="#"${addAttribute(s, "aria-label")} class="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-500 hover:bg-secondary hover:text-white transition-colors text-[10px] font-bold uppercase">${s[0]}</a>`)}</div></div><!-- Link columns -->${footerLinks.map(({ heading, links }) => renderTemplate`<div><h4 class="text-xs font-bold uppercase tracking-widest text-slate-300 mb-4">${heading}</h4><ul class="space-y-2">${links.map(({ label, href }) => renderTemplate`<li><a${addAttribute(href, "href")} class="text-xs text-slate-500 hover:text-white transition-colors">${label}</a></li>`)}</ul></div>`)}</div><div class="mt-12 border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600"><p>© 2026 EKOLAK Sp. z o.o. Wszelkie prawa zastrzeżone.</p><div class="flex gap-1 flex-wrap justify-center">${[
		"RAL Classic",
		"ISO 9001",
		"REACH",
		"Qualicoat"
	].map((tag) => renderTemplate`<span class="rounded-full border border-slate-700 px-2.5 py-0.5 text-[10px]">${tag}</span>`)}</div></div></div></footer>`;
}, "D:/ekolakpk/src/components/layout/Footer.astro", void 0);
//#endregion
//#region src/layouts/Layout.astro
createAstro("https://astro.build");
var $$Layout = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Layout;
	const { title = "EKOLAK – Farby Proszkowe", hideNavbar = false, hideFooter = false } = Astro.props;
	return renderTemplate`<html lang="pl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><meta name="generator"${addAttribute(Astro.generator, "content")}><title>${title}</title>${renderHead($$result)}</head><body class="bg-gray-100 text-sm text-gray-700 antialiased">${!hideNavbar && renderTemplate`${renderComponent($$result, "Navbar", $$Navbar, {})}`}${renderSlot($$result, $$slots["default"])}${!hideFooter && renderTemplate`${renderComponent($$result, "Footer", $$Footer, {})}`}</body></html>`;
}, "D:/ekolakpk/src/layouts/Layout.astro", void 0);
//#endregion
export { routes as a, products as i, $$SearchBar as n, $$Logo as o, getProductHref as r, $$Layout as t };
