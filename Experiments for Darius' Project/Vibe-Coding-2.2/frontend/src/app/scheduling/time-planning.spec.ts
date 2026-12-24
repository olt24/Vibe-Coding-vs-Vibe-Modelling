import { HourView, TimelineView } from '../core/schedule.models';
import { draftOf, errorRateLabel, hourLabel, sameDraft, timelineChart } from './time-planning';

const hour = (date: string, from: string, to: string, throughput: number, errorRate: number): HourView => ({ date, from, to, throughput, errorRate, score: 1 });

function view(): TimelineView {
  return {
    machine: 'highBay', year: 2026, month: 12,
    points: Array.from({ length: 48 }, (_, i) => ({ time: `2026-12-0${1 + Math.floor(i / 24)}T${String(i % 24).padStart(2, '0')}:00`, throughput: 100 + i, errorRate: 1, score: 100 })),
    best: hour('2026-12-01', '03:00', '04:00', 30, 2.5), secondBest: hour('2026-12-02', '00:00', '01:00', 40, 2.1),
  };
}

describe('time planning helpers', () => {
  it('writes an hour as date and one-hour range', () => {
    expect(hourLabel(hour('2026-12-06', '00:00', '01:00', 1, 1))).toBe('2026-12-06 00:00-01:00');
  });

  it('writes the error rate with two decimals and a percent sign', () => {
    expect(errorRateLabel(2.1)).toBe('2.10 %');
    expect(errorRateLabel(0)).toBe('0.00 %');
    expect(errorRateLabel(2.35)).toBe('2.35 %');
  });

  it('makes a draft of an hour and compares drafts by machine, date and start', () => {
    const a = draftOf('HighBay #1', hour('2026-12-01', '03:00', '04:00', 30, 2.5));
    expect(a).toEqual({ machine: 'HighBay #1', date: '2026-12-01', from: '03:00', to: '04:00', throughput: 30, errorRate: 2.5 });
    expect(sameDraft(a, { ...a, throughput: 99 })).toBeTrue();
    expect(sameDraft(a, { ...a, from: '04:00' })).toBeFalse();
    expect(sameDraft(a, { ...a, machine: 'SortingLine #1' })).toBeFalse();
  });

  it('draws the whole month as one line with the two best hours marked on it', () => {
    const chart = timelineChart(view());
    const [line, best, second] = chart.data as { x: string[]; y: number[]; name: string }[];
    expect(line.x.length).toBe(48);
    expect(line.x[0]).toBe('2026-12-01T00:00');
    expect(best.name).toBe('Best hour');
    expect(best.x).toEqual(['2026-12-01T03:00']);
    expect(best.y).toEqual([30]);
    expect(second.x).toEqual(['2026-12-02T00:00']);
    expect(second.y).toEqual([40]);
  });
});
