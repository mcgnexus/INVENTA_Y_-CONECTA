import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateLedCircuit, describeLedCircuit } from '../src/scripts/led-game.js';

test('keeps the LED off when the circuit is open', () => {
  assert.equal(evaluateLedCircuit({ closed: false, ledForward: true, resistorOhms: 330 }), 'open');
});

test('explains reversed LED polarity', () => {
  assert.equal(evaluateLedCircuit({ closed: true, ledForward: false, resistorOhms: 330 }), 'reversed');
});

test('requires a current-limiting resistor', () => {
  assert.equal(evaluateLedCircuit({ closed: true, ledForward: true, resistorOhms: null }), 'resistor');
});

test('lights the LED when the path, polarity and resistor are correct', () => {
  assert.equal(evaluateLedCircuit({ closed: true, ledForward: true, resistorOhms: 330 }), 'lit');
});

test('draws the LED reversed only while its polarity is wrong', () => {
  const wrong = describeLedCircuit({ closed: true, ledForward: false, resistorOhms: 330 });
  const right = describeLedCircuit({ closed: true, ledForward: true, resistorOhms: 330 });

  assert.equal(wrong.reversed, true);
  assert.equal(right.reversed, false);
});

test('shows the switch closed as soon as the player closes it', () => {
  assert.equal(describeLedCircuit({ closed: true, ledForward: false, resistorOhms: null }).closed, true);
  assert.equal(describeLedCircuit({ closed: false, ledForward: false, resistorOhms: null }).closed, false);
});

test('shows the resistor only after one is chosen', () => {
  assert.equal(describeLedCircuit({ closed: true, ledForward: true, resistorOhms: null }).hasResistor, false);
  assert.equal(describeLedCircuit({ closed: true, ledForward: true, resistorOhms: 220 }).hasResistor, true);
});

test('makes the LED brighter with lower resistance', () => {
  const high = describeLedCircuit({ closed: true, ledForward: true, resistorOhms: 220 }).brightness;
  const medium = describeLedCircuit({ closed: true, ledForward: true, resistorOhms: 330 }).brightness;
  const low = describeLedCircuit({ closed: true, ledForward: true, resistorOhms: 1000 }).brightness;

  assert.deepEqual([high, medium, low], ['high', 'medium', 'low']);
});

test('keeps the LED dark until the circuit is complete', () => {
  assert.equal(describeLedCircuit({ closed: false, ledForward: true, resistorOhms: 220 }).brightness, 0);
  assert.equal(describeLedCircuit({ closed: true, ledForward: false, resistorOhms: 220 }).brightness, 0);
  assert.equal(describeLedCircuit({ closed: true, ledForward: true, resistorOhms: null }).brightness, 0);
});
