'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { discriminant, isSingular, integerPoints, curveY } = require('../widget/curve.js');

test('discriminant matches -16(4a^3 + 27b^2)', () => {
  assert.equal(discriminant(-1, 0), 64);
  assert.equal(discriminant(0, 17), -124848);
  assert.equal(discriminant(0, 0), 0);
});

test('singular curves are detected', () => {
  assert.equal(isSingular(0, 0), true);
  assert.equal(isSingular(-3, 2), true);
  assert.equal(isSingular(-3, -2), true);
  assert.equal(isSingular(-1, 0), false);
  assert.equal(isSingular(0, 17), false);
});

test('integer points on y^2 = x^3 - x', () => {
  assert.deepEqual(integerPoints(-1, 0, 10), [[-1, 0], [0, 0], [1, 0]]);
});

test('y^2 = x^3 + 17 has 10 integer points with x in [-10, 10]', () => {
  assert.deepEqual(integerPoints(0, 17, 10), [
    [-2, -3], [-2, 3], [-1, -4], [-1, 4], [2, -5], [2, 5],
    [4, -9], [4, 9], [8, -23], [8, 23]
  ]);
});

test('every listed point satisfies the equation, across all slider values', () => {
  for (let a = -10; a <= 10; a++) {
    for (let b = -20; b <= 20; b++) {
      for (const [x, y] of integerPoints(a, b, 10)) {
        assert.ok(Math.abs(x) <= 10);
        assert.equal(y * y, x ** 3 + a * x + b);
      }
    }
  }
});

test('range limits are inclusive', () => {
  assert.equal(integerPoints(0, 17, 8).length, 10);
  assert.equal(integerPoints(0, 17, 7).length, 8);
});

test('curveY returns the square root or null', () => {
  assert.equal(curveY(2, 0, 17), 5);
  assert.equal(curveY(0, -1, 0), 0);
  assert.equal(curveY(-3, 0, 17), null);
});

test('pointsModP counts solutions plus infinity', () => {
  const { pointsModP } = require('../widget/curve.js');
  // y^2 = x^3 - x over F5: x=0,1,4 give rhs 0 (1 y each); x=2 rhs 6=1 (y=1,4); x=3 rhs 24=4 (y=2,3). Affine 7, plus infinity = 8.
  assert.equal(pointsModP(-1, 0, 5), 8);
  // Hasse bound sanity across slider range for a few primes.
  for (let a = -10; a <= 10; a++) for (let b = -20; b <= 20; b++) {
    for (const p of [5, 7, 11, 13]) {
      const n = pointsModP(a, b, p);
      assert.ok(Math.abs(n - (p + 1)) <= 2 * Math.sqrt(p) + 1, `a=${a} b=${b} p=${p} n=${n}`);
    }
  }
});
