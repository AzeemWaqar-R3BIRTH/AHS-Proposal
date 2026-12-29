import test from 'node:test';
import assert from 'node:assert/strict';
import { GROWTH_STATIONS, COMMERCIAL_ADDONS } from '../data/proposalData';
import {
  filterGrowthStations,
  getAdjacentStationId,
  toggleScopeAddOn,
  summarizeScopeSelection,
  validateConsultationForm,
} from './proposalLogic';
import { resolveAssetUrl } from './assetUrl';

test('filterGrowthStations returns all 8 stations for All and filters accurately by classification', () => {
  assert.equal(filterGrowthStations(GROWTH_STATIONS, 'All').length, 8);
  const creative = filterGrowthStations(GROWTH_STATIONS, 'Content & Creative');
  assert.equal(creative.length, 3);
  assert.ok(creative.every((s) => s.classification === 'Content & Creative'));
});

test('getAdjacentStationId wraps cleanly forward and backward', () => {
  const first = GROWTH_STATIONS[0].id;
  const last = GROWTH_STATIONS[GROWTH_STATIONS.length - 1].id;
  assert.equal(getAdjacentStationId(GROWTH_STATIONS, last, 'next'), first);
  assert.equal(getAdjacentStationId(GROWTH_STATIONS, first, 'prev'), last);
  assert.equal(getAdjacentStationId(GROWTH_STATIONS, 'missing-id', 'next'), first);
});

test('toggleScopeAddOn adds and removes add-ons cleanly and summarizeScopeSelection calculates totals', () => {
  const firstId = COMMERCIAL_ADDONS[0].id;
  const added = toggleScopeAddOn([], firstId);
  assert.deepEqual(added, [firstId]);

  const summary = summarizeScopeSelection(added);
  assert.equal(summary.coreCount, 8);
  assert.equal(summary.selectedAddOns.length, 1);
  assert.equal(summary.totalWorkstreams, 9);

  const removed = toggleScopeAddOn(added, firstId);
  assert.deepEqual(removed, []);
});

test('validateConsultationForm rejects empty name or short phone and accepts valid submission', () => {
  const invalid = validateConsultationForm({
    fullName: 'A',
    roleOrCompany: 'Founder',
    phoneOrWhatsapp: '123',
    preferredFocus: 'Full 8-Layer Partnership',
    notes: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.phoneOrWhatsapp);

  const valid = validateConsultationForm({
    fullName: 'Hamza Tariq',
    roleOrCompany: 'AHS - House of Bespoke',
    phoneOrWhatsapp: '+92 307 2755777',
    preferredFocus: 'Full 8-Layer Partnership',
    notes: 'Phase 8 atelier consultation',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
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
  assert.equal(
    resolveAssetUrl('/src/assets/images/hero.jpg', '/AHS-Proposal'),
    '/AHS-Proposal/src/assets/images/hero.jpg',
  );
});
