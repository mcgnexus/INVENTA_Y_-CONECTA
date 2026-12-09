import test from 'node:test';
import assert from 'node:assert/strict';
import { toHex, clampChannel, channelFeedback, isMatch, ledCurrentMa, channelCurrentMa, mixFromCircuit } from '../src/scripts/rgb-game.js';

test('formats the mixed colour as an uppercase hex value', () => {
  assert.equal(toHex({ r: 242, g: 165, b: 65 }), '#F2A541');
  assert.equal(toHex({ r: 0, g: 0, b: 0 }), '#000000');
  assert.equal(toHex({ r: 25, g: 167, b: 161 }), '#19A7A1');
});

test('keeps every channel inside 0-255', () => {
  assert.equal(clampChannel(300), 255);
  assert.equal(clampChannel(-5), 0);
  assert.equal(clampChannel(127.6), 128);
  assert.equal(toHex({ r: 300, g: -5, b: 12 }), '#FF000C');
});

test('accepts an exact colour match', () => {
  assert.equal(isMatch({ r: 255, g: 255, b: 255 }, { r: 255, g: 255, b: 255 }), true);
});

test('accepts small differences within the tolerance', () => {
  assert.equal(isMatch({ r: 242, g: 165, b: 65 }, { r: 250, g: 150, b: 80 }), true);
  assert.equal(isMatch({ r: 242, g: 165, b: 65 }, { r: 210, g: 165, b: 65 }), false);
});

test('tells which channels are low, high or right', () => {
  const feedback = channelFeedback({ r: 242, g: 165, b: 65 }, { r: 200, g: 200, b: 65 });
  assert.deepEqual(feedback.map((c) => c.status), ['low', 'high', 'ok']);
});

test('ignores channels that are already close enough', () => {
  const feedback = channelFeedback({ r: 255, g: 255, b: 255 }, { r: 240, g: 270, b: 255 });
  assert.deepEqual(feedback.map((c) => c.status), ['ok', 'ok', 'ok']);
});

test('calculates the current through each channel from the resistor', () => {
  assert.equal(Math.round(ledCurrentMa(3, 2, 330)), 3);
  assert.equal(Math.round(ledCurrentMa(3, 2, 1000)), 1);
  assert.equal(Math.round(ledCurrentMa(3, 2, 100)), 10);
});

test('never reports a negative current', () => {
  assert.equal(ledCurrentMa(3, 4, 330), 0);
  assert.equal(ledCurrentMa(3, 2, 0), 0);
});

test('gives each colour its own current at the same resistance', () => {
  const red = channelCurrentMa('r', 330);
  const green = channelCurrentMa('g', 330);
  const blue = channelCurrentMa('b', 330);
  assert.ok(red > green && green > blue, `${red} ${green} ${blue}`);
  assert.ok(red > 9 && red < 10);
  assert.ok(blue > 6 && blue < 6.2);
});

test('weights the mix by channel intensity and current', () => {
  const { normalized, brightness } = mixFromCircuit(
    { r: 255, g: 255, b: 255 },
    { r: 330, g: 330, b: 330 }
  );
  assert.equal(normalized.r, 255);
  assert.ok(normalized.g >= 220 && normalized.g <= 226, String(normalized.g));
  assert.ok(normalized.b >= 156 && normalized.b <= 163, String(normalized.b));
  assert.ok(brightness > 0.6 && brightness < 0.7, String(brightness));
});

test('a lower resistor gives that colour more weight', () => {
  const base = mixFromCircuit({ r: 255, g: 255, b: 255 }, { r: 330, g: 330, b: 1000 });
  const boosted = mixFromCircuit({ r: 255, g: 255, b: 255 }, { r: 330, g: 330, b: 100 });
  assert.ok(boosted.normalized.b > base.normalized.b);
});

test('keeps the hue but dims when every resistor is high', () => {
  const bright = mixFromCircuit({ r: 255, g: 255, b: 255 }, { r: 220, g: 220, b: 220 });
  const dim = mixFromCircuit({ r: 255, g: 255, b: 255 }, { r: 1000, g: 1000, b: 1000 });
  assert.equal(toHex(bright.normalized), toHex(dim.normalized));
  assert.ok(dim.brightness < bright.brightness);
});

test('stays black when every channel is off', () => {
  const { normalized, brightness } = mixFromCircuit({ r: 0, g: 0, b: 0 }, { r: 330, g: 330, b: 330 });
  assert.deepEqual(normalized, { r: 0, g: 0, b: 0 });
  assert.equal(brightness, 0);
});
