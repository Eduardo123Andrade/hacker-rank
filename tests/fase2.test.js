const { test } = require("node:test");
const assert = require("node:assert/strict");
const { cartTotal } = require("../fase2/q4-cartTotal");
const { createRateLimiter } = require("../fase2/q5-rateLimiter");

test("Q4 exemplo", () => {
  assert.equal(cartTotal([{ name: "a", price: 10, qty: 2 }], "PERCENT10"), 18);
});
test("Q4 casos ocultos", () => {
  assert.equal(cartTotal([{ name: "a", price: 10, qty: 2 }], null), 20);
  assert.equal(cartTotal([], null), 0);
  assert.equal(cartTotal([{ name: "a", price: 3, qty: 1 }], "FIXED5"), 0); // não fica negativo
  assert.equal(cartTotal([{ name: "a", price: 10.99, qty: 3 }], "PERCENT10"), 29.67); // arredondamento
  assert.equal(cartTotal([{ name: "a", price: 0.1, qty: 1 }, { name: "b", price: 0.2, qty: 1 }], null), 0.3); // ponto flutuante
});
test("Q4 validação", () => {
  assert.throws(() => cartTotal([{ name: "a", price: -1, qty: 1 }], null), /invalid item/);
  assert.throws(() => cartTotal([{ name: "a", price: 1, qty: -2 }], null), /invalid item/);
  assert.throws(() => cartTotal([{ name: "a", price: "10", qty: 1 }], null), /invalid item/);
  assert.throws(() => cartTotal([{ name: "a", price: NaN, qty: 1 }], null), /invalid item/);
});

test("Q5 exemplo", () => {
  const allow = createRateLimiter(2, 1000);
  assert.equal(allow("u1", 0), true);
  assert.equal(allow("u1", 100), true);
  assert.equal(allow("u1", 200), false);
  assert.equal(allow("u1", 1100), true);
});
test("Q5 usuários independentes", () => {
  const allow = createRateLimiter(1, 1000);
  assert.equal(allow("a", 0), true);
  assert.equal(allow("b", 0), true);
  assert.equal(allow("a", 10), false);
});
test("Q5 requisições negadas não consomem cota", () => {
  const allow = createRateLimiter(1, 1000);
  assert.equal(allow("u", 0), true);
  assert.equal(allow("u", 500), false);
  assert.equal(allow("u", 1200), true);
});
