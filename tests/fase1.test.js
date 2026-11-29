const { test } = require("node:test");
const assert = require("node:assert/strict");
const { firstUnique } = require("../fase1/q1-firstUnique");
const { twoSum } = require("../fase1/q2-twoSum");
const { mergeIntervals } = require("../fase1/q3-mergeIntervals");

test("Q1 exemplos", () => {
  assert.equal(firstUnique("swiss"), "w");
  assert.equal(firstUnique("aabb"), "");
});
test("Q1 casos ocultos", () => {
  assert.equal(firstUnique(""), "");
  assert.equal(firstUnique("z"), "z");
  assert.equal(firstUnique("loveleetcode"), "v");
  assert.equal(firstUnique("aA"), "a"); // diferencia maiúsculas
});

test("Q2 exemplos", () => {
  assert.deepEqual(twoSum([2, 7, 11, 15], 9), [0, 1]);
  assert.deepEqual(twoSum([3, 2, 4], 6), [1, 2]);
});
test("Q2 casos ocultos", () => {
  assert.deepEqual(twoSum([3, 3], 6), [0, 1]);
  assert.deepEqual(twoSum([-1, -2, -3, -4, -5], -8), [2, 4]);
  assert.deepEqual(twoSum([0, 4, 3, 0], 0), [0, 3]);
});
test("Q2 desempenho (100k elementos)", () => {
  const n = 100000;
  const nums = Array.from({ length: n }, (_, i) => i);
  const t0 = Date.now();
  assert.deepEqual(twoSum(nums, (n - 2) + (n - 1)), [n - 2, n - 1]);
  assert.ok(Date.now() - t0 < 500, "lento demais: tente O(n)");
});

test("Q3 exemplos", () => {
  assert.deepEqual(mergeIntervals([[1, 3], [2, 6], [8, 10], [15, 18]]), [[1, 6], [8, 10], [15, 18]]);
  assert.deepEqual(mergeIntervals([[1, 4], [4, 5]]), [[1, 5]]);
});
test("Q3 casos ocultos", () => {
  assert.deepEqual(mergeIntervals([]), []);
  assert.deepEqual(mergeIntervals([[5, 7]]), [[5, 7]]);
  assert.deepEqual(mergeIntervals([[8, 10], [1, 3], [2, 6]]), [[1, 6], [8, 10]]); // entrada fora de ordem
  assert.deepEqual(mergeIntervals([[1, 10], [2, 3], [4, 5]]), [[1, 10]]); // intervalo contido
});
