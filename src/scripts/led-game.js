export function evaluateLedCircuit({ closed, ledForward, resistorOhms }) {
  if (!closed) return 'open';
  if (!ledForward) return 'reversed';
  if (!resistorOhms || resistorOhms < 220) return 'resistor';
  return 'lit';
}

function brightnessFor(resistorOhms) {
  if (resistorOhms <= 220) return 'high';
  if (resistorOhms <= 330) return 'medium';
  return 'low';
}

export function describeLedCircuit(state) {
  const status = evaluateLedCircuit(state);
  return {
    status,
    closed: Boolean(state.closed),
    reversed: !state.ledForward,
    hasResistor: Boolean(state.resistorOhms),
    brightness: status === 'lit' ? brightnessFor(state.resistorOhms) : 0,
  };
}
