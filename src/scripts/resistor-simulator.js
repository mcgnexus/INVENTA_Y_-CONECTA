export const REFERENCE_MAX_CURRENT_MA = 20;
export const REFERENCE_RESISTOR_POWER_W = 0.25;

/**
 * @param {{ supplyV: number | string, ledForwardV: number | string, resistanceOhms: number | string }} circuit
 * @returns {{ currentMa: number, resistorPowerW: number, status: 'invalid' | 'insufficient-voltage' | 'over-current' | 'normal', exceedsPowerReference: boolean }}
 */
export function simulateLedCircuit({ supplyV, ledForwardV, resistanceOhms }) {
  const supply = Number(supplyV);
  const forward = Number(ledForwardV);
  const resistance = Number(resistanceOhms);

  if (
    !Number.isFinite(supply) ||
    !Number.isFinite(forward) ||
    !Number.isFinite(resistance) ||
    supply < 0 ||
    forward < 0 ||
    resistance <= 0
  ) {
    return {
      currentMa: 0,
      resistorPowerW: 0,
      status: 'invalid',
      exceedsPowerReference: false,
    };
  }

  if (supply <= forward) {
    return {
      currentMa: 0,
      resistorPowerW: 0,
      status: 'insufficient-voltage',
      exceedsPowerReference: false,
    };
  }

  const currentA = (supply - forward) / resistance;
  const currentMa = currentA * 1000;
  const resistorPowerW = currentA ** 2 * resistance;

  return {
    currentMa,
    resistorPowerW,
    status: currentMa > REFERENCE_MAX_CURRENT_MA ? 'over-current' : 'normal',
    exceedsPowerReference: resistorPowerW > REFERENCE_RESISTOR_POWER_W,
  };
}
