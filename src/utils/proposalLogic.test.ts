import test from 'node:test';
import assert from 'node:assert/strict';
import { GROWTH_STATIONS, PACKAGE_DETAILS } from '../data/proposalData';
import {
  filterGrowthStations,
  getAdjacentStationId,
  getMonthlyDeliverableTotals,
  validateConsultationForm,
  calculateScratchRevealPercent,
  shouldRevealScratchOffer,
} from './proposalLogic';
import { resolveAssetUrl } from './assetUrl';

test('filterGrowthStations returns all 6 stations for All and filters accurately by classification', () => {
  assert.equal(filterGrowthStations(GROWTH_STATIONS, 'All').length, 6);
  const creative = filterGrowthStations(GROWTH_STATIONS, 'Content & Creative');
  assert.equal(creative.length, 3);
  assert.ok(creative.every((s) => s.classification === 'Content & Creative'));
});

test('getAdjacentStationId wraps cleanly forward and backward', () => {
  const first = GROWTH_STATIONS[0].id;
  const last = GROWTH_STATIONS[GROWTH_STATIONS.length - 1].id;
  assert.equal(getAdjacentStationId(GROWTH_STATIONS, last, 'next'), first);
  assert.equal(getAdjacentStationId(GROWTH_STATIONS, first, 'prev'), last);
  assert.equal(getAdjacentStationId(GROWTH_STATIONS, 'missing', 'next'), first);
});

test('getMonthlyDeliverableTotals matches 12 reels, 8 static/carousel posts, and flat PKR 350,000 package', () => {
  const totals = getMonthlyDeliverableTotals();
  assert.equal(totals.reels, 12);
  assert.equal(totals.staticAndCarousel, 8);
  assert.equal(totals.totalAssets, 20);
  assert.equal(totals.growthLayers, 6);
  assert.equal(PACKAGE_DETAILS.priceDisplay, 'PKR 350,000');
});

test('validateConsultationForm rejects empty name or short phone and accepts valid submission', () => {
  const invalid = validateConsultationForm({
    fullName: 'A',
    roleOrCompany: 'Founder',
    phoneOrWhatsapp: '123',
    preferredFocus: 'Full Growth Retainer (PKR 350,000)',
    notes: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.phoneOrWhatsapp);

  const valid = validateConsultationForm({
    fullName: 'Hamza Tariq',
    roleOrCompany: 'AHS House of Bespoke',
    phoneOrWhatsapp: '+92 307 2755777',
    preferredFocus: 'Full Growth Retainer (PKR 350,000)',
    notes: 'Phase 8 atelier consultation',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('calculateScratchRevealPercent and shouldRevealScratchOffer work accurately', () => {
  assert.equal(calculateScratchRevealPercent(0, 100), 0);
  assert.equal(calculateScratchRevealPercent(40, 100), 40);
  assert.equal(shouldRevealScratchOffer(39), false);
  assert.equal(shouldRevealScratchOffer(40), true);
});

test('resolveAssetUrl handles root domain and GitHub Pages subpath bases cleanly', () => {
  assert.equal(
    resolveAssetUrl('/assets/logos/ahs-dark.png', '/'),
    '/assets/logos/ahs-dark.png',
  );
  assert.equal(
    resolveAssetUrl('assets/logos/ahs-dark.png', '/AHS-Proposal/'),
    '/AHS-Proposal/assets/logos/ahs-dark.png',
  );
});
