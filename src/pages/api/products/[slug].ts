import type { APIRoute } from 'astro';
import { db } from '../../../db';
import { products } from '../../../db/schema';
import { eq } from 'drizzle-orm';

export const PUT: APIRoute = async ({ params, request }) => {
  try {
    const slug = params.slug;
    if (!slug) {
      return new Response(JSON.stringify({ error: 'Missing slug' }), { status: 400 });
    }
    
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
      company: body.company,
    }).where(eq(products.slug, slug)).returning();
    
    return new Response(JSON.stringify(result[0]), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
};

export const DELETE: APIRoute = async ({ params }) => {
  try {
    const slug = params.slug;
    if (!slug) {
      return new Response(JSON.stringify({ error: 'Missing slug' }), { status: 400 });
    }
    
    await db.delete(products).where(eq(products.slug, slug));
    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
};
