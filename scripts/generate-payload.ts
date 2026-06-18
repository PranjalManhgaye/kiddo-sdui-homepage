// Writes homepage-payload.json from the builder — run: npx tsx scripts/generate-payload.ts
import { writeFileSync } from 'fs';
import { join } from 'path';
import { buildHomepagePayload } from '../src/data/payloadBuilder';

const payload = buildHomepagePayload();

// Corrupt node missing id — safeParse strips this before render
(payload.blocks as Array<Record<string, unknown>>).push({
  type: 'BANNER_HERO',
  data: { title: 'corrupt' },
});

const out = join(__dirname, '../src/data/homepage-payload.json');
writeFileSync(out, JSON.stringify(payload, null, 2));
console.log(`Wrote ${out} with ${payload.blocks.length} blocks`);
