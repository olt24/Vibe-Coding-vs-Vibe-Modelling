/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { Schedule } from 'dtps/Schedule';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';
import { DurationUnit } from 'dtps/DurationUnit';
import { RepeatUnit } from 'dtps/RepeatUnit';

/**
 * The export of all schedules (SCH-7, PLAN.md "JSON and CSV"). Plain Java that JSweet can transpile,
 * testable on the JVM.
 * @class
 */
export class ScheduleCsv {
    public static FILE_NAME: string = "schedules.csv";

    static HEADER: string = "machine,description,startTime,duration,durationUnit,repeatEvery,repeatUnit,exactTimeSpecified";

    /**
     * The header and one row for each schedule, in the order of creation.
     * @param {Schedule[]} schedules
     * @return {string}
     */
    public static async text(schedules: Array<Schedule>): Promise<string> {
        let text: string = ScheduleCsv.HEADER + "\n";
        {
            let array = (await GemListUtil.toArraySync(await ScheduleCsv.inOrderOfCreation(schedules)));
            for(let index = 0; index < array.length; index++) {
                let schedule = array[index];
                {
                    text += ScheduleCsv.row(schedule) + "\n";
                }
            }
        }
        return text;
    }

    /**
     * The schedules by their identifiers, which grow with creation.
     * @param {Schedule[]} schedules
     * @return {Schedule[]}
     */
    public static async inOrderOfCreation(schedules: Array<Schedule>): Promise<Array<Schedule>> {
        const ordered: Array<Schedule> = <any>([]);
        if (schedules == null){
            return ordered;
        }
        for(let index = 0; index < schedules.length; index++) {
            let schedule = schedules[index];
            {
                let position: number = 0;
                while((position < /* size */(<number>ordered.length) && /* get */ordered[position].getGemId() < schedule.getGemId())) {{
                    position++;
                }};
                /* add */ordered.splice(position, 0, schedule);
            }
        }
        return ordered;
    }

    /**
     * The schedule with the identifier, as a list of none or one, to iterate over in a view.
     * @param {Schedule[]} schedules
     * @param {number} gemId
     * @return {Schedule[]}
     */
    public static async withId(schedules: Array<Schedule>, gemId: number): Promise<Array<Schedule>> {
        const found: Array<Schedule> = <any>([]);
        if (schedules == null || gemId == null){
            return found;
        }
        const id: number = gemId;
        for(let index = 0; index < schedules.length; index++) {
            let schedule = schedules[index];
            {
                if (schedule.getGemId() === id){
                    /* add */(found.push(schedule)>0);
                }
            }
        }
        return found;
    }

    /**
     * A field in double quotes, with the quotes inside doubled.
     * @param {string} value
     * @return {string}
     */
    public static quoted(value: string): string {
        let doubled: string = "";
        for(let i: number = 0; i < value.length; i++) {{
            const character: string = value.substring(i, i + 1);
            doubled += "\"" === character ? "\"\"" : character;
        };}
        return "\"" + doubled + "\"";
    }

    /*private*/ static row(schedule: Schedule): string {
        return ScheduleCsv.quoted(schedule.getMachine()) + "," + ScheduleCsv.quoted(schedule.getDescription()) + "," + ScheduleCsv.quoted(schedule.getStartTime()) + "," + ScheduleCsv.quoted("" + schedule.getDuration()) + "," + ScheduleCsv.quoted(/* Enum.name */DurationUnit[schedule.getDurationUnit()].toLowerCase()) + "," + ScheduleCsv.quoted("" + schedule.getRepeatEvery()) + "," + ScheduleCsv.quoted(/* Enum.name */RepeatUnit[schedule.getRepeatUnit()].toLowerCase()) + "," + ScheduleCsv.quoted("" + schedule.isExactTimeSpecified());
    }
}
ScheduleCsv["__class"] = "gui.logic.ScheduleCsv";



