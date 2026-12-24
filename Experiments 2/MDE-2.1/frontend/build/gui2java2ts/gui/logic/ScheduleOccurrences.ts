/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The occurrences of a schedule (SRS SCH-2; Interpretations I-4 to I-6): the start plus k times its
 * interval, from the start up to and including the start plus two years. Occurrence k is computed
 * from the start. Hours, days and weeks are wall-clock minutes; months and years keep the day of the
 * month of the start and use the last day of a shorter month. Plain Java that also runs in the browser.
 * @class
 */
export class ScheduleOccurrences {
    /**
     * The calendar horizon in months (SRS CALENDAR_HORIZON, two years).
     */
    public static HORIZON_MONTHS: number = 24;

    /**
     * The last occurrence that may be shown: the start plus two years, with the start's time of day.
     * @param {number} startMinutes
     * @return {number}
     */
    public static horizonEnd(startMinutes: number): number {
        const startDay: number = ScheduleDates.dayOf(startMinutes);
        const date: number[] = ScheduleDates.civilFromDays(startDay);
        const endDay: number = ScheduleDates.addMonths(date[0], date[1], date[2], ScheduleOccurrences.HORIZON_MONTHS);
        return endDay * ScheduleDates.MINUTES_PER_DAY + ScheduleDates.minuteOfDay(startMinutes);
    }

    /**
     * The length of a fixed interval unit in minutes, 0 for months and years or an unknown unit.
     * @param {string} unit
     * @return {number}
     */
    public static unitMinutes(unit: string): number {
        if ("hours" === unit){
            return 60;
        }
        if ("days" === unit){
            return ScheduleDates.MINUTES_PER_DAY;
        }
        return "weeks" === unit ? 7 * ScheduleDates.MINUTES_PER_DAY : 0;
    }

    /**
     * The minute number of occurrence k.
     * @param {number} startMinutes
     * @param {number} every
     * @param {string} unit
     * @param {number} k
     * @return {number}
     */
    public static occurrence(startMinutes: number, every: number, unit: string, k: number): number {
        const step: number = ScheduleOccurrences.unitMinutes(unit);
        if (step > 0){
            return startMinutes + k * every * step;
        }
        const date: number[] = ScheduleDates.civilFromDays(ScheduleDates.dayOf(startMinutes));
        const months: number = k * every * ("years" === unit ? 12 : 1);
        const day: number = ScheduleDates.addMonths(date[0], date[1], date[2], months);
        return day * ScheduleDates.MINUTES_PER_DAY + ScheduleDates.minuteOfDay(startMinutes);
    }

    /**
     * The occurrences, as minute numbers in ascending order, that fall into [from, to] and are not
     * after the horizon. Occurrences before the start do not exist. Only the ones in the range are
     * computed, so an hourly schedule costs no more than its occurrences in the range.
     * @param {number} startMinutes
     * @param {number} every
     * @param {string} unit
     * @param {number} from
     * @param {number} to
     * @return {number[]}
     */
    public static async between(startMinutes: number, every: number, unit: string, from: number, to: number): Promise<Array<number>> {
        const found: Array<number> = <any>([]);
        if (startMinutes < 0 || every < 1 || to < from){
            return found;
        }
        const last: number = Math.min(to, ScheduleOccurrences.horizonEnd(startMinutes));
        const step: number = ScheduleOccurrences.unitMinutes(unit);
        if (step > 0){
            const stride: number = every * step;
            const first: number = from <= startMinutes ? 0 : (n => n<0?Math.ceil(n):Math.floor(n))(<number>Math.ceil(<number>(from - startMinutes) / <number>stride));
            for(let k: number = first; startMinutes + k * stride <= last; k++) {{
                /* add */(found.push(startMinutes + k * stride)>0);
            };}
            return found;
        }
        if (!("months" === unit) && !("years" === unit)){
            return found;
        }
        for(let k: number = 0; ScheduleOccurrences.occurrence(startMinutes, every, unit, k) <= last; k++) {{
            const minutes: number = ScheduleOccurrences.occurrence(startMinutes, every, unit, k);
            if (minutes >= from){
                /* add */(found.push(minutes)>0);
            }
        };}
        return found;
    }

    /**
     * The first occurrence at or after now (Interpretation I-4): the unlimited series, so the horizon
     * of the calendar does not apply. -1 if the schedule has no valid start or interval.
     * @param {number} startMinutes
     * @param {number} every
     * @param {string} unit
     * @param {number} now
     * @return {number}
     */
    public static nextAtOrAfter(startMinutes: number, every: number, unit: string, now: number): number {
        if (startMinutes < 0 || every < 1){
            return -1;
        }
        if (now <= startMinutes){
            return startMinutes;
        }
        const step: number = ScheduleOccurrences.unitMinutes(unit);
        if (step > 0){
            const stride: number = every * step;
            const k: number = (n => n<0?Math.ceil(n):Math.floor(n))(<number>Math.ceil(<number>(now - startMinutes) / <number>stride));
            return startMinutes + k * stride;
        }
        if (!("months" === unit) && !("years" === unit)){
            return -1;
        }
        const unitMonths: number = every * ("years" === unit ? 12 : 1);
        const start: number[] = ScheduleDates.civilFromDays(ScheduleDates.dayOf(startMinutes));
        const today: number[] = ScheduleDates.civilFromDays(ScheduleDates.dayOf(now));
        const monthsBetween: number = ScheduleDates.monthNumber(today[0], today[1]) - ScheduleDates.monthNumber(start[0], start[1]);
        let k: number = Math.max(0, (n => n<0?Math.ceil(n):Math.floor(n))(<number>Math.floor(<number>monthsBetween / <number>unitMonths)) - 1);
        while((ScheduleOccurrences.occurrence(startMinutes, every, unit, k) < now)) {{
            k++;
        }};
        return ScheduleOccurrences.occurrence(startMinutes, every, unit, k);
    }

    /**
     * Every occurrence of a schedule within the horizon.
     * @param {number} startMinutes
     * @param {number} every
     * @param {string} unit
     * @return {number[]}
     */
    public static async all(startMinutes: number, every: number, unit: string): Promise<Array<number>> {
        return (await GemListUtil.toArraySync(await ScheduleOccurrences.between(startMinutes, every, unit, startMinutes, ScheduleOccurrences.horizonEnd(startMinutes))));
    }
}
ScheduleOccurrences["__class"] = "gui.logic.ScheduleOccurrences";




import { ScheduleDates } from './ScheduleDates';

