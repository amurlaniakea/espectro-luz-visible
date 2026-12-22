// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) Pedro Sordo Martínez <amurlaniakea@gmail.com>
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const P = require('../js/physics.js');
const near = (a, b, tol) => assert.ok(Math.abs(a - b) <= tol, `${a} vs ${b}`);

test('licencia y autoría en todos los archivos de código', () => {
  const files = ['index.html', 'css/styles.css', 'js/physics.js', 'js/app.js',
    'tests/espectro.test.js', '.github/workflows/pages.yml', '.github/workflows/ci.yml'];
  for (const f of files) {
    const s = read(f);
    assert.match(s, /SPDX-License-Identifier: AGPL-3\.0-or-later/, f);
    assert.match(s, /Pedro Sordo Martínez/, f);
  }
  assert.match(read('LICENSE'), /GNU AFFERO GENERAL PUBLIC LICENSE/);
});

test('conversión λ, f, E (c = λ·f, E = h·f)', () => {
  near(P.toLambda(550, 'nm'), 5.5e-7, 1e-12);
  near(P.toLambda(545, 'THz') * 1e9, 550.1, 0.2);
  near(P.toLambda(2.254, 'eV') * 1e9, 550, 0.5);
  const f = P.C / 5.5e-7;
  near((P.H * f) / P.EV, 2.254, 0.001);
});

test('regiones del espectro', () => {
  const r = (nm) => P.regIdx(nm);
  assert.equal(r(0.001), 0); assert.equal(r(1), 1); assert.equal(r(100), 2);
  assert.equal(r(550), 3); assert.equal(r(1000), 4);
  assert.equal(r(1e7), 5); assert.equal(r(1e10), 6);
});

