// Run: node lumos/app.test.js
const assert = require('node:assert');
const { burst, longest, train, spread, peak, shaped, blended, picoseconds, SHAPES } = require('./app.js');
// DURO GHz LP limits: 100/150 µJ at 200 kHz, at most 200/300 nJ per pulse.
assert.deepEqual(burst(20, 200, 500, 2), { pulses: 1000, pulseNJ: 100, burstUJ: 100, limited: false });
assert.equal(burst(30, 200, 250, 2).burstUJ, 150);
assert.equal(burst(30, 200, 250, 2).limited, false);
assert.deepEqual(burst(20, 200, 150, 2), { pulses: 300, pulseNJ: 200, burstUJ: 60, limited: true });
assert.equal(burst(20, 200, 2000, 4).pulses, 8000);
// A burst always ends before the next one starts.
assert.equal(longest(200), 2000);
assert.equal(longest(1000), 950);
for (let kHz = 200; kHz <= 1000; kHz += 50) assert(longest(kHz) < 1e6 / kHz, 'burst length at ' + kHz);
// The same total energy: four strong pulses all remove material, small ones only when they come quickly.
const removing = at => train(at).filter(p => p.rise && p.peak >= 1).length;
assert.equal(removing(0), 4);
assert.equal(removing(1), 0);
assert(removing(2) >= 10, removing(2));
for (let at = 0; at <= 2; at += .1) {
    const pulses = train(at);
    assert(Math.abs(pulses.reduce((sum, p) => sum + p.rise, 0) - 4.8) < 1e-9, 'energy at ' + at);
    assert(pulses.every(p => p.base <= 1 && p.top <= 1 && p.peak < 1.6), 'temperature at ' + at);
}
// Steel, 4 mm²/s: 4 µm in 1 µs and 63 nm in 0.25 ns.
assert(Math.abs(spread(4, 1000) - 4) < 1e-9);
assert(Math.abs(spread(4, .25) - .0632) < 1e-3);
assert.equal(peak(200, 1), 176);
for (let at = 0; at <= 5; at += .25) {
    const b = blended(at, 60);
    assert(Math.abs(b.reduce((a, b) => a + b) - 60) < 1e-9, 'mean at ' + at);
    // Heights must fit the 250-unit plot at 110 units per average pulse.
    assert(Math.min(...b) > 0 && Math.max(...b) * 110 < 250, 'height at ' + at);
}
SHAPES.forEach((kind, i) => assert.deepEqual(blended(i, 60).map(v => v.toFixed(9)), shaped(kind, 60).map(v => v.toFixed(9))));
assert.equal(picoseconds(0), .35);
assert.equal(picoseconds(15), .58);
assert.equal(picoseconds(100), 10);
console.log('ok');
