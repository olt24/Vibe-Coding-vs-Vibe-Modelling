import { Injectable } from '@angular/core';
import { MAT_NATIVE_DATE_FORMATS, MatDateFormats, NativeDateAdapter } from '@angular/material/core';

const ISO_INPUT = 'yyyy-MM-dd';

/** The formats of the native adapter, except that inputs hold `yyyy-MM-dd`. */
export const ISO_DATE_FORMATS: MatDateFormats = {
  parse: MAT_NATIVE_DATE_FORMATS.parse,
  display: { ...MAT_NATIVE_DATE_FORMATS.display, dateInput: ISO_INPUT }
};

/** A date of the browser as `yyyy-MM-dd`, taken in its own time zone, as it was picked. */
export function toIsoDate(date: Date): string {
  const two = (value: number) => String(value).padStart(2, '0');
  return `${String(date.getFullYear()).padStart(4, '0')}-${two(date.getMonth() + 1)}-${two(date.getDate())}`;
}

/**
 * The native date adapter, writing and reading typed dates as `yyyy-MM-dd` only, so that none is read by a
 * guess; weeks start on Monday.
 */
@Injectable()
export class IsoDateAdapter extends NativeDateAdapter {
  override parse(value: unknown): Date | null {
    if (typeof value !== 'string' || !value.trim()) {
      return null;
    }
    const parts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
    if (!parts) {
      return this.invalid();
    }
    const [year, month, day] = parts.slice(1).map(Number);
    const date = new Date(2000, 0, 1);
    date.setFullYear(year, month - 1, day);
    return date.getMonth() === month - 1 && date.getDate() === day ? date : this.invalid();
  }

  override format(date: Date, displayFormat: object | string): string {
    return displayFormat === ISO_INPUT ? toIsoDate(date) : super.format(date, displayFormat as object);
  }

  override getFirstDayOfWeek(): number {
    return 1;
  }
}
