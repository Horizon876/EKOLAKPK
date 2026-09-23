import fs from 'fs';
import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as dotenv from 'dotenv';
dotenv.config();

import * as schema from './src/db/schema.js';
import { eq } from 'drizzle-orm';
const { products } = schema;

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle(sql, { schema });

async function run() {
  const fileContent = fs.readFileSync('paints_list.txt', 'utf-8');
  
  // Clean file first, find the start line
  const lines = fileContent.split('\n');
  let dataLines: string[] = [];
  let foundStart = false;
  for (const line of lines) {
    if (line.includes('Firma') && line.includes('Nazwa')) {
      foundStart = true;
      continue;
    }
    if (
      line.includes('<USER_REQUEST>') ||
      line.includes('</USER_REQUEST>') ||
      line.includes('<ADDITIONAL_METADATA>') ||
      line.includes('<USER_SETTINGS_CHANGE>') ||
      line.includes('The user') ||
      line.includes('Active Document') ||
      line.includes('Cursor is on line') ||
      line.includes('Other open documents') ||
      line.includes('Musisz dodać')
    ) {
      continue;
    }
    if (foundStart && line.trim() && !line.includes('————')) {
      dataLines.push(line.replace('\r', ''));
    }
  }

  console.log(`Found ${dataLines.length} paints to import.`);
  
  const toInsert = dataLines.map((line, i) => {
    const parts = line.split('\t');
    const company = parts[0]?.trim() || '';
    const name = parts[1]?.trim() || '';
    const ral = parts[2]?.trim() || '-';
    const weight = parts[3]?.trim() || '';
    
    // Sometimes there are extra empty tabs. 
    // Let's get the last non-empty part as location if it's after index 3
    let location = '';
    for (let j = 4; j < parts.length; j++) {
      if (parts[j]?.trim()) {
        location = parts[j].trim();
        break;
      }
    }
    
    let slug = `${company}-${name}-${ral}-${i}`
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');

    return {
      slug: slug.substring(0, 255),
      company: company.substring(0, 255),
      name: name.substring(0, 255),
      ral: ral.substring(0, 50),
      weight: weight.substring(0, 50),
      ralName: company.substring(0, 255),
      finish: '-',
      price: '-',
      category: 'poliestrowe',
      swatch: '#CCCCCC',
      location: location ? location.substring(0, 255) : null
    };
  });
  
  console.log('Sample to insert:', toInsert[0]);
  
  console.log('Clearing old products...');
  try {
    await db.delete(products);
    console.log('Old products cleared.');
    
    console.log('Inserting new products...');
    await db.insert(products).values(toInsert);
    console.log('Insertion complete.');
  } catch(e) {
    console.error('Error during db operations:', e);
  }
}

run().then(() => process.exit(0));
