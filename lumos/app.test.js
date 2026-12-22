// Run: node lumos/app.test.js
const assert = require('node:assert');
const { burst } = require('./app.js');
// Published DURO GHz LP limits: 600-6000 pulses, 100/150 µJ at 200 kHz, at most 200/300 nJ per pulse.
assert.equal(burst(20, 200, 150).pulses, 600);
assert.equal(burst(20, 200, 1500).pulses, 6000);
assert.equal(burst(20, 200, 150).burstUJ, 100);
assert.equal(burst(30, 200, 150).burstUJ, 150);
assert(burst(20, 200, 150).pulseNJ <= 200);
assert(burst(30, 200, 150).pulseNJ <= 300);
console.log('ok');
