import test from 'node:test';
import assert from 'node:assert/strict';
import { simulateLedCircuit } from '../src/scripts/resistor-simulator.js';

test('calculates LED current and resistor power from Ohm’s law', () => {
  const result = simulateLedCircuit({ supplyV: 5, ledForwardV: 2, resistanceOhms: 330 });

  assert.ok(Math.abs(result.currentMa - 9.09) < 0.01);
  assert.ok(Math.abs(result.resistorPowerW - 0.02727) < 0.0001);
  assert.equal(result.status, 'normal');
  assert.equal(result.exceedsPowerReference, false);
});

test('reports no LED current when the supply does not exceed forward voltage', () => {
  const result = simulateLedCircuit({ supplyV: 3, ledForwardV: 3.1, resistanceOhms: 330 });

  assert.equal(result.currentMa, 0);
  assert.equal(result.status, 'insufficient-voltage');
});

test('flags reference over-current and resistor power without claiming universal safety', () => {
  const result = simulateLedCircuit({ supplyV: 9, ledForwardV: 2, resistanceOhms: 100 });

  assert.equal(result.status, 'over-current');
  assert.equal(result.exceedsPowerReference, true);
});

test('rejects invalid resistance and non-finite electrical inputs', () => {
  assert.equal(simulateLedCircuit({ supplyV: 5, ledForwardV: 2, resistanceOhms: 0 }).status, 'invalid');
  assert.equal(simulateLedCircuit({ supplyV: Number.NaN, ledForwardV: 2, resistanceOhms: 330 }).status, 'invalid');
});
