const { firstUnique } = require('./q1-firstUnique');

const cases = [
  // [entrada, esperado, descrição]
  ['leetcode', 'l', 'primeiro caractere já é único'],
  ['loveleetcode', 'v', 'único no meio da string'],
  ['aabbc', 'c', 'único no final'],
  ['abcabcd', 'd', 'único depois de repetições intercaladas'],
  ['aabb', '', 'nenhum único'],
  ['', '', 'string vazia'],
  [undefined, '', 'sem argumento (usa o default)'],
  ['a', 'a', 'um único caractere'],
  ['zz', '', 'um caractere repetido'],
  ['abcdefghijklmnopqrstuvwxyz', 'a', 'todos únicos, retorna o primeiro'],
  ['aA', 'a', 'diferencia maiúscula: "a" e "A" são caracteres diferentes'],
  ['AaBbA', 'a', 'diferencia maiúscula: só "A" se repete'],
  ['aBcAb', 'a', 'diferencia maiúscula: todos únicos, retorna o primeiro'],
  ['aBa', 'B', 'maiúscula única no meio'],
  ['cbac', 'b', 'ordem da string, não alfabética (a seria o 1º alfabético)'],
  ['a b a', 'b', 'espaços contam como caractere'],
  ['112233x', 'x', 'dígitos também contam'],
  ['!!@', '@', 'símbolos'],
  ['a'.repeat(100000) + 'b', 'b', 'string grande (performance)'],
];

let passed = 0;
for (const [input, expected, desc] of cases) {
  let actual;
  try {
    actual = firstUnique(input);
  } catch (e) {
    actual = `ERRO: ${e.message}`;
  }
  const ok = actual === expected;
  if (ok) passed++;
  const shown = typeof input === 'string' && input.length > 30 ? input.slice(0, 27) + '...' : input;
  console.log(
    `${ok ? '✔' : '✘'} ${desc}: firstUnique(${JSON.stringify(shown)}) → ${JSON.stringify(actual)}` +
      (ok ? '' : ` (esperado ${JSON.stringify(expected)})`)
  );
}

console.log(`\n${passed}/${cases.length} passaram`);
process.exitCode = passed === cases.length ? 0 : 1;
