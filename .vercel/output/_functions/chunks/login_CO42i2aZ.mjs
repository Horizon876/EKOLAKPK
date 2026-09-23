import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
//#region src/pages/api/login.ts
var login_exports = /* @__PURE__ */ __exportAll({ POST: () => POST });
var POST = async ({ request, cookies }) => {
	try {
		const text = await request.text();
		let body = {};
		if (text) try {
			body = JSON.parse(text);
		} catch (err) {
			console.error("Invalid JSON body:", text);
		}
		if (body.password === "admin123") {
			cookies.set("admin_session", "authenticated", {
				path: "/",
				httpOnly: true,
				secure: true,
				maxAge: 3600 * 24 * 7
			});
			return new Response(JSON.stringify({ success: true }), {
				status: 200,
				headers: { "Content-Type": "application/json" }
			});
		} else return new Response(JSON.stringify({
			success: false,
			error: "Nieprawidłowe hasło. Spróbuj ponownie."
		}), {
			status: 401,
			headers: { "Content-Type": "application/json" }
		});
	} catch (e) {
		console.error("Login API error:", e);
		return new Response(JSON.stringify({
			success: false,
			error: `Błąd: ${e.message || String(e)}`
		}), {
			status: 500,
			headers: { "Content-Type": "application/json" }
		});
	}
};
//#endregion
//#region \0virtual:astro:page:src/pages/api/login@_@ts
var page = () => login_exports;
//#endregion
export { page };
