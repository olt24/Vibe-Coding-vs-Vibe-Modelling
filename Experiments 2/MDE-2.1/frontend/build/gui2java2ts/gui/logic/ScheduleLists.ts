/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { Schedule } from 'dtps/Schedule';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The two lists beside the calendar (SRS SCH-3): the confirmed schedules by their next occurrence and
 * the unconfirmed ones in the order of their creation (Interpretations I-4 and I-8), and the texts of
 * their entries. Plain Java that also runs in the browser; everything accepts schedules whose values
 * have not arrived yet.
 * @class
 */
export class ScheduleLists {
    /**
     * The next occurrence of a schedule at or after now (minute numbers), from the unlimited series; -1
     * if the schedule has no valid start or interval.
     * @param {Schedule} schedule
     * @param {number} now
     * @return {number}
     */
    public static nextOccurrence(schedule: Schedule, now: number): number {
        if (schedule == null || schedule.getStartTime() == null){
            return -1;
        }
        return ScheduleOccurrences.nextAtOrAfter(ScheduleDates.parseMinutes(schedule.getStartTime()), schedule.getRepeatEvery(), ScheduleCalendar.unitText(schedule), now);
    }

    /**
     * Up to limit confirmed schedules, soonest next occurrence first; schedules with the same next
     * occurrence keep the order of their creation (the identifier). Unconfirmed ones are not listed.
     * @param {Schedule[]} schedules
     * @param {number} now
     * @param {number} limit
     * @return {Schedule[]}
     */
    public static async confirmed(schedules: Array<Schedule>, now: number, limit: number): Promise<Array<Schedule>> {
        const sorted: Array<Schedule> = <any>([]);
        const nexts: Array<number> = <any>([]);
        if (schedules == null){
            return sorted;
        }
        for(let index = 0; index < schedules.length; index++) {
            let schedule = schedules[index];
            {
                const next: number = ScheduleLists.nextOccurrence(schedule, now);
                if (!schedule.isExactTimeSpecified() || next < 0){
                    continue;
                }
                let at: number = 0;
                while((at < /* size */(<number>sorted.length) && (/* get */nexts[at] < next || (/* get */nexts[at] === next && /* get */sorted[at].getGemId() <= schedule.getGemId())))) {{
                    at++;
                }};
                /* add */sorted.splice(at, 0, schedule);
                /* add */nexts.splice(at, 0, next);
            }
        }
        return (await GemListUtil.toArraySync(await ScheduleLists.first(sorted, limit)));
    }

    /**
     * Up to limit unconfirmed schedules in the order of their creation, the oldest first.
     * @param {Schedule[]} schedules
     * @param {number} limit
     * @return {Schedule[]}
     */
    public static async unconfirmed(schedules: Array<Schedule>, limit: number): Promise<Array<Schedule>> {
        const sorted: Array<Schedule> = <any>([]);
        if (schedules == null){
            return sorted;
        }
        for(let index = 0; index < schedules.length; index++) {
            let schedule = schedules[index];
            {
                if (schedule.isExactTimeSpecified()){
                    continue;
                }
                let at: number = 0;
                while((at < /* size */(<number>sorted.length) && /* get */sorted[at].getGemId() <= schedule.getGemId())) {{
                    at++;
                }};
                /* add */sorted.splice(at, 0, schedule);
            }
        }
        return (await GemListUtil.toArraySync(await ScheduleLists.first(sorted, limit)));
    }

    /*private*/ static async first(sorted: Array<Schedule>, limit: number): Promise<Array<Schedule>> {
        const shown: Array<Schedule> = <any>([]);
        for(let i: number = 0; i < /* size */(<number>sorted.length) && i < limit; i++) {{
            /* add */(shown.push(/* get */sorted[i])>0);
        };}
        return shown;
    }

    /**
     * "30 minutes", "1 hour".
     * @param {Schedule} schedule
     * @return {string}
     */
    public static durationText(schedule: Schedule): string {
        if (schedule == null){
            return "";
        }
        return ScheduleLists.count(schedule.getDuration(), ScheduleCalendar.durationUnitText(schedule));
    }

    /**
     * "1 week", "3 days": the unit is given in the plural.
     * @param {number} number
     * @param {string} pluralUnit
     * @return {string}
     */
    public static count(number: number, pluralUnit: string): string {
        if (pluralUnit == null || pluralUnit.length === 0){
            return "" + number;
        }
        const unit: string = number === 1 ? pluralUnit.substring(0, pluralUnit.length - 1) : pluralUnit;
        return number + " " + unit;
    }

    /**
     * The entry of a confirmed schedule: "Belt check: ConveyorBelt #1, 30 minutes, 2026-12-24 08:00".
     * @param {Schedule} schedule
     * @param {number} now
     * @return {string}
     */
    public static confirmedText(schedule: Schedule, now: number): string {
        if (schedule == null || schedule.getDescription() == null){
            return "";
        }
        const next: number = ScheduleLists.nextOccurrence(schedule, now);
        const when: string = next < 0 ? "" : ", " + ScheduleDates.dateText(ScheduleDates.dayOf(next)) + " " + ScheduleDates.timeText(next);
        return schedule.getDescription() + ": " + ScheduleForm.machineName(schedule.getMachine()) + ", " + ScheduleLists.durationText(schedule) + when;
    }

    /**
     * The entry of an unconfirmed schedule: "⚠ Belt check: ConveyorBelt #1, 30 minutes".
     * @param {Schedule} schedule
     * @return {string}
     */
    public static unconfirmedText(schedule: Schedule): string {
        if (schedule == null || schedule.getDescription() == null){
            return "";
        }
        return ScheduleCalendar.WARNING_MARK + schedule.getDescription() + ": " + ScheduleForm.machineName(schedule.getMachine()) + ", " + ScheduleLists.durationText(schedule);
    }

    /**
     * Whether two lists hold the same schedules in the same order.
     * @param {Schedule[]} a
     * @param {Schedule[]} b
     * @return {boolean}
     */
    public static async sameSchedules(a: Array<Schedule>, b: Array<Schedule>): Promise<boolean> {
        if (/* size */(<number>a.length) !== /* size */(<number>b.length)){
            return false;
        }
        for(let i: number = 0; i < /* size */(<number>a.length); i++) {{
            if (/* get */a[i].getGemId() !== /* get */b[i].getGemId()){
                return false;
            }
        };}
        return true;
    }
}
ScheduleLists["__class"] = "gui.logic.ScheduleLists";




import { ScheduleForm } from './ScheduleForm';


import { ScheduleCalendar } from './ScheduleCalendar';


import { ScheduleDates } from './ScheduleDates';


import { ScheduleOccurrences } from './ScheduleOccurrences';

