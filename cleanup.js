import dotenv from 'dotenv';
dotenv.config();
import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL);

async function run() {
  try {
    const res = await sql`SELECT count(*) FROM products`;
    console.log('Total rows:', res[0].count);
  } catch (err) {
    console.error(err);
  }
}

run();
