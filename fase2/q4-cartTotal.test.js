const { cartTotal } = require('./q4-cartTotal');

const item = (price, qty, name = 'x') => ({ name, price, qty });

const cases = [
  // [items, coupon, esperado, descrição]
  [[item(10, 2)], 'PERCENT10', 18, 'exemplo: 10% de desconto'],
  [[item(10, 2)], null, 20, 'sem cupom'],
  [[item(10, 1), item(2.5, 2)], null, 15, 'vários itens somam price * qty'],
  [[item(10, 1), item(10, 1)], 'FIXED5', 15, 'FIXED5 desconta 5 do total, não de cada item'],
  [[item(10, 1), item(10, 1)], 'PERCENT10', 18, 'PERCENT10 sobre o total'],
  [[item(3, 1)], 'FIXED5', 0, 'FIXED5 não deixa o total negativo'],
  [[item(5, 1)], 'FIXED5', 0, 'FIXED5 com total exatamente 5'],
  [[], null, 0, 'carrinho vazio'],
  [[], 'PERCENT10', 0, 'carrinho vazio com PERCENT10'],
  [[], 'FIXED5', 0, 'carrinho vazio com FIXED5'],
  [[item(0, 5)], null, 0, 'preço zero é válido'],
  [[item(10, 0)], null, 0, 'quantidade zero é válida'],
  [[item(10.99, 3)], 'PERCENT10', 29.67, 'arredonda para 2 casas (29.673)'],
  [[item(9.99, 1)], 'PERCENT10', 8.99, 'arredonda para 2 casas (8.991)'],
  [[item(0.1, 1), item(0.2, 1)], null, 0.3, 'ponto flutuante (0.1 + 0.2)'],
  [[item(19.99, 3)], null, 59.97, 'ponto flutuante na multiplicação'],
  [[item(100, 1)], undefined, 100, 'cupom undefined = sem cupom (suposição)'],
];

const invalid = [
  // [items, coupon, descrição]
  [[item(-1, 1)], null, 'price negativo'],
  [[item(1, -2)], null, 'qty negativa'],
  [[item('10', 1)], null, 'price como string'],
  [[item(1, '2')], null, 'qty como string'],
  [[item(NaN, 1)], null, 'price NaN'],
  [[item(1, NaN)], null, 'qty NaN'],
  [[item(null, 1)], null, 'price null'],
  [[{ name: 'x', qty: 1 }], null, 'price ausente (undefined)'],
  [[item(10, 1), item(-5, 1)], null, 'item inválido depois de um válido'],
  [[item(-1, 1)], 'PERCENT10', 'item inválido mesmo com cupom'],
];

let passed = 0;
let total = 0;
const check = (ok, desc, detail) => {
  total++;
  if (ok) passed++;
  console.log(`${ok ? '✔' : '✘'} ${desc}: ${detail}`);
};
const call = (items, coupon) => `cartTotal(${JSON.stringify(items)}, ${JSON.stringify(coupon)})`;

for (const [items, coupon, expected, desc] of cases) {
  let actual;
  try {
    actual = cartTotal(items, coupon);
  } catch (e) {
    actual = `ERRO: ${e.message}`;
  }
  // === exige número: "18.00" (string, ex.: toFixed) não passa.
  const ok = actual === expected;
  check(ok, desc, `${call(items, coupon)} → ${JSON.stringify(actual)}` + (ok ? '' : ` (esperado ${expected})`));
}

console.log('');
for (const [items, coupon, desc] of invalid) {
  let detail;
  let ok = false;
  try {
    const r = cartTotal(items, coupon);
    detail = `não lançou erro, retornou ${JSON.stringify(r)}`;
  } catch (e) {
    ok = e instanceof Error && e.message === 'invalid item';
    detail = ok ? 'lançou Error("invalid item")' : `lançou ${JSON.stringify(e && e.message)} (esperado "invalid item")`;
  }
  check(ok, `deve lançar erro: ${desc}`, `${call(items, coupon)} → ${detail}`);
}

console.log('');
const items = [item(10, 2), item(5, 1)];
const snapshot = JSON.stringify(items);
try {
  cartTotal(items, 'PERCENT10');
} catch (e) {}
check(JSON.stringify(items) === snapshot, 'não altera os itens recebidos', JSON.stringify(items));

console.log(`\n${passed}/${total} passaram`);
process.exitCode = passed === total ? 0 : 1;
