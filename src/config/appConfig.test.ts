import test from 'node:test';
import assert from 'node:assert/strict';
import {
  APP_CONFIG,
  formatItalianReleaseDate,
  getFormattedReleaseDate,
  incrementVersion,
} from './appConfig';

test('APP_CONFIG è alla versione 1.1 con passo 0.1', () => {
  assert.equal(APP_CONFIG.version, '1.1');
  assert.equal(APP_CONFIG.versionStep, 0.1);
  assert.equal(APP_CONFIG.appName, 'home');
  assert.equal(APP_CONFIG.githubProfileUrl, 'https://github.com/ancucchi');
  assert.equal(APP_CONFIG.githubRepoUrl, 'https://github.com/ancucchi/home');
});

test('incrementVersion incrementa esattamente di 0.1 senza errori floating-point', () => {
  assert.equal(incrementVersion('1.0'), '1.1');
  assert.equal(incrementVersion('1.1'), '1.2');
  assert.equal(incrementVersion('1.2'), '1.3');
  assert.equal(incrementVersion('1.9'), '2.0');
  assert.equal(incrementVersion('1.0', 3), '1.3');
});

test('formatItalianReleaseDate formatta la data nel formato GG mese YYYY in italiano', () => {
  assert.equal(formatItalianReleaseDate('2026-12-08'), '08 dicembre 2026');
  assert.equal(formatItalianReleaseDate('2026-01-05'), '05 gennaio 2026');
  assert.equal(formatItalianReleaseDate('2026-05-19'), '19 maggio 2026');
  assert.equal(getFormattedReleaseDate(), '08 dicembre 2026');
});

test('formatItalianReleaseDate rifiuta date non valide', () => {
  assert.throws(() => formatItalianReleaseDate('2026-02-30'));
  assert.throws(() => formatItalianReleaseDate('08-12-2026'));
});
