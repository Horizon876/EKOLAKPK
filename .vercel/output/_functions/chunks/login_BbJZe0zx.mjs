import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { C as createComponent, S as createAstro, d as renderTemplate, n as renderScript, p as renderHead } from "./server_aiZN6gX_.mjs";
import "./compiler_S03YTfN1.mjs";
/* empty css                 */
//#region src/pages/magazyn/login.astro
var login_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Login,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Login = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Login;
	let successMessage = "";
	if (Astro.url.searchParams.has("logout") || Astro.url.searchParams.get("action") === "clear") {
		Astro.cookies.delete("admin_session", { path: "/" });
		successMessage = "Sesja została pomyślnie wyczyszczona.";
	}
	const session = Astro.cookies.get("admin_session");
	if (session && session.value === "authenticated" && !Astro.url.searchParams.has("logout")) return Astro.redirect("/magazyn");
	return renderTemplate`<html lang="pl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Logowanie do panelu</title>${renderHead($$result)}</head><body class="bg-gray-50 text-gray-900 min-h-screen"><div class="min-h-screen flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8"><div class="max-w-md w-full space-y-6 bg-white p-8 rounded-xl shadow-lg border border-gray-100"><div><h2 class="text-center text-2xl font-extrabold text-gray-900">Zaloguj się do Magazynu</h2></div><div id="errorBox" class="hidden bg-red-50 border-l-4 border-red-400 p-4 rounded text-sm text-red-700"><p id="errorText">Nieprawidłowe hasło. Spróbuj ponownie.</p></div>${successMessage && renderTemplate`<div class="bg-green-50 border-l-4 border-green-400 p-4 rounded text-sm text-green-700">${successMessage}</div>`}<form id="loginForm" class="mt-4 space-y-5"><div><label for="password" class="block text-sm font-medium text-gray-700 mb-1">Hasło dostępowe</label><input id="password" name="password" type="password" required class="appearance-none rounded-lg relative block w-full px-3 py-2.5 border border-gray-300 placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent sm:text-sm" placeholder="Wprowadź hasło"></div><div><button id="submitBtn" type="submit" class="w-full flex justify-center py-2.5 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors shadow-sm disabled:opacity-50">Zaloguj</button></div></form><div class="pt-4 border-t border-gray-100 text-center"><a href="/magazyn/login?logout=true" class="inline-flex items-center gap-1 text-xs text-gray-500 hover:text-red-600 transition-colors py-1 px-2 rounded hover:bg-gray-50" title="Wyczyść zapisane ciasteczko sesji"><svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>Wyczyść sesję</a></div></div></div>${renderScript($$result, "D:/ekolakpk/src/pages/magazyn/login.astro?astro&type=script&index=0&lang.ts")}</body></html>`;
}, "D:/ekolakpk/src/pages/magazyn/login.astro", void 0);
var $$file = "D:/ekolakpk/src/pages/magazyn/login.astro";
var $$url = "/magazyn/login";
//#endregion
//#region \0virtual:astro:page:src/pages/magazyn/login@_@astro
var page = () => login_exports;
//#endregion
export { page };
