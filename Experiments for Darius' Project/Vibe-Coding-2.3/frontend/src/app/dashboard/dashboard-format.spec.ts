import { Machine } from '../core/models';
import { formatHealth, formatTotal, healthBand, PREVIEW_COUNT, previewMachines } from './dashboard-format';
import { ALL_STATES, stateColor, STATE_COLORS } from '../shared/state-colors';

function m(id: number, lineIndex: number, registrationIndex: number): Machine {
  return {
    id, machineId: 'M' + id, lineIndex, registrationIndex, name: 'HighBay', displayName: 'M' + id, mqttTopic: 't',
    state: 'STOPPED', temperature: 50, rpm: 100, co2PerEvent: 1, electricityKwhPerEvent: 1, lastMaintenance: 'Never',
    maintenanceDue: 'Unknown',
  };
}

describe('health score display', () => {
  it('distinguishes the bands at their boundaries', () => {
    expect(healthBand(100)).toBe('good');
    expect(healthBand(80)).toBe('good');
    expect(healthBand(79)).toBe('fair');
    expect(healthBand(50)).toBe('fair');
    expect(healthBand(49)).toBe('poor');
    expect(healthBand(0)).toBe('poor');
  });

  it('treats -1 as unknown', () => {
    expect(healthBand(-1)).toBe('unknown');
    expect(formatHealth(-1)).toBe('N/A');
  });

  it('shows a known score as a percentage', () => {
    expect(formatHealth(63)).toBe('63 %');
    expect(formatHealth(0)).toBe('0 %');
    expect(formatHealth(100)).toBe('100 %');
  });
});

describe('totals', () => {
  it('shows two decimals with the unit', () => {
    expect(formatTotal(41000, 'g')).toBe('41000.00 g');
    expect(formatTotal(109.21, 'kWh')).toBe('109.21 kWh');
    expect(formatTotal(0, 'g')).toBe('0.00 g');
    expect(formatTotal(5, 'kWh')).toBe('5.00 kWh');
  });
});

describe('machine preview', () => {
  it('lists the first three machines in registration order, not line order', () => {
    // line order 0..5 with registration indexes as in the delivered configuration
    const machines = [m(10, 0, 3), m(11, 1, 4), m(12, 2, 0), m(13, 3, 5), m(14, 4, 2), m(15, 5, 1)];
    expect(PREVIEW_COUNT).toBe(3);
    expect(previewMachines(machines).map((x) => x.id)).toEqual([12, 15, 14]);
  });

  it('copes with fewer machines than the preview size', () => {
    expect(previewMachines([m(1, 0, 0)]).length).toBe(1);
    expect(previewMachines([])).toEqual([]);
  });
});

describe('state colours', () => {
  it('has seven pairwise distinct colours, one per state', () => {
    expect(ALL_STATES.length).toBe(7);
    const fills = ALL_STATES.map((s) => stateColor(s).fill);
    expect(new Set(fills).size).toBe(7);
    expect(Object.keys(STATE_COLORS).length).toBe(7);
  });

  it('has a text colour for every state and a fallback for unknown ones', () => {
    for (const s of ALL_STATES) {
      expect(stateColor(s).text).toMatch(/^#[0-9a-f]{6}$/);
    }
    expect(stateColor('SOMETHING').fill).toBe('#e0e0e0');
    expect(ALL_STATES.map((s) => stateColor(s).fill)).not.toContain('#e0e0e0');
  });
});
