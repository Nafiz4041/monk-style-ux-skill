// Logic tests: no browser needed. The picture itself still has to be looked at.
import assert from 'node:assert/strict';
import { FRAMES, sample, positionAt, waterAt, waterY, clock, MONTHS, DRIFT } from './src/timeline.mjs';
import { quote, phoneProblem, CABIN_PRICE } from './src/booking.mjs';

const keys = Object.keys(FRAMES[0]).sort().join();
for (const f of FRAMES) assert.equal(Object.keys(f).sort().join(), keys, f.id + ' has a missing or extra key');

const view = 800, tops = [0, 1600, 3200, 5000, 6600, 8200, 9800], end = 12600;
const at = (y) => positionAt(y, tops, view, end);
let last = -1, jump = 0;
for (let y = 0; y <= end; y += 10) { const p = at(y); assert.ok(p >= last, 'position goes backwards at ' + y); if (last >= 0) jump = Math.max(jump, p - last); last = p; }
assert.ok(jump < .02, 'position jumps by ' + jump);
tops.slice(1).forEach((t, i) => assert.ok(Math.abs(at(t) - (i + 1)) <= DRIFT + 1e-9, 'chapter ' + (i + 1) + ' is not settled when its text arrives'));

const down = [], ys = Array.from({ length: 127 }, (_, i) => i * 100);
ys.forEach((y) => down.push(JSON.stringify(sample(at(y))))); [...ys].reverse().forEach((y) => assert.equal(JSON.stringify(sample(at(y))), down[y / 100], 'different picture on the way up'));
assert.equal(sample(3 - DRIFT).roof, 0, 'roof must be shut when the rain text is readable'); assert.equal(sample(2).roof, 1);
assert.ok(sample(5 - DRIFT).horizon[0] < .06, 'dusk colour leaks into the night');
for (const f of FRAMES) assert.ok(f.cam[1] > .9, f.id + ' camera is under water');

assert.equal(waterAt(0), 1); assert.equal(waterAt(MONTHS.indexOf('February')), 0); assert.ok(waterY(0) < -1.75, 'low water must uncover the fields');
assert.equal(clock(340), '05:40'); assert.equal(clock(1780), '05:40'); assert.equal(clock(1290), '21:30');

assert.equal(quote([], 2).problem, 'Choose at least one cabin.'); assert.equal(quote(['hijol'], 2).problem, ''); assert.equal(quote(['hijol'], 2).total, 14800);
assert.match(quote(['hijol'], 3).problem, /3 guests need 2 cabins\. Add 1 more/); assert.equal(quote(Object.keys(CABIN_PRICE), 8).problem, ''); assert.equal(quote(Object.keys(CABIN_PRICE), 8).total, 58400);
assert.ok(phoneProblem('') && phoneProblem('abc') && phoneProblem('12') && !phoneProblem('01712 345678') && !phoneProblem('+880 1712-345678'));
assert.equal(Math.min(...Object.values(CABIN_PRICE)) / 2, 6800, 'the "from" price on the page must be true');
console.log('ok: timeline, reversibility, water, clock, booking');
