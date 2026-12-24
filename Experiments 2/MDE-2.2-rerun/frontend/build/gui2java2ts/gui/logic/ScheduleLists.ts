/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { RepeatUnit } from 'dtps/RepeatUnit';
import { Schedule } from 'dtps/Schedule';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The two lists beside the calendar (SCH-3, I-4, I-8). JSweet-safe.
 * @class
 */
export class ScheduleLists {
    /**
     * The moment of {@code yyyy-MM-ddTHH:mm:ss}.
     * @param {string} now
     * @return {number}
     */
    public static momentOfNow(now: string): number {
        return CalendarDates.moment(now) + RunForm.wholeNumber(now.substring(17, 19)) / 60.0;
    }

    /*private*/ static next(schedule: Schedule, now: string): number {
        return CalendarDates.next(CalendarDates.moment(schedule.getStartTime()), schedule.getRepeatEvery(), schedule.getRepeatUnit(), ScheduleLists.momentOfNow(now));
    }

    /**
     * The confirmed schedules that occur next, the earliest first, then the oldest.
     * @param {Schedule[]} schedules
     * @param {string} now
     * @return {Schedule[]}
     */
    public static async nextConfirmed(schedules: Array<Schedule>, now: string): Promise<Array<Schedule>> {
        const ordered: Array<Schedule> = <any>([]);
        const moments: Array<number> = <any>([]);
        {
            let array = (await GemListUtil.toArraySync(await ScheduleCsv.inOrderOfCreation(schedules)));
            for(let index = 0; index < array.length; index++) {
                let schedule = array[index];
                {
                    if (!schedule.isExactTimeSpecified()){
                        continue;
                    }
                    const at: number = ScheduleLists.next(schedule, now);
                    if (at > CalendarDates.latest()){
                        continue;
                    }
                    let position: number = 0;
                    while((position < /* size */(<number>ordered.length) && /* get */moments[position] <= at)) {{
                        position++;
                    }};
                    /* add */ordered.splice(position, 0, schedule);
                    /* add */moments.splice(position, 0, at);
                }
            }
        }
        return (await GemListUtil.toArraySync(await ScheduleLists.first(ordered)));
    }

    /**
     * The unconfirmed schedules, the oldest first.
     * @param {Schedule[]} schedules
     * @return {Schedule[]}
     */
    public static async unconfirmed(schedules: Array<Schedule>): Promise<Array<Schedule>> {
        const open: Array<Schedule> = <any>([]);
        {
            let array = (await GemListUtil.toArraySync(await ScheduleCsv.inOrderOfCreation(schedules)));
            for(let index = 0; index < array.length; index++) {
                let schedule = array[index];
                {
                    if (!schedule.isExactTimeSpecified()){
                        /* add */(open.push(schedule)>0);
                    }
                }
            }
        }
        return (await GemListUtil.toArraySync(await ScheduleLists.first(open)));
    }

    /**
     * The date and time of the next occurrence, {@code yyyy-MM-dd HH:mm}.
     * @param {string} startTime
     * @param {number} every
     * @param {RepeatUnit} unit
     * @param {string} now
     * @return {string}
     */
    public static nextText(startTime: string, every: number, unit: RepeatUnit, now: string): string {
        const at: number = CalendarDates.next(CalendarDates.moment(startTime), every, unit, ScheduleLists.momentOfNow(now));
        if (at > CalendarDates.latest()){
            return "";
        }
        return CalendarDates.dateOf((<number>Math.floor(at / CalendarDates.MINUTES_PER_DAY)|0)) + " " + CalendarDates.timeOf(at);
    }

    /*private*/ static async first(schedules: Array<Schedule>): Promise<Array<Schedule>> {
        const first: Array<Schedule> = <any>([]);
        for(let i: number = 0; i < /* size */(<number>schedules.length) && i < UiConstants.PREVIEW_COUNT; i++) {{
            /* add */(first.push(/* get */schedules[i])>0);
        };}
        return first;
    }
}
ScheduleLists["__class"] = "gui.logic.ScheduleLists";




import { UiConstants } from './UiConstants';


import { ScheduleCsv } from './ScheduleCsv';


import { RunForm } from './RunForm';


import { CalendarDates } from './CalendarDates';

