import { Injectable, Provider } from '@angular/core';
import { DateAdapter, MAT_DATE_FORMATS, MAT_NATIVE_DATE_FORMATS, MatDateFormats, NativeDateAdapter } from '@angular/material/core';

/** Marks the format of a date input, as opposed to the labels of the calendar popup. */
const ISO = 'yyyy-MM-dd';

/**
 * Dates in inputs are written and read as yyyy-MM-dd only. The native adapter guesses the meaning of typed
 * text (05.03.2027 becomes 3 May); this one refuses anything else instead.
 */
@Injectable()
export class IsoDateAdapter extends NativeDateAdapter {
  override parse(value: unknown): Date | null {
    if (typeof value !== 'string' || value.trim() === '') {
      return null;
    }
    const match = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(value.trim());
    if (!match) {
      return this.invalid();
    }
    const [year, month, day] = [Number(match[1]), Number(match[2]) - 1, Number(match[3])];
    const date = new Date(year, month, day);
    // Date rolls 30 February over into March, which would again be a guess
    return date.getMonth() === month && date.getDate() === day ? date : this.invalid();
  }

  override format(date: Date, displayFormat: object | string): string {
    if (displayFormat === ISO) {
      const two = (n: number) => String(n).padStart(2, '0');
      return `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`;
    }
    return super.format(date, displayFormat as object);
  }
}

export const ISO_DATE_FORMATS: MatDateFormats = {
  parse: MAT_NATIVE_DATE_FORMATS.parse,
  display: { ...MAT_NATIVE_DATE_FORMATS.display, dateInput: ISO },
};

export function provideIsoDateAdapter(): Provider[] {
  return [
    { provide: DateAdapter, useClass: IsoDateAdapter },
    { provide: MAT_DATE_FORMATS, useValue: ISO_DATE_FORMATS },
  ];
}
