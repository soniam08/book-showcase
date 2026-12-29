const autumnPages = Array.from({ length: 11 }, (_, i) => i + 1);
const springPages = [1, 4, 5, 7, 11, 15, 18, 20, 25, 36, 40];
const journalPages = [1, 2, 3, 4, 5, 6, 7, 22, 40];

function edition(id, title, subtitle, season, pageNumbers, amazon, journal = false) {
  const root = './' + id;
  return {
    id, title, subtitle, season, amazon, journal,
    cover: root + (id === 'otono' ? '/portada.jpg' : '/portada.webp'),
    backCover: root + '/contraportada.webp',
    pages: pageNumbers.map(n => root + '/muestra-' + (journal ? n : String(n).padStart(2, '0')) + '.webp'),
    theme: journal ? (id === 'diario-es' ? 'journal-es' : 'journal-en') : id === 'primavera' ? 'spring' : '',
  };
}

const editions = new Map([
  ['otono', edition('otono', 'Cozy Autumn', '21 ilustraciones de escenas otoñales', 'Otoño · Colección Cozy', autumnPages, 'https://www.amazon.es/dp/B0HTP6CXCB')],
  ['primavera', edition('primavera', 'Cozy Spring', 'A Woodland Village in Bloom · 40 ilustraciones', 'Primavera · Colección Cozy', springPages, 'https://www.amazon.es/dp/B0HXZQPBGG')],
  ['diario-es', edition('diario-es', 'Diario de sueños', 'Recuerda lo que soñaste · Tapa dura · 180 páginas', 'Colección de diarios · Español', journalPages, 'https://www.amazon.es/dp/B0HY432J51', true)],
  ['diario-en', edition('diario-en', 'Dream Journal', 'Remember what you dreamed · Tapa dura · 180 páginas', 'Colección de diarios · Inglés', journalPages, 'https://www.amazon.com/dp/B0HXQYK883', true)],
]);

export const getEdition = id => editions.get(id) ?? editions.get('otono');
export const pageLayout = sampleCount => ({ endpaperIndex: sampleCount + 1, backIndex: sampleCount + 2 });
export const pageLabel = (index, orientation, sampleCount) => {
  const { backIndex } = pageLayout(sampleCount);
  if (index === 0) return 'Portada · ' + sampleCount + ' muestras';
  if (index === backIndex) return 'Contraportada · ' + sampleCount + ' muestras';
  const end = orientation === 'landscape' && index < sampleCount ? index + 1 : index;
  return end === index ? 'Muestra ' + index + ' de ' + sampleCount : 'Muestras ' + index + '–' + end + ' de ' + sampleCount;
};
export function manualTarget(current, step, sampleCount) {
  const { endpaperIndex, backIndex } = pageLayout(sampleCount);
  let target = current + step;
  if (target === endpaperIndex) target += step;
  return Math.max(0, Math.min(backIndex, target));
}
