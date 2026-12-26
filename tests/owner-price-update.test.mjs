import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { cataloguePrices, metadataPriceLeads } from '../lib/seo-planning/metadata-price-review.mjs';

const source = readFileSync('data/pricing/pricing.ts', 'utf8');
const catalogue = cataloguePrices(source);
const expected = {
  'plumbing-callout': 120, 'plumbing-pipe-leak-visible': 280, 'plumbing-hidden-leak': 550, 'plumbing-tap-replacement': 250,
  'plumbing-toilet-repair': 350, 'plumbing-drain-unblock': 750, 'plumbing-water-heater-install': 220,
  'waterproofing-bathroom-hack': 2200, 'waterproofing-pu-injection': 250, 'waterproofing-flat-roof': 9,
  'waterproofing-balcony': 1200, 'waterproofing-wall-seepage': 8, 'tiling-floor-ceramic': 12, 'tiling-porcelain': 14,
  'tiling-bathroom-complete': 2700, 'tiling-repair': 280, 'tiling-hacking': 5, 'painting-interior': 2,
  'painting-exterior': 3, 'painting-full-house': 2500, 'painting-touchup-repair': 350, 'electrical-socket-add': 120,
  'electrical-light-point': 120, 'electrical-fan-install': 120, 'electrical-db-box': 1200, 'electrical-full-wiring': 20000,
  'electrical-troubleshoot': 450, 'flooring-spc': 8, 'flooring-vinyl': 7, 'flooring-laminate': 10,
  'flooring-hacking': 7, 'flooring-repair': 280, 'ceiling-flat': 5, 'ceiling-lbox': 17, 'partition-drywall': 8,
  'ceiling-repair': 800, 'welding-grille-window': 12, 'welding-gate': 18, 'welding-repair': 350,
  'welding-railing': 80, 'welding-awning': 20, 'renovation-minor': 20, 'renovation-mid': 70,
  'renovation-kitchen': 9000, 'renovation-bathroom-full': 9000, 'renovation-extension': 180,
  'handyman-hourly': 80, 'handyman-door': 280, 'handyman-mounting': 380, 'handyman-grout-silicone': 280, 'handyman-small-repair': 280,
};
test('owner-entered starting prices are represented in the catalogue', () => {
  assert.equal(catalogue.size, Object.keys(expected).length);
  for (const [id, value] of Object.entries(expected)) assert.equal(catalogue.get(id)?.startingPrice, value, id);
  assert.equal(catalogue.get('waterproofing-pu-injection')?.unit, 'per_injection');
});
test('old ranges preserved in the snapshot are not exported as current prices', () => {
  const historic = JSON.parse(readFileSync('data/seo-planning/price-history/catalogue-before-owner-update.json', 'utf8'));
  assert.equal(historic.length, 51);
  assert.equal(historic.find(row => row.id === 'waterproofing-pu-injection').priceRange.min, 350);
  assert.doesNotMatch(source, /\bpriceRange\s*:/);
});
test('literal subservice metadata starting-price leads match their linked catalogue row', () => {
  for (const file of readdirSync('data/sub-services/content').filter(file => file.endsWith('.ts'))) {
    const path = `data/sub-services/content/${file}`;
    for (const lead of metadataPriceLeads(readFileSync(path, 'utf8'), path, catalogue)) assert.equal(lead.differs, false, `${path} ${lead.slug} ${lead.language}`);
  }
});
