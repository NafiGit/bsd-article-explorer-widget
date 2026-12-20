/* Math for curves y^2 = x^3 + a x + b. UMD: window.CurveMath or module.exports. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CurveMath = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // Written as 0 - ... so the singular case gives 0 and not -0.
  function discriminant(a, b) {
    return 0 - 16 * (4 * a * a * a + 27 * b * b);
  }

  // Exact for integer a, b of moderate size.
  function isSingular(a, b) {
    return discriminant(a, b) === 0;
  }

  // Non-negative y with y^2 = x^3 + a x + b, or null if there is no real y.
  function curveY(x, a, b) {
    var v = x * x * x + a * x + b;
    return v < 0 ? null : Math.sqrt(v);
  }

  // Integer points with x in [-range, range], sorted by x and then y.
  function integerPoints(a, b, range) {
    var points = [];
    for (var x = -Math.floor(range); x <= range; x++) {
      var v = x * x * x + a * x + b;
      if (v < 0) continue;
      var y = Math.round(Math.sqrt(v));
      if (y * y !== v) continue;
      if (y === 0) points.push([x, 0]);
      else points.push([x, -y], [x, y]);
    }
    return points;
  }

  // Number of solutions of y^2 = x^3 + a x + b modulo prime p,
  // plus the point at infinity. These counts are the raw ingredients
  // of the L-function; this does not compute the L-function or rank.
  function pointsModP(a, b, p) {
    var count = 1; // point at infinity
    for (var x = 0; x < p; x++) {
      var rhs = ((x * x * x + a * x + b) % p + p) % p;
      for (var y = 0; y < p; y++) {
        if ((y * y) % p === rhs) count++;
      }
    }
    return count;
  }

  return {
    discriminant: discriminant,
    isSingular: isSingular,
    integerPoints: integerPoints,
    curveY: curveY,
    pointsModP: pointsModP
  };
});
