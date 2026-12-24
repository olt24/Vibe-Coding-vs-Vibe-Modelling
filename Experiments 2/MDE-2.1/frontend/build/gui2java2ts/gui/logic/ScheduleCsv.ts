/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { Schedule } from 'dtps/Schedule';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The text of {@code schedules.csv} (SRS SCH-7): an unquoted header, then a line for each schedule in
 * the order of its creation with every field in double quotes and inner quotes doubled. Plain Java.
 * @class
 */
export class ScheduleCsv {
    public static FILE_NAME: string = "schedules.csv";

    public static HEADER: string = "machine,description,startTime,duration,durationUnit,repeatEvery,repeatUnit,exactTimeSpecified";

    /**
     * The whole file; a line feed ends every line, the last too.
     * @param {Schedule[]} schedules
     * @return {string}
     */
    public static async text(schedules: Array<Schedule>): Promise<string> {
        let text: string = ScheduleCsv.HEADER + "\n";
        {
            let array = (await GemListUtil.toArraySync(await ScheduleCsv.inCreationOrder(schedules)));
            for(let index = 0; index < array.length; index++) {
                let schedule = array[index];
                {
                    text = text + ScheduleCsv.line(schedule) + "\n";
                }
            }
        }
        return text;
    }

    /**
     * The line of one schedule, without its line feed.
     * @param {Schedule} schedule
     * @return {string}
     */
    public static line(schedule: Schedule): string {
        return ScheduleCsv.quoted(schedule.getMachine()) + "," + ScheduleCsv.quoted(schedule.getDescription()) + "," + ScheduleCsv.quoted(schedule.getStartTime()) + "," + ScheduleCsv.quoted("" + schedule.getDuration()) + "," + ScheduleCsv.quoted(ScheduleCalendar.durationUnitText(schedule)) + "," + ScheduleCsv.quoted("" + schedule.getRepeatEvery()) + "," + ScheduleCsv.quoted(ScheduleCalendar.unitText(schedule)) + "," + ScheduleCsv.quoted("" + schedule.isExactTimeSpecified());
    }

    /**
     * A field in double quotes, a double quote inside it doubled.
     * @param {string} field
     * @return {string}
     */
    public static quoted(field: string): string {
        const text: string = field == null ? "" : field;
        let quoted: string = "\"";
        for(let i: number = 0; i < text.length; i++) {{
            const c: string = text.substring(i, i + 1);
            quoted = quoted + (c === ("\"") ? "\"\"" : c);
        };}
        return quoted + "\"";
    }

    /**
     * A new list of the schedules by the order of their creation, which their identifiers follow.
     * @param {Schedule[]} schedules
     * @return {Schedule[]}
     */
    public static async inCreationOrder(schedules: Array<Schedule>): Promise<Array<Schedule>> {
        const sorted: Array<Schedule> = <any>([]);
        if (schedules == null){
            return sorted;
        }
        for(let index = 0; index < schedules.length; index++) {
            let schedule = schedules[index];
            {
                let at: number = 0;
                while((at < /* size */(<number>sorted.length) && /* get */sorted[at].getGemId() < schedule.getGemId())) {{
                    at++;
                }};
                /* add */sorted.splice(at, 0, schedule);
            }
        }
        return sorted;
    }
}
ScheduleCsv["__class"] = "gui.logic.ScheduleCsv";




import { ScheduleCalendar } from './ScheduleCalendar';

