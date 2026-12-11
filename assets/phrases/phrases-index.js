/* Índice de las 1000 frases */
const PHRASE_GROUPS = [
  ...PHRASE_GROUPS_1,
  ...PHRASE_GROUPS_2,
  ...PHRASE_GROUPS_3,
  ...PHRASE_GROUPS_4,
  ...PHRASE_GROUPS_5
];

const PHRASES = [];
PHRASE_GROUPS.forEach(g => {
  g.items.forEach(it => {
    const n = PHRASES.length + 1;
    PHRASES.push({
      id: 'p' + String(n).padStart(4, '0'),
      en: it[0], es: it[1], fa: it[2],
      theme: g.id, n
    });
  });
});

const PHRASE_THEMES = PHRASE_GROUPS.map(g => ({ id: g.id, es: g.es, fa: g.fa, count: g.items.length }));
