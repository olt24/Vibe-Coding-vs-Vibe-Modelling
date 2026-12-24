import { TestBed } from '@angular/core/testing';
import { DateAdapter, MAT_DATE_FORMATS } from '@angular/material/core';
import { provideIsoDateAdapter } from './iso-date-adapter';

describe('ISO date adapter', () => {
  let adapter: DateAdapter<Date>;
  let input: string;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: provideIsoDateAdapter() });
    adapter = TestBed.inject(DateAdapter) as DateAdapter<Date>;
    input = TestBed.inject(MAT_DATE_FORMATS).display.dateInput;
  });

  it('reads and writes yyyy-MM-dd', () => {
    expect(adapter.parse('2027-03-05', null)).toEqual(new Date(2027, 2, 5));
    expect(adapter.parse(' 2027-3-5 ', null)).toEqual(new Date(2027, 2, 5));
    expect(adapter.format(new Date(2027, 2, 5), input)).toBe('2027-03-05');
  });

  it('refuses ambiguous text and dates that do not exist', () => {
    for (const text of ['05.03.2027', '3/5/2027', '5 March 2027', '2027-02-30', '2027-13-01', 'abc']) {
      const parsed = adapter.parse(text, null)!;
      expect(adapter.isValid(parsed)).withContext(text).toBeFalse();
    }
    expect(adapter.parse('', null)).toBeNull();
  });

  it('keeps the calendar labels readable', () => {
    const label = adapter.format(new Date(2027, 2, 5), TestBed.inject(MAT_DATE_FORMATS).display.monthYearLabel);
    expect(label).toContain('2027');
    expect(label).toContain('Mar');
  });
});
