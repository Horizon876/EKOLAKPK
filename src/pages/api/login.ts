import type { APIRoute } from 'astro';

export const POST: APIRoute = async ({ request, cookies }) => {
  try {
    const text = await request.text();
    let body: any = {};
    if (text) {
      try {
        body = JSON.parse(text);
      } catch (err) {
        console.error("Invalid JSON body:", text);
      }
    }
    const password = body.password;
    const expectedPassword = import.meta.env.ADMIN_PASSWORD || "admin123";

    if (password === expectedPassword) {
      cookies.set("admin_session", "authenticated", {
        path: "/",
        httpOnly: true,
        secure: import.meta.env.PROD,
        maxAge: 60 * 60 * 24 * 7 // 1 week
      });
      return new Response(JSON.stringify({ success: true }), { 
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    } else {
      return new Response(
        JSON.stringify({ success: false, error: "Nieprawidłowe hasło. Spróbuj ponownie." }), 
        { status: 401, headers: { 'Content-Type': 'application/json' } }
      );
    }
  } catch (e: any) {
    console.error("Login API error:", e);
    return new Response(
      JSON.stringify({ success: false, error: `Błąd: ${e.message || String(e)}` }), 
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
