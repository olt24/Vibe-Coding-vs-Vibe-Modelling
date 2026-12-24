import { Occurrence } from '../core/schedule.models';
import { gridRange, groupByDay, isoDate, monthGrid, monthOf, monthTitle, shiftMonth } from './calendar';

describe('calendar', () => {
  it('lays out December 2026 in weeks starting on Monday', () => {
    const grid = monthGrid({ year: 2026, month: 11 });
    expect(grid.length).toBe(5);
    expect(grid.every((w) => w.length === 7)).toBeTrue();
    expect(grid[0][0].date).toBe('2026-11-30'); // 1 December 2026 is a Tuesday
    expect(grid[0][0].inMonth).toBeFalse();
    expect(grid[0][1]).toEqual({ date: '2026-12-01', day: 1, inMonth: true });
    expect(grid[4][6].date).toBe('2027-01-03');
    expect(gridRange(grid)).toEqual({ from: '2026-11-30', to: '2027-01-03' });
  });

  it('starts a month that begins on a Monday in the first cell, and needs only four weeks for February 2027', () => {
    expect(monthGrid({ year: 2027, month: 1 }).length).toBe(4);
    expect(monthGrid({ year: 2027, month: 1 })[0][0]).toEqual({ date: '2027-02-01', day: 1, inMonth: true });
  });

  it('needs six weeks when a long month starts late in the week', () => {
    const grid = monthGrid({ year: 2027, month: 4 }); // 1 May 2027 is a Saturday
    expect(grid.length).toBe(6);
    expect(grid[0][5].date).toBe('2027-05-01');
    expect(grid[5][6].date).toBe('2027-06-06');
  });

  it('counts the days of a leap-year February', () => {
    const days = monthGrid({ year: 2028, month: 1 }).flat().filter((d) => d.inMonth);
    expect(days.length).toBe(29);
  });

  it('moves between months across the year end and names them', () => {
    expect(shiftMonth({ year: 2026, month: 11 }, 1)).toEqual({ year: 2027, month: 0 });
    expect(shiftMonth({ year: 2027, month: 0 }, -1)).toEqual({ year: 2026, month: 11 });
    expect(shiftMonth({ year: 2026, month: 5 }, 0)).toEqual({ year: 2026, month: 5 });
    expect(monthTitle({ year: 2026, month: 11 })).toBe('December 2026');
    expect(monthOf(new Date(2027, 2, 15))).toEqual({ year: 2027, month: 2 });
  });

  it('writes local dates without a time zone shift', () => {
    expect(isoDate(new Date(2027, 2, 1, 0, 0))).toBe('2027-03-01');
    expect(isoDate(new Date(2027, 11, 31, 23, 59))).toBe('2027-12-31');
  });

  it('groups occurrences by day and keeps their order', () => {
    const o = (id: number, t: string): Occurrence => ({ scheduleId: id, description: 'd', machine: 'highBay', startTime: t, exactTimeSpecified: false });
    const days = groupByDay([o(1, '2027-03-01T00:00'), o(2, '2027-03-01T05:00'), o(1, '2027-03-08T00:00')]);
    expect(Array.from(days.keys())).toEqual(['2027-03-01', '2027-03-08']);
    expect(days.get('2027-03-01')!.map((x) => x.scheduleId)).toEqual([1, 2]);
  });
});
