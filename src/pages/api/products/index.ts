import type { APIRoute } from 'astro';
import { db } from '../../../db';
import { products } from '../../../db/schema';

export const GET: APIRoute = async () => {
  try {
    const allProducts = await db.select().from(products);
    return new Response(JSON.stringify(allProducts), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
};

export const POST: APIRoute = async ({ request }) => {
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
      company: body.company,
    }).returning();
    
    return new Response(JSON.stringify(result[0]), {
      status: 201,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
};
