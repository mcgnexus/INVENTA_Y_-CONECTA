export function clampChannel(value) {
  const rounded = Math.round(Number(value) || 0);
  return Math.min(255, Math.max(0, rounded));
}

export function toHex(channels) {
  return '#' + ['r', 'g', 'b']
    .map((key) => clampChannel(channels[key]).toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();
}

export function channelFeedback(target, current, tolerance = 24) {
  return ['r', 'g', 'b'].map((key) => {
    const delta = clampChannel(current[key]) - clampChannel(target[key]);
    const status = Math.abs(delta) <= tolerance ? 'ok' : delta < 0 ? 'low' : 'high';
    return { key, status, delta };
  });
}

export function isMatch(target, current, tolerance = 24) {
  return channelFeedback(target, current, tolerance).every((channel) => channel.status === 'ok');
}

export function ledCurrentMa(supplyV, forwardV, resistance) {
  if (!resistance || resistance <= 0) return 0;
  return Math.max(0, ((supplyV - forwardV) / resistance) * 1000);
}

export const SUPPLY_VOLTAGE = 5;
export const REFERENCE_RESISTANCE = 220;
export const FORWARD_VOLTAGE = { r: 1.8, g: 2.2, b: 3.0 };

export function channelCurrentMa(channel, resistance) {
  return ledCurrentMa(SUPPLY_VOLTAGE, FORWARD_VOLTAGE[channel], resistance);
}

export function mixFromCircuit(channels, resistors) {
  const keys = ['r', 'g', 'b'];
  const effective = { r: 0, g: 0, b: 0 };
  keys.forEach((key) => {
    effective[key] = (channels[key] / 255) * channelCurrentMa(key, resistors[key]);
  });
  const peak = Math.max(effective.r, effective.g, effective.b);
  const normalized = { r: 0, g: 0, b: 0 };
  if (peak > 0) {
    keys.forEach((key) => {
      normalized[key] = Math.round((effective[key] / peak) * 255);
    });
  }
  const reference = Math.max(...keys.map((key) => channelCurrentMa(key, REFERENCE_RESISTANCE)));
  return {
    normalized,
    effective,
    brightness: Math.min(1, peak / reference),
    reference,
  };
}
