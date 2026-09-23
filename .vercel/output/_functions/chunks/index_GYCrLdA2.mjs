import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { C as createComponent, a as renderComponent, d as renderTemplate, f as maybeRenderHead, n as renderScript } from "./server_aiZN6gX_.mjs";
import "./compiler_S03YTfN1.mjs";
import { n as products, t as db } from "./db_GlEig6-r.mjs";
import { n as $$SearchBar, t as $$Layout } from "./Layout_CykQUPIP.mjs";
//#region src/components/home/Hero.astro
var $$Hero = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<section class="relative overflow-hidden border-b border-gray-200 bg-white"><!-- Full-Width Stretched Logo Background Pattern --><div class="pointer-events-none absolute inset-0 overflow-hidden select-none" aria-hidden="true"><svg viewBox="0 0 44 44" preserveAspectRatio="none" class="h-full w-full block opacity-25 filter contrast-105"><polygon fill="#1b7d34" points="0,0 44,0 44,44"></polygon><polygon fill="#1a8ba1" points="0,0 0,44 44,44"></polygon></svg><!-- Smooth fade transition over center text area --><div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/85 via-50% to-transparent"></div></div><div class="relative z-10 mx-auto w-full max-w-[1440px] px-4 py-8 text-center sm:py-12 md:px-8 lg:py-16"><div class="mx-auto max-w-3xl"><h1 class="text-3xl font-black leading-tight sm:text-4xl md:text-5xl lg:text-6xl lg:leading-[1.1]"><span class="text-primary">Sprzedaż wysokiej jakości </span><span class="text-secondary">farb proszkowych</span></h1><p class="mt-4 text-sm sm:text-base font-medium leading-relaxed text-gray-700 lg:text-lg lg:mt-5">Hurtowa i detaliczna sprzedaż farb proszkowych dostępnych od ręki z szybką dostawą na terenie całego kraju.</p></div><div class="mx-auto mt-8 w-full max-w-2xl">${renderComponent($$result, "SearchBar", $$SearchBar, { "variant": "hero" })}</div></div></section>`;
}, "D:/ekolakpk/src/components/home/Hero.astro", void 0);
//#endregion
//#region src/components/home/PaintGrid.astro
var $$PaintGrid = createComponent(async ($$result, $$props, $$slots) => {
	const products$1 = await db.select().from(products);
	return renderTemplate`${maybeRenderHead($$result)}<section class="w-full bg-gray-100 py-8 lg:py-12 scroll-mt-10 md:scroll-mt-12" id="farby-proszkowe"><div class="mx-auto w-full max-w-[1440px] px-4 md:px-8"><div class="grid grid-cols-1 min-[400px]:grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">${products$1.map((product) => renderTemplate`<article class="flex flex-col justify-between border border-gray-200 bg-white p-4 shadow-sm h-full min-h-[150px]"><div><div class="flex items-center justify-between pb-2 mb-2 border-b border-gray-100 text-xs"><span class="font-bold text-gray-500 uppercase tracking-wide text-[11px]">${product.company || "EKOLAK"}</span><span class="font-semibold text-gray-700 bg-gray-100 px-2 py-0.5 text-[11px]">${product.weight}</span></div><h3 class="text-sm font-bold text-gray-900 line-clamp-2 leading-snug min-h-[2.5rem]">${product.name}</h3></div><div class="mt-3 pt-2 border-t border-gray-100 flex items-center justify-between"><span class="text-[11px] font-medium text-gray-400 uppercase tracking-wider">RAL</span><span class="text-xs font-bold text-gray-900 bg-gray-50 px-2.5 py-1 border border-gray-200">${product.ral}</span></div></article>`)}</div></div></section>${renderScript($$result, "D:/ekolakpk/src/components/home/PaintGrid.astro?astro&type=script&index=0&lang.ts")}`;
}, "D:/ekolakpk/src/components/home/PaintGrid.astro", void 0);
//#endregion
//#region src/pages/index.astro
var pages_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => ""
});
var $$Index = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "EKOLAK – Farby Proszkowe | Hurtownia i Sklep" }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<main class="bg-gray-100 min-h-screen"><!-- Clean Hero Section -->${renderComponent($$result, "Hero", $$Hero, {})}<!-- Paint Grid List Section -->${renderComponent($$result, "PaintGrid", $$PaintGrid, {})}</main>` })}`;
}, "D:/ekolakpk/src/pages/index.astro", void 0);
var $$file = "D:/ekolakpk/src/pages/index.astro";
//#endregion
//#region \0virtual:astro:page:src/pages/index@_@astro
var page = () => pages_exports;
//#endregion
export { page };
