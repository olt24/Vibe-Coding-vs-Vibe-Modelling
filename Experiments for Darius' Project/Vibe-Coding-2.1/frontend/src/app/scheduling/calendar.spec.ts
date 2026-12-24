import { addMonths, gridDays, monthOf, monthTitle } from './calendar';

describe('calendar arithmetic', () => {
  it('covers a month with whole weeks starting on Monday', () => {
    const march = gridDays({ year: 2026, month: 2 });

    expect(march[0]).toBe('2026-02-23');
    expect(march[march.length - 1]).toBe('2026-04-05');
    expect(march.length).toBe(42);
  });

  it('needs only four weeks for a February that starts on Monday', () => {
    const february = gridDays({ year: 2027, month: 1 });

    expect([february[0], february[february.length - 1], february.length]).toEqual(['2027-02-01', '2027-02-28', 28]);
  });

  it('knows leap days', () => {
    expect(gridDays({ year: 2028, month: 1 })).toContain('2028-02-29');
  });

  it('moves between months across years', () => {
    expect(addMonths({ year: 2026, month: 11 }, 1)).toEqual({ year: 2027, month: 0 });
    expect(addMonths({ year: 2026, month: 0 }, -1)).toEqual({ year: 2025, month: 11 });
    expect(monthOf('2026-03-04')).toEqual({ year: 2026, month: 2 });
    expect(monthTitle({ year: 2026, month: 2 })).toBe('March 2026');
  });
});
