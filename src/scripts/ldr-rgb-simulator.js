const LDR_R10_OHMS = 15000;
const LDR_REFERENCE_LUX = 10;
const LDR_GAMMA = 0.7;
const SUPPLY_V = 5;
const DISPLAY_REFERENCE_CURRENT_MA = 10;

const CHANNELS = {
  r: { seriesResistanceOhms: 820, ledForwardV: 2.0 },
  g: { seriesResistanceOhms: 330, ledForwardV: 3.1 },
  b: { seriesResistanceOhms: 330, ledForwardV: 3.1 },
};

/** @param {number | string} lux @returns {number} */
export function ldrResistanceOhms(lux) {
  const value = Number(lux);
  const safeLux = Number.isFinite(value) && value >= 1 ? value : 1;
  return LDR_R10_OHMS * (safeLux / LDR_REFERENCE_LUX) ** -LDR_GAMMA;
}

/**
 * @typedef {'r' | 'g' | 'b'} ChannelKey
 * @typedef {{ lux: number, resistanceOhms: number, currentMa: number, intensity: number }} ChannelResult
 * @param {{ r: number | string, g: number | string, b: number | string }} luxByChannel
 * @returns {{ channels: Record<ChannelKey, ChannelResult>, color: Record<ChannelKey, number> }}
 */
export function simulateLdrRgb(luxByChannel) {
  /** @type {Record<ChannelKey, ChannelResult>} */
  const channels = /** @type {Record<ChannelKey, ChannelResult>} */ ({});
  /** @type {Record<ChannelKey, number>} */
  const color = /** @type {Record<ChannelKey, number>} */ ({});
  /** @type {ChannelKey[]} */
  const channelKeys = ['r', 'g', 'b'];

  for (const key of channelKeys) {
    const config = CHANNELS[key];
    const luxValue = Number(luxByChannel?.[key]);
    const lux = Number.isFinite(luxValue) && luxValue >= 1 ? luxValue : 1;
    const resistanceOhms = ldrResistanceOhms(lux);
    const currentMa = Math.max(
      0,
      ((SUPPLY_V - config.ledForwardV) / (config.seriesResistanceOhms + resistanceOhms)) * 1000,
    );
    const intensity = Math.min(255, Math.round((currentMa / DISPLAY_REFERENCE_CURRENT_MA) * 255));

    channels[key] = { lux, resistanceOhms, currentMa, intensity };
    color[key] = intensity;
  }

  return { channels, color };
}