test('color RGB del visible', () => {
  const [r1, g1, b1] = P.rgb(650); assert.ok(r1 > g1 && r1 > b1);
  const [r2, g2, b2] = P.rgb(450); assert.ok(b2 > r2 && b2 > g2);
  const [r3, g3, b3] = P.rgb(540); assert.ok(g3 > r3 && g3 > b3);
  for (const v of P.rgb(600)) assert.ok(Number.isInteger(v) && v >= 0 && v <= 255);
  assert.match(P.hex([255, 0, 10]), /^#ff000a$/);
});

test('dispersión normal: n(violeta) > n(rojo)', () => {
  assert.ok(P.nOf(400) > P.nOf(700));
  near(P.nOf(589), 1.5168, 0.005);
});

test('tiempo de retrospección monótono y plausible', () => {
  assert.equal(P.look(0), 0);
  let prev = 0;
  for (const z of [0.1, 0.5, 1, 2, 5, 10]) { const t = P.look(z); assert.ok(t > prev); prev = t; }
  near(P.look(1), 7.9, 0.4);
  assert.ok(P.look(10) < 13.8);
});

test('i18n ES/EN/FR con las mismas claves y sin textos vacíos', () => {
  const dummy = new Proxy(function () {}, {
    get: (t, k) => (k === Symbol.toPrimitive ? (h) => (h === 'number' ? 0 : 'H') : dummy),
    set: () => true, apply: () => dummy });
  const ctx = vm.createContext({ document: { getElementById: () => dummy,
    querySelectorAll: () => [], documentElement: { dataset: {} } }, Math, parseFloat, Number });
  vm.runInContext(read('js/physics.js') + '\n' + read('js/app.js'), ctx);
  const T = vm.runInContext('T', ctx);
  assert.deepEqual(Object.keys(T).sort(), ['en', 'es', 'fr']);
  const keys = Object.keys(T.es).sort();
  for (const l of ['en', 'fr']) assert.deepEqual(Object.keys(T[l]).sort(), keys, l);
  for (const l of Object.keys(T)) {
    assert.equal(T[l].guide.length, T.es.guide.length, l);
    assert.equal(T[l].R.length, 7); assert.equal(T[l].C.length, 7);
    for (const k of keys) if (typeof T[l][k] === 'string') assert.ok(T[l][k].length > 0, `${l}.${k}`);
  }
});

test('interfaz: selector de idiomas, pie con firma y enlaces', () => {
  const h = read('index.html');
  for (const v of ['es', 'en', 'fr']) assert.ok(h.includes(`value="${v}"`), v);
  assert.match(h, /data-theme="dark"/);
  assert.match(h, /https:\/\/github\.com\/amurlaniakea\/espectro-luz-visible/);
  assert.match(h, /https:\/\/dev\.to\/magopredator/);
  assert.match(h, /<footer>[\s\S]*MagoPredator[\s\S]*SPAIN[\s\S]*<\/footer>/);
  assert.doesNotMatch(h, /https?:\/\/(?!github\.com\/amurlaniakea|dev\.to\/magopredator)[^"' ]*\.js/);
});

test('workflow de Pages con la combinación probada', () => {
  const y = read('.github/workflows/pages.yml');
  for (const s of ['actions/checkout@v4', 'actions/configure-pages@v5',
    'actions/upload-pages-artifact@v3', 'actions/deploy-pages@v4', 'id: deployment',
    'contents: read', 'pages: write', 'id-token: write', 'group: pages']) assert.ok(y.includes(s), s);
});

test('README trilingüe', () => {
  const r = read('README.md');
  for (const s of ['## Español', '## English', '## Français']) assert.ok(r.includes(s), s);
});

test('líneas atómicas: doce elementos y cuatro moléculas, dentro del visible y ordenadas', () => {
  const dummy = new Proxy(function () {}, {
    get: (t, k) => (k === Symbol.toPrimitive ? (h) => (h === 'number' ? 0 : 'H') : dummy),
    set: () => true, apply: () => dummy });
  const ctx = vm.createContext({ document: { getElementById: () => dummy,
    querySelectorAll: () => [], documentElement: { dataset: {} } }, Math, parseFloat, Number });
  vm.runInContext(read('js/physics.js') + '\n' + read('js/app.js'), ctx);
  const L = vm.runInContext('L', ctx), M = vm.runInContext('M', ctx), EL = vm.runInContext('EL', ctx);
  assert.deepEqual(Object.keys(L), ['H', 'He', 'Li', 'Ne', 'Na', 'Mg', 'Ca', 'Cu', 'Zn', 'Cd', 'Ba', 'Hg']);
  assert.deepEqual(Object.keys(M), ['C2', 'CN', 'CH', 'N2p']);
  assert.deepEqual(Object.keys(EL), [...Object.keys(L), ...Object.keys(M)]);
  const LM = { ...L, ...M };
  const html = read('index.html');
  for (const e of Object.keys(LM)) {
    assert.ok(html.includes(`<option value="${e}">`), e);
    assert.equal(EL[e].length, 3, e);
    LM[e].forEach((w, i) => { assert.ok(w >= 380 && w <= 750, `${e} ${w}`); if (i) assert.ok(w > LM[e][i - 1], `${e} orden`); });
  }
  near(L.Hg[3], 577.0, 0.1); near(L.Ca[0], 422.7, 0.1); near(L.Mg[0], 516.7, 0.1); near(L.Ba[0], 553.5, 0.1); near(L.Li[2], 670.8, 0.1); near(L.Na[0], 589.0, 0.1); near(L.Cu[0], 510.6, 0.1); near(L.Zn[3], 636.2, 0.1); near(L.Cd[4], 643.8, 0.1); near(L.H[6], 656.3, 0.1); near(M.C2[2], 516.5, 0.1);
});

test('el README muestra la captura y es un PNG válido', () => {
  assert.match(read('README.md'), /!\[[^\]]*\]\(docs\/captura\.png\)/);
  const buf = fs.readFileSync(path.join(root, 'docs/captura.png'));
  assert.deepEqual([...buf.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10]);
});
