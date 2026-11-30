const { createRateLimiter } = require('./q5-rateLimiter');

// Cada caso cria UM limiter e faz as chamadas em ordem.
// steps: [userId, now, esperado]
const cases = [
  {
    desc: 'exemplo: 2 por 1000ms',
    max: 2, win: 1000,
    steps: [['u1', 0, true], ['u1', 100, true], ['u1', 200, false], ['u1', 1100, true]],
  },
  {
    desc: 'usuários independentes',
    max: 1, win: 1000,
    steps: [['a', 0, true], ['b', 0, true], ['a', 10, false], ['b', 10, false], ['c', 10, true]],
  },
  {
    desc: 'requisições negadas não consomem cota',
    max: 1, win: 1000,
    steps: [['u', 0, true], ['u', 500, false], ['u', 999, false], ['u', 1200, true]],
  },
  {
    desc: 'janela DESLIZANTE, não fixa (em 1100 ainda há 900 e 1000 na janela)',
    max: 2, win: 1000,
    steps: [['u', 0, true], ['u', 900, true], ['u', 1000, true], ['u', 1100, false], ['u', 1900, true]],
  },
  {
    desc: 'limite da janela: now - t == windowMs já expirou (suposição)',
    max: 1, win: 1000,
    steps: [['u', 0, true], ['u', 999, false], ['u', 1000, true]],
  },
  {
    desc: 'rajada no mesmo instante',
    max: 3, win: 1000,
    steps: [['u', 0, true], ['u', 0, true], ['u', 0, true], ['u', 0, false]],
  },
  {
    desc: 'depois de muito tempo parado, a cota volta inteira',
    max: 2, win: 1000,
    steps: [['u', 0, true], ['u', 1, true], ['u', 2, false], ['u', 5000, true], ['u', 5001, true], ['u', 5002, false]],
  },
  {
    desc: 'maxRequests = 0 nunca permite',
    max: 0, win: 1000,
    steps: [['u', 0, false], ['u', 5000, false]],
  },
];

let passed = 0;
let total = 0;
const check = (ok, desc, detail) => {
  total++;
  if (ok) passed++;
  console.log(`${ok ? '✔' : '✘'} ${desc}${detail ? `: ${detail}` : ''}`);
};

for (const { desc, max, win, steps } of cases) {
  let detail = '';
  let ok = true;
  try {
    const allow = createRateLimiter(max, win);
    for (const [user, now, expected] of steps) {
      const actual = allow(user, now);
      if (actual !== expected) {
        ok = false;
        detail = `createRateLimiter(${max}, ${win}) → allow(${JSON.stringify(user)}, ${now}) retornou ${JSON.stringify(actual)} (esperado ${expected})`;
        break;
      }
    }
  } catch (e) {
    ok = false;
    detail = `ERRO: ${e.message}`;
  }
  check(ok, desc, detail);
}

// Dois limiters não podem compartilhar estado (nada de variável global).
{
  let ok = false;
  let detail = '';
  try {
    const a = createRateLimiter(1, 1000);
    const b = createRateLimiter(1, 1000);
    const r = [a('u', 0), b('u', 0)];
    ok = r[0] === true && r[1] === true;
    detail = ok ? '' : `a('u',0)=${r[0]}, b('u',0)=${r[1]} (esperado true, true)`;
  } catch (e) {
    detail = `ERRO: ${e.message}`;
  }
  check(ok, 'limiters diferentes não compartilham estado', detail);
}

// Desempenho: 100k chamadas do mesmo usuário (5 por 100ms → 5000 permitidas).
// Se o histórico nunca for limpo, cada chamada fica mais lenta e isso estoura o tempo.
{
  let ok = false;
  let detail = '';
  try {
    const allow = createRateLimiter(5, 100);
    const t0 = Date.now();
    let allowed = 0;
    for (let now = 0; now < 100000; now++) if (allow('u', now) === true) allowed++;
    const ms = Date.now() - t0;
    ok = allowed === 5000 && ms < 500;
    detail = `${allowed} permitidas em ${ms}ms` + (ok ? '' : ' (esperado 5000 em < 500ms)');
  } catch (e) {
    detail = `ERRO: ${e.message}`;
  }
  check(ok, 'desempenho: 100k chamadas do mesmo usuário', detail);
}

// Desempenho: 100k usuários diferentes, cada um uma vez.
{
  let ok = false;
  let detail = '';
  try {
    const allow = createRateLimiter(1, 1000);
    const t0 = Date.now();
    let allowed = 0;
    for (let i = 0; i < 100000; i++) if (allow(`user${i}`, i) === true) allowed++;
    const ms = Date.now() - t0;
    ok = allowed === 100000 && ms < 500;
    detail = `${allowed} permitidas em ${ms}ms` + (ok ? '' : ' (esperado 100000 em < 500ms)');
  } catch (e) {
    detail = `ERRO: ${e.message}`;
  }
  check(ok, 'desempenho: 100k usuários diferentes', detail);
}

console.log(`\n${passed}/${total} passaram`);
process.exitCode = passed === total ? 0 : 1;
