const { twoSum } = require('./q2-twoSum');

const big = Array.from({ length: 100000 }, (_, k) => k);

const cases = [
  // [nums, target, esperado, descrição]
  [[2, 7, 11, 15], 9, [0, 1], 'par no começo'],
  [[1, 5, 3, 8], 11, [2, 3], 'par no final'],
  [[3, 2, 4], 6, [1, 2], 'não pode usar o mesmo elemento duas vezes (3+3)'],
  [[3, 3], 6, [0, 1], 'valores duplicados'],
  [[2, 5, 5, 11], 10, [1, 2], 'duplicados no meio'],
  [[-3, 4, 3, 90], 0, [0, 2], 'negativos com target 0'],
  [[-1, -2, -3, -4, -5], -8, [2, 4], 'todos negativos'],
  [[0, 4, 3, 0], 0, [0, 3], 'zeros'],
  [[1, 2, 3], 100, [], 'sem solução → []'],
  [[5], 5, [], 'um único elemento → []'],
  [[], 0, [], 'array vazio → []'],
  [big, 199997, [99998, 99999], 'array grande (performance)'],
];

const fmt = (a) => (Array.isArray(a) && a.length > 10 ? `[${a.slice(0, 3)},...(${a.length})]` : JSON.stringify(a));

let passed = 0;
for (const [nums, target, expected, desc] of cases) {
  let actual;
  try {
    actual = twoSum(nums, target);
  } catch (e) {
    actual = `ERRO: ${e.message}`;
  }
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (ok) passed++;
  console.log(
    `${ok ? '✔' : '✘'} ${desc}: twoSum(${fmt(nums)}, ${target}) → ${fmt(actual)}` +
      (ok ? '' : ` (esperado ${fmt(expected)})`)
  );
}

console.log(`\n${passed}/${cases.length} passaram`);
process.exitCode = passed === cases.length ? 0 : 1;
