// Phông chữ tự mang theo, không gọi máy chủ nào khác.
const VN = 'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB';
const L = [
  ['Dela', 'dela-gothic-one-latin-400-normal', { weight: '400' }], ['Dela', 'dela-gothic-one-vietnamese-400-normal', { weight: '400', unicodeRange: VN }],
  ...['500', '700', '900'].flatMap((w) => [['Be Vietnam Pro', `be-vietnam-pro-latin-${w}-normal`, { weight: w }], ['Be Vietnam Pro', `be-vietnam-pro-vietnamese-${w}-normal`, { weight: w, unicodeRange: VN }]]),
  ['Stix', 'stix-two-text-latin-700-normal', { weight: '700' }], ['Stix', 'stix-two-text-latin-700-italic', { weight: '700', style: 'italic' }], ['Stix', 'stix-two-text-greek-700-italic', { weight: '700', style: 'italic', unicodeRange: 'U+0370-03FF' }],
];
export function loadFonts(base = 'fonts/') {
  return Promise.all(L.map(async ([f, n, d]) => { try { const F = new FontFace(f, `url(${base}${n}.woff2)`, d); await F.load(); document.fonts.add(F); } catch (e) { /* thiếu phông thì dùng phông máy */ } }));
}
