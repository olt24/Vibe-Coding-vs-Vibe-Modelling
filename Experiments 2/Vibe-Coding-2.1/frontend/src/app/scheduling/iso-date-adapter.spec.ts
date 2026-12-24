import { TestBed } from '@angular/core/testing';

import { ISO_DATE_FORMATS, IsoDateAdapter, toIsoDate } from './iso-date-adapter';

describe('IsoDateAdapter', () => {
  let adapter: IsoDateAdapter;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [IsoDateAdapter] });
    adapter = TestBed.inject(IsoDateAdapter);
  });

  it('reads and writes dates as yyyy-MM-dd', () => {
    const date = adapter.parse('2026-03-04')!;

    expect([date.getFullYear(), date.getMonth(), date.getDate()]).toEqual([2026, 2, 4]);
    expect(adapter.format(date, ISO_DATE_FORMATS.display.dateInput)).toBe('2026-03-04');
    expect(toIsoDate(date)).toBe('2026-03-04');
  });

  it('refuses other writings and days that do not exist', () => {
    for (const text of ['4.3.2026', '03/04/2026', '2026-3-4', '2026-02-30', 'tomorrow']) {
      expect(adapter.isValid(adapter.parse(text)!)).withContext(text).toBeFalse();
    }
    expect(adapter.parse('')).toBeNull();
  });

  it('starts weeks on Monday', () => {
    expect(adapter.getFirstDayOfWeek()).toBe(1);
  });
});
