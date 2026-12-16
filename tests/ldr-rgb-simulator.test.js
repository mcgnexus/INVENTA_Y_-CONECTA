import test from 'node:test';
import assert from 'node:assert/strict';
import { ldrResistanceOhms, simulateLdrRgb } from '../src/scripts/ldr-rgb-simulator.js';

test('uses the documented LDR power-law model', () => {
  assert.equal(ldrResistanceOhms(10), 15000);
  assert.ok(Math.abs(ldrResistanceOhms(1000) - 597.16) < 0.1);
});

test('calculates separate RGB channel current using the prototype values', () => {
  const result = simulateLdrRgb({ r: 1000, g: 1000, b: 1000 });

  assert.ok(Math.abs(result.channels.r.resistanceOhms - 597.16) < 0.1);
  assert.ok(Math.abs(result.channels.r.currentMa - 2.116) < 0.01);
  assert.ok(Math.abs(result.channels.g.currentMa - 2.052) < 0.01);
  assert.ok(Math.abs(result.channels.b.currentMa - result.channels.g.currentMa) < 0.001);
});

test('changing one LDR changes only its own channel current', () => {
  const baseline = simulateLdrRgb({ r: 1000, g: 1000, b: 1000 });
  const brighterRed = simulateLdrRgb({ r: 10000, g: 1000, b: 1000 });

  assert.ok(brighterRed.channels.r.currentMa > baseline.channels.r.currentMa);
  assert.equal(brighterRed.channels.g.currentMa, baseline.channels.g.currentMa);
  assert.equal(brighterRed.channels.b.currentMa, baseline.channels.b.currentMa);
});

test('clamps the displayed RGB preview to valid channel values', () => {
  const result = simulateLdrRgb({ r: 100000, g: 100000, b: 100000 });

  for (const value of Object.values(result.color)) {
    assert.ok(Number.isInteger(value));
    assert.ok(value >= 0 && value <= 255);
  }
});

test('treats zero or invalid lux as the minimum modelled illumination', () => {
  assert.equal(ldrResistanceOhms(0), ldrResistanceOhms(1));
  assert.equal(ldrResistanceOhms(Number.NaN), ldrResistanceOhms(1));
});
