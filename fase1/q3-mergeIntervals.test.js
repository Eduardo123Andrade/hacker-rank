const { mergeIntervals } = require('./q3-mergeIntervals');

const big = Array.from({ length: 100000 }, (_, k) => [99999 - k, 100000 - k]);

const cases = [
  // [entrada, esperado, descrição]
  [[[1, 3], [2, 6], [8, 10], [15, 18]], [[1, 6], [8, 10], [15, 18]], 'exemplo clássico'],
  [[[1, 4], [4, 5]], [[1, 5]], 'encostados (fim == início) são mesclados'],
  [[[1, 2], [3, 4]], [[1, 2], [3, 4]], 'separados por 1 não são mesclados'],
  [[[1, 3], [3, 5], [5, 7]], [[1, 7]], 'encadeados'],
  [[[8, 10], [1, 3], [2, 6]], [[1, 6], [8, 10]], 'entrada fora de ordem'],
  [[[1, 4], [0, 4]], [[0, 4]], 'fora de ordem com mesmo fim'],
  [[[1, 10], [2, 3], [4, 5]], [[1, 10]], 'intervalos contidos em outro'],
  [[[1, 4], [2, 3]], [[1, 4]], 'fim do mesclado é o maior fim, não o último'],
  [[[5, 5], [5, 5]], [[5, 5]], 'intervalos idênticos'],
  [[[1, 1]], [[1, 1]], 'um único intervalo de tamanho zero'],
  [[[-5, -1], [-2, 2]], [[-5, 2]], 'negativos'],
  [[], [], 'array vazio'],
  [undefined, [], 'sem argumento'],
  [big, [[0, 100000]], 'array grande fora de ordem (performance)'],
];

const fmt = (a) => (Array.isArray(a) && a.length > 10 ? `[${JSON.stringify(a.slice(0, 2)).slice(1, -1)},...(${a.length})]` : JSON.stringify(a));

let passed = 0;
const check = (ok, desc, detail) => {
  if (ok) passed++;
  console.log(`${ok ? '✔' : '✘'} ${desc}: ${detail}`);
};

for (const [input, expected, desc] of cases) {
  let actual;
  try {
    actual = mergeIntervals(input);
  } catch (e) {
    actual = `ERRO: ${e.message}`;
  }
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  check(ok, desc, `mergeIntervals(${fmt(input)}) → ${fmt(actual)}` + (ok ? '' : ` (esperado ${fmt(expected)})`));
}

// Não deve alterar o array recebido (cuidado com sort() e com mexer nos intervalos originais).
const original = [[8, 10], [1, 3], [2, 6]];
const snapshot = JSON.stringify(original);
try {
  mergeIntervals(original);
} catch (e) {}
const untouched = JSON.stringify(original) === snapshot;
check(untouched, 'não altera a entrada', untouched ? snapshot : `virou ${JSON.stringify(original)} (era ${snapshot})`);

const total = cases.length + 1;
console.log(`\n${passed}/${total} passaram`);
process.exitCode = passed === total ? 0 : 1;
