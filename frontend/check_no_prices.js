// No-fake-prices guard - part of `npm run build`, so it runs on every deploy.
// SITE RULE: never publish prices, stock, offers or ratings in structured data
// (JSON-LD), page text or the JS bundles. Fails the build if any built file contains them.
// Do not weaken or remove this check. See CLAUDE.md -> "No fake prices".
import fs from 'fs';
import path from 'path';
import process from 'process';

const BANNED = /"@type":\s*"(Offer|AggregateOffer|AggregateRating|Review)"|"(priceRange|lowPrice|highPrice|price|offerCount|availability|ratingValue|reviewCount)":/;
// Unit prices such as "₹115–140/kg", "Rs 250 per piece" or "USD 9/kg"; thresholds like "above Rs 50,000" don't match
const PRICE = /(?:₹|\bRs\.?|\bINR|US\$|\bUSD|\$)\s?\d[\d,.]*(?:\s?[–-]\s?(?:₹|\bRs\.?|\bINR|US\$|\bUSD|\$)?\s?\d[\d,.]*)?\s?(?:\/|per\s)\s?(?:kg|kilo|piece|pcs|pc|nos|unit|tonne|ton|mt)\b/i;
for (const [s, want] of [['₹115–140/kg', true], ['Rs 250 per piece', true], ['USD 9/kg', true], ['e-way bill above Rs 50,000', false], ['about Rs 1 lakh crore', false], ['24 hours 5 per unit', false]]) {
  if (PRICE.test(s) !== want) throw new Error(`price pattern self-test failed on "${s}"`);
}
const bad = [];
const priced = [];
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full);
    else if (/\.(html|js)$/.test(e.name)) {
      const html = fs.readFileSync(full, 'utf8');
      const m = html.match(PRICE);
      if (m) priced.push(`${path.relative('dist', full)} ("${m[0]}")`);
      if (!e.name.endsWith('.html')) continue;
      for (const [, json] of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
        if (BANNED.test(json)) { bad.push(path.relative('dist', full)); break; }
      }
    }
  }
};
walk(path.resolve('dist'));
if (bad.length) {
  console.error(`\n✗ No-fake-prices check FAILED: price/stock/offer/rating schema on ${bad.length} page(s): ${bad.slice(0, 10).join(', ')}\n  See CLAUDE.md -> "No fake prices".`);
  process.exit(1);
}
if (priced.length) {
  console.error(`\n✗ No-fake-prices check FAILED: unit prices in ${priced.length} built file(s): ${priced.slice(0, 10).join(', ')}\n  See CLAUDE.md -> "No fake prices".`);
  process.exit(1);
}
console.log('✓ No fake prices: no price, stock, offer or rating schema, and no unit prices in page text or JS');
