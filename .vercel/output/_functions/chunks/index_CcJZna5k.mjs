import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { n as products, t as db } from "./db_GlEig6-r.mjs";
//#region src/pages/api/products/index.ts
var products_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	POST: () => POST
});
var GET = async () => {
	try {
		const allProducts = await db.select().from(products);
		return new Response(JSON.stringify(allProducts), {
			status: 200,
			headers: { "Content-Type": "application/json" }
		});
	} catch (error) {
		return new Response(JSON.stringify({ error: error.message }), { status: 500 });
	}
};
var POST = async ({ request }) => {
	try {
		const body = await request.json();
		const result = await db.insert(products).values({
			slug: body.slug,
			name: body.name,
			ral: body.ral,
			ralName: body.ralName,
			finish: body.finish,
			weight: body.weight,
			price: body.price,
			oldPrice: body.oldPrice,
			badge: body.badge,
			badgeColor: body.badgeColor,
			swatch: body.swatch,
			category: body.category,
			location: body.location,
			company: body.company
		}).returning();
		return new Response(JSON.stringify(result[0]), {
			status: 201,
			headers: { "Content-Type": "application/json" }
		});
	} catch (error) {
		return new Response(JSON.stringify({ error: error.message }), { status: 500 });
	}
};
//#endregion
//#region \0virtual:astro:page:src/pages/api/products/index@_@ts
var page = () => products_exports;
//#endregion
export { page };
