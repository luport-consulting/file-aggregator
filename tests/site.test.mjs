import { test } from 'node:test';
import assert from 'node:assert/strict';
import { commonChecks, read, walk, textFiles } from './common.mjs';
import { readFileSync } from 'node:fs';
// Muster zusammengesetzt, damit der Name nicht im Klartext im Repo steht
const NAME = new RegExp(['Fr', 'ank'].join(''), 'i');
const NAME_FILE = new RegExp(['Fr', 'anks-File'].join(''), 'i');

commonChecks({
  redirect: "location.hostname==='luport.de'",
  parentTarget: 'https://consulting.luport.de',
});

test('Weiterleitung bei Direktaufruf nur auf luport.de, lokal nicht', () => {
  const h = read('index.html');
  assert.ok(h.includes("location.replace('https://consulting.luport.de/#file-aggregator')"));
  assert.match(h, /if\(location\.hostname==='luport\.de'\)/);
});

test('Höhe und Sprache über postMessage, Herkunft geprüft, Ziel-Origin explizit', () => {
  const h = read('index.html');
  assert.match(h, /parent\.postMessage\(\{type:'luport:height',h:h,height:h\},/);
  assert.match(h, /e\.source!==parent/);
  assert.match(h, /e\.origin/);
  assert.ok(!/postMessage\([^)]*'\*'\)/.test(h), 'kein pauschales * als Ziel');
});

test('kein Personenname irgendwo, neutraler Name File Aggregator', () => {
  for (const f of textFiles()) {
    if (f.includes('/tests/')) continue;
    assert.ok(!NAME.test(readFileSync(f, 'utf8')), f);
  }
  const h = read('index.html');
  assert.match(h, /File Aggregator/);
  assert.match(h, /Dateien aus Unterordnern zusammenkopieren/);
});

test('Inhalt wie in der Quelle belegt: WPF, .NET 8, Fortschritt, Abbruch, Bericht, überschreiben, flach', () => {
  const h = read('index.html');
  for (const s of ['WPF', '.NET 8', 'Fortschrittsbalken', 'Abbruch', 'Abschlussbericht', 'überschrieben', 'Synchronisation', 'Deduplizierung', 'Windows']) assert.ok(h.includes(s), s);
  assert.match(h, /Zielordner/);
});

test('kein Download, keine Lizenzaussage, Kontakt nur über Impressum, keine E-Mail-Adresse', () => {
  const h = read('index.html').replace(/<script[\s\S]*?<\/script>/g, '');
  assert.ok(!/\.exe|\/releases|download=|github\.com/i.test(h) && !NAME_FILE.test(h));
  assert.ok(!/@[a-z0-9.-]+\.[a-z]{2,}/i.test(h.replace(/<style[\s\S]*?<\/style>/g, '')), 'keine E-Mail');
  assert.match(h, /Auf Anfrage/);
  assert.match(h, /On request/);
  assert.match(h, /in wenigen Tagen/);
});

test('Illustration ist als Illustration beschriftet, keine Bilddateien', () => {
  const h = read('index.html');
  assert.match(h, /Illustration/);
  assert.deepEqual(walk().filter((f) => /\.(png|jpe?g|webp|gif|mp4|svg)$/i.test(f)), []);
});

test('Herkunftsprüfung: new URL(e.origin) steht in try (Origin "null")', () => {
  const h = read('index.html');
  assert.match(h, /try\{[^}]*new URL\(e\.origin\)[^}]*\}catch\(e\)\{return false;\}/);
});
