import { db } from './index';
import { products } from './schema';
import { products as initialProducts } from '../data/products';

async function main() {
  console.log('Starting seed...');
  for (const product of initialProducts) {
    try {
      await db.insert(products).values({
        slug: product.slug,
        name: product.name,
        ral: product.ral,
        ralName: product.ralName,
        finish: product.finish,
        weight: product.weight,
        price: product.price,
        oldPrice: product.oldPrice,
        badge: product.badge,
        badgeColor: product.badgeColor,
        swatch: product.swatch,
        category: product.category,
      });
      console.log(`Inserted ${product.slug}`);
    } catch (e) {
      console.error(`Error inserting ${product.slug}:`, e);
    }
  }
  console.log('Seed completed.');
  process.exit(0);
}

main();
