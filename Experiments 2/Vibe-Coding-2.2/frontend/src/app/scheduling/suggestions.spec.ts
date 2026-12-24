import { SlotView, SuggestionsView } from '../core/schedule.models';
import { chartOf, depletionLabel, hourRanges, minuteOf, slotRange } from './suggestions';

const slot = (start: string, end: string, depletion: number): SlotView => ({ start, end, depletionPercent: depletion, distance: 0 });

function view(patch: Partial<SuggestionsView> = {}): SuggestionsView {
  return {
    durationMinutes: 120, windowStart: '08:00', windowEnd: '16:00', profile: Array.from({ length: 1440 }, (_, i) => i / 14.4),
    best: slot('23:00', '01:00', 6.25), alternative: slot('00:15', '02:15', 15.52), ...patch,
  };
}

describe('suggestions', () => {
  it('writes a slot as a range and its depletion in whole percent', () => {
    expect(slotRange(slot('23:00', '01:00', 6.25))).toBe('23:00-01:00');
    expect(depletionLabel(slot('23:00', '01:00', 6.25))).toBe('6 %');
    expect(depletionLabel(slot('00:15', '02:15', 15.52))).toBe('16 %');
    expect(depletionLabel(slot('00:30', '01:30', 12.4))).toBe('12 %');
    expect(depletionLabel(slot('23:30', '00:30', 3.13))).toBe('3 %');
  });

  it('turns a time into minutes', () => {
    expect(minuteOf('00:00')).toBe(0);
    expect(minuteOf('23:45')).toBe(1425);
  });

  it('gives one hour range for an area inside the day and two for one that wraps', () => {
    expect(hourRanges(480, 480)).toEqual([[8, 16]]);
    expect(hourRanges(1380, 120)).toEqual([[23, 24], [0, 1]]);
    expect(hourRanges(0, 1440)).toEqual([[0, 24]]);
    expect(hourRanges(600, 5000)).toEqual([[0, 24]]);
    expect(hourRanges(1380, 60)).toEqual([[23, 24]]);
  });

  it('draws the profile as one line of 1440 points on a 0 to 24 hour axis', () => {
    const chart = chartOf(view());
    const line = chart.data[0] as { x: number[]; y: number[] };
    expect(line.x.length).toBe(1440);
    expect(line.y.length).toBe(1440);
    expect(line.x[0]).toBe(0);
    expect(line.x[1439]).toBeCloseTo(23.983, 3);
    expect((chart.layout['xaxis'] as { range: number[] }).range).toEqual([0, 24]);
  });

  it('shades the window and both slots, each wrapping area as two', () => {
    const shapes = chartOf(view()).layout['shapes'] as { x0: number; x1: number; fillcolor: string }[];
    // window 08-16, best 23-01 (two areas), alternative 00:15-02:15
    expect(shapes.map((s) => [s.x0, s.x1])).toEqual([[8, 16], [23, 24], [0, 1], [0.25, 2.25]]);
    expect(new Set(shapes.map((s) => s.fillcolor)).size).toBe(3);
  });

  it('shades a window that wraps past midnight as two areas and leaves out a missing alternative', () => {
    const shapes = chartOf(view({ windowStart: '22:00', windowEnd: '06:00', alternative: null, best: slot('13:30', '14:30', 3), durationMinutes: 60 })).layout['shapes'] as { x0: number; x1: number }[];
    expect(shapes.map((s) => [s.x0, s.x1])).toEqual([[22, 24], [0, 6], [13.5, 14.5]]);
  });

  it('shades the whole day for a window whose start equals its end', () => {
    const shapes = chartOf(view({ windowStart: '09:00', windowEnd: '09:00' })).layout['shapes'] as { x0: number; x1: number }[];
    expect(shapes[0]).toEqual(jasmine.objectContaining({ x0: 0, x1: 24 }));
  });
});
