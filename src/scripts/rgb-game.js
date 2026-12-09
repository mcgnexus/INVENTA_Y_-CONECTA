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
