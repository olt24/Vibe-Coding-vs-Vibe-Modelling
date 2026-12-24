import { monthGrid, monthOf, monthTitle, shiftMonth } from './calendar';

describe('calendar', () => {
  it('covers a month with weeks from Monday to Sunday', () => {
    const weeks = monthGrid({ year: 2026, month: 11 }); // December 2026 starts on a Tuesday
    expect(weeks[0][0]).toBe('2026-11-30');
    expect(weeks[0][1]).toBe('2026-12-01');
    expect(weeks.length).toBe(5);
    expect(weeks[4][6]).toBe('2027-01-03');
    expect(weeks.every((w) => w.length === 7)).toBeTrue();
  });

  it('handles a month that fits four weeks and one that needs six', () => {
    expect(monthGrid({ year: 2027, month: 1 }).length).toBe(4); // February 2027 starts on a Monday
    expect(monthGrid({ year: 2027, month: 7 }).length).toBe(6); // August 2027 starts on a Sunday
  });

  it('moves between months across years', () => {
    expect(shiftMonth({ year: 2026, month: 11 }, 1)).toEqual({ year: 2027, month: 0 });
    expect(shiftMonth({ year: 2027, month: 0 }, -1)).toEqual({ year: 2026, month: 11 });
    expect(monthOf('2027-03-05')).toEqual({ year: 2027, month: 2 });
    expect(monthTitle({ year: 2027, month: 2 })).toBe('March 2027');
  });
});
