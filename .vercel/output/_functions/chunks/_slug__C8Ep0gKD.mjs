import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { n as products, t as db } from "./db_GlEig6-r.mjs";
import { eq } from "drizzle-orm";
//#region src/pages/api/products/[slug].ts
var _slug__exports = /* @__PURE__ */ __exportAll({
	DELETE: () => DELETE,
	PUT: () => PUT
});
var PUT = async ({ params, request }) => {
	try {
		const slug = params.slug;
		if (!slug) return new Response(JSON.stringify({ error: "Missing slug" }), { status: 400 });
		const body = await request.json();
		const result = await db.update(products).set({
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
		}).where(eq(products.slug, slug)).returning();
		return new Response(JSON.stringify(result[0]), {
			status: 200,
			headers: { "Content-Type": "application/json" }
		});
	} catch (error) {
		return new Response(JSON.stringify({ error: error.message }), { status: 500 });
	}
};
var DELETE = async ({ params }) => {
	try {
		const slug = params.slug;
		if (!slug) return new Response(JSON.stringify({ error: "Missing slug" }), { status: 400 });
		await db.delete(products).where(eq(products.slug, slug));
		return new Response(JSON.stringify({ success: true }), {
			status: 200,
			headers: { "Content-Type": "application/json" }
		});
	} catch (error) {
		return new Response(JSON.stringify({ error: error.message }), { status: 500 });
	}
};
//#endregion
//#region \0virtual:astro:page:src/pages/api/products/[slug]@_@ts
var page = () => _slug__exports;
//#endregion
export { page };
