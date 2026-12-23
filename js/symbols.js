// Ayna rozetlerindeki kazınmış semboller.
const P = {
  kus: 'M14 58c14-2 20-12 32-14 10-2 14-14 24-14 8 0 11 5 11 10l10 4-11 3c-2 18-16 27-34 27-12 0-20-6-32-16zM44 46c4 10 12 14 22 12M50 74v12M60 72v12',
  tekne: 'M12 62h76L74 80H26zM48 62V14M48 18l28 34H48M42 28L22 54h20',
  ay: 'M62 16a36 36 0 1 0 22 52A30 30 0 0 1 62 16z',
  anahtar: 'M30 36a16 16 0 1 0 .1 0M42 58l40 24M66 73l-6 10M76 79l-6 10',
  goz: 'M8 50c14-22 28-30 42-30s28 8 42 30c-14 22-28 30-42 30S22 72 8 50zM50 36a14 14 0 1 0 .1 0M50 46v8',
  agac: 'M50 90V44M50 62L32 46M50 54l18-16M50 14c-18 0-30 12-30 26 0 12 10 20 22 20h18c12 0 20-8 20-20 0-14-12-26-30-26z',
  el: 'M34 88V60L22 44c-3-6 4-10 8-5l8 9V20c0-7 9-7 9 0v20-26c0-7 9-7 9 0v26-22c0-7 9-7 9 0v26-14c0-6 8-6 8 0v32c0 12-6 16-6 26z',
  merdiven: 'M12 86h18V70h18V54h18V38h18V22M12 66l14-14M84 22h8'
};
export const SYM = [['kus', 'Kuş'], ['tekne', 'Tekne'], ['ay', 'Ay'], ['anahtar', 'Anahtar'], ['goz', 'Göz'], ['agac', 'Ağaç'], ['el', 'El'], ['merdiven', 'Merdiven']].map(([id, n]) => ({ id, n }));
export const symSvg = i => `<svg viewBox="0 0 100 100"><path d="${P[SYM[i].id]}"/></svg>`;
