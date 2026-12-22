// Run: node script.test.js
const assert = require('node:assert');
const { parseNumber, format, cavity, fiberChange, delayFiber } = require('./script.js');
const near = (a, b, tol) => assert(Math.abs(a - b) < tol, `${a} is not ${b}`);

// Same numbers as the v2.2 page showed.
const old = cavity(740, 180, 1.4567, 1.0003);
near(old.fiberNs, 3.59568, 1e-5);
near(old.totalNs, 4.19628, 1e-5);
near(old.mhz, 238.307, 1e-3);
near(delayFiber(old.totalNs, 2, 1.4567), 431.802, 1e-3);

// Applying the suggested change reaches the target, both ways.
for (const target of [200, 250]) {
    const mm = fiberChange(old.totalNs, target, 1.4567);
    assert.equal(Math.sign(mm), target < old.mhz ? 1 : -1);
    near(cavity(740 + mm, 180, 1.4567, 1.0003).mhz, target, 1e-9);
}

assert.equal(parseNumber(' 12,5 '), 12.5);
assert(Number.isNaN(parseNumber('')));
assert(Number.isNaN(parseNumber('12a')));
assert.equal(format(120), '120.0');
assert.equal(format(12.55), '12.55');
console.log('ok');
