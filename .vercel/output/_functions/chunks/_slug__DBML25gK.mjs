import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { C as createComponent, S as createAstro, a as renderComponent, d as renderTemplate, f as maybeRenderHead, m as addAttribute } from "./server_aiZN6gX_.mjs";
import "./compiler_S03YTfN1.mjs";
import { n as products, t as db } from "./db_GlEig6-r.mjs";
import { a as routes, t as $$Layout } from "./Layout_CykQUPIP.mjs";
import { eq } from "drizzle-orm";
//#region src/components/ui/PagePlaceholder.astro
createAstro("https://astro.build");
var $$PagePlaceholder = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$PagePlaceholder;
	const { title, description } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<main class="mx-auto w-full max-w-[1440px] px-4 py-16 md:px-8"><div class="max-w-2xl"><h1 class="text-3xl font-extrabold text-gray-900">${title}</h1>${description && renderTemplate`<p class="mt-3 text-base leading-relaxed text-gray-500">${description}</p>`}<p class="mt-8 rounded-xl border border-dashed border-gray-200 bg-gray-50 px-6 py-8 text-sm text-gray-400">Treść strony w przygotowaniu.</p></div></main>`;
}, "D:/ekolakpk/src/components/ui/PagePlaceholder.astro", void 0);
//#endregion
//#region src/pages/produkty/[slug].astro
var _slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Slug,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Slug = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Slug;
	const { slug } = Astro.params;
	const product = (await db.select().from(products).where(eq(products.slug, slug)))[0];
	if (!product) return Astro.redirect("/404");
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": `${product.ral} ${product.ralName} – EKOLAK` }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "PagePlaceholder", $$PagePlaceholder, {
		"title": product.name,
		"description": `${product.ral} · ${product.ralName} · ${product.finish} · ${product.weight} · ${product.price} zł`
	})}${maybeRenderHead($$result)}<div class="mx-auto w-full max-w-[1440px] px-4 pb-16 md:px-8"><a${addAttribute(routes.farbyProszkowe, "href")} class="text-sm font-medium text-primary hover:underline">← Wróć do produktów</a></div>` })}`;
}, "D:/ekolakpk/src/pages/produkty/[slug].astro", void 0);
var $$file = "D:/ekolakpk/src/pages/produkty/[slug].astro";
var $$url = "/produkty/[slug]";
//#endregion
//#region \0virtual:astro:page:src/pages/produkty/[slug]@_@astro
var page = () => _slug__exports;
//#endregion
export { page };
