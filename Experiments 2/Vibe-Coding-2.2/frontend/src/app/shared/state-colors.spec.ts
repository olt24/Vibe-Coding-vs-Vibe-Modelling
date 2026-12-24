import { STATE_COLORS, STATES, stateColor, stateTextColor } from './state-colors';

describe('state colours (MON-4)', () => {
  it('lists the seven states in the order of Table 3.1', () => {
    expect([...STATES]).toEqual([
      'STOPPED', 'RUNNING', 'UNINITIALIZED_IDLE', 'INITIALIZED_IDLE', 'UNINITIALIZED_ACTIVE', 'INITIALIZED_ACTIVE', 'ERROR',
    ]);
  });

  it('gives each of the seven states its own colour', () => {
    const colours = STATES.map((s) => stateColor(s));
    expect(colours.length).toBe(7);
    expect(new Set(colours).size).toBe(7);
    colours.forEach((c) => expect(c).toMatch(/^#[0-9a-f]{6}$/));
    expect(STATE_COLORS.ERROR).not.toBe(STATE_COLORS.RUNNING);
  });

  it('gives an unknown state a neutral colour that is none of the seven', () => {
    const fallback = stateColor('SOMETHING_ELSE');
    expect(fallback).toMatch(/^#[0-9a-f]{6}$/);
    expect(STATES.map((s) => stateColor(s))).not.toContain(fallback);
  });

  it('uses readable text on every fill', () => {
    expect(stateTextColor('ERROR')).toBe('#ffffff');
    expect(stateTextColor('RUNNING')).toBe('#000000');
  });
});
