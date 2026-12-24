/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DurationUnit } from 'dtps/DurationUnit';
import { RepeatUnit } from 'dtps/RepeatUnit';
import { Schedule } from 'dtps/Schedule';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The lists beside the calendar (SCH-3) and the values of a schedule in readable form (SCH-4). Plain Java
 * that JSweet can transpile, testable on the JVM. A time is written {@code yyyy-MM-ddTHH:mm}.
 * @class
 */
export class ScheduleLists {
    /**
     * The first confirmed schedules by their next occurrence from now, soonest first.
     * @param {Schedule[]} schedules
     * @param {string} now
     * @return {Schedule[]}
     */
    public static async upcoming(schedules: Array<Schedule>, now: string): Promise<Array<Schedule>> {
        const from: number = CalendarMath.minuteStamp(now);
        const ordered: Array<Schedule> = <any>([]);
        const times: Array<number> = <any>([]);
        {
            let array = (await GemListUtil.toArraySync(await ScheduleCsv.inOrderOfCreation(schedules)));
            for(let index = 0; index < array.length; index++) {
                let schedule = array[index];
                {
                    if (schedule.isExactTimeSpecified()){
                        const next: number = ScheduleLists.next(schedule, from);
                        let position: number = 0;
                        while((position < /* size */(<number>times.length) && /* get */times[position] <= next)) {{
                            position++;
                        }};
                        /* add */ordered.splice(position, 0, schedule);
                        /* add */times.splice(position, 0, next);
                    }
                }
            }
        }
        return (await GemListUtil.toArraySync(await ScheduleLists.first(ordered)));
    }

    /**
     * The first unconfirmed schedules in the order of creation (interpretation I-8).
     * @param {Schedule[]} schedules
     * @return {Schedule[]}
     */
    public static async unconfirmed(schedules: Array<Schedule>): Promise<Array<Schedule>> {
        const found: Array<Schedule> = <any>([]);
        {
            let array = (await GemListUtil.toArraySync(await ScheduleCsv.inOrderOfCreation(schedules)));
            for(let index = 0; index < array.length; index++) {
                let schedule = array[index];
                {
                    if (!schedule.isExactTimeSpecified()){
                        /* add */(found.push(schedule)>0);
                    }
                }
            }
        }
        return (await GemListUtil.toArraySync(await ScheduleLists.first(found)));
    }

    /**
     * The date and time of the next occurrence from now.
     * @param {Schedule} schedule
     * @param {string} now
     * @return {string}
     */
    public static nextText(schedule: Schedule, now: string): string {
        const next: number = ScheduleLists.next(schedule, CalendarMath.minuteStamp(now));
        if (next >= Occurrences.none()){
            return "after the year 9999";
        }
        const day: CalendarMath.Day = CalendarMath.dayOf((<number>Math.floor(next / 1440)|0));
        return CalendarMath.formatDate(day.year, day.month, day.day) + " " + CalendarMath.formatTime(next);
    }

    public static startText(schedule: Schedule): string {
        return schedule.getStartTime().substring(0, 10) + " " + schedule.getStartTime().substring(11, 16);
    }

    public static durationText(schedule: Schedule): string {
        return ScheduleLists.counted(schedule.getDuration(), schedule.getDurationUnit() === DurationUnit.HOURS ? "hour" : "minute");
    }

    public static intervalText(schedule: Schedule): string {
        return "every " + ScheduleLists.counted(schedule.getRepeatEvery(), ScheduleLists.unitName(schedule.getRepeatUnit()));
    }

    /**
     * The labels of the lines of a schedule's details.
     * @return {string[]}
     */
    public static async detailLabels(): Promise<Array<string>> {
        const labels: Array<string> = <any>([]);
        /* add */(labels.push("Description")>0);
        /* add */(labels.push("Machine")>0);
        /* add */(labels.push("Start")>0);
        /* add */(labels.push("Duration")>0);
        /* add */(labels.push("Interval")>0);
        /* add */(labels.push("Applied to monitoring")>0);
        return labels;
    }

    public static async detail(schedule: Schedule, label: string): Promise<string> {
        if ("Description" === label){
            return schedule.getDescription();
        }
        if ("Machine" === label){
            return await MonthView.machineName(schedule.getMachine());
        }
        if ("Start" === label){
            return ScheduleLists.startText(schedule);
        }
        if ("Duration" === label){
            return ScheduleLists.durationText(schedule);
        }
        if ("Interval" === label){
            return ScheduleLists.intervalText(schedule);
        }
        return schedule.isApplyToMonitoring() ? "yes" : "no";
    }

    /*private*/ static next(schedule: Schedule, from: number): number {
        return Occurrences.next(schedule.getStartTime(), schedule.getRepeatEvery(), schedule.getRepeatUnit(), from);
    }

    /*private*/ static unitName(unit: RepeatUnit): string {
        if (unit === RepeatUnit.HOURS){
            return "hour";
        }
        if (unit === RepeatUnit.DAYS){
            return "day";
        }
        if (unit === RepeatUnit.MONTHS){
            return "month";
        }
        return unit === RepeatUnit.YEARS ? "year" : "week";
    }

    /*private*/ static counted(number: number, unit: string): string {
        return number + " " + unit + (number === 1 ? "" : "s");
    }

    /*private*/ static async first(schedules: Array<Schedule>): Promise<Array<Schedule>> {
        const first: Array<Schedule> = <any>([]);
        for(let i: number = 0; i < /* size */(<number>schedules.length) && i < DtpsUiConstants.PREVIEW_COUNT; i++) {{
            /* add */(first.push(/* get */schedules[i])>0);
        };}
        return first;
    }
}
ScheduleLists["__class"] = "gui.logic.ScheduleLists";




import { DtpsUiConstants } from './DtpsUiConstants';


import { MonthView } from './MonthView';


import { Occurrences } from './Occurrences';


import { ScheduleCsv } from './ScheduleCsv';


import { CalendarMath } from './CalendarMath';

