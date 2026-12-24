/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { Schedule } from 'dtps/Schedule';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';
import { DurationUnit } from 'dtps/DurationUnit';
import { RepeatUnit } from 'dtps/RepeatUnit';

/**
 * The content of {@code schedules.csv} (SCH-7). JSweet-safe.
 * @class
 */
export class ScheduleCsv {
    public static HEADER: string = "machine,description,startTime,duration,durationUnit,repeatEvery,repeatUnit,exactTimeSpecified";

    /**
     * The header and one row per schedule in the order of creation, each line ended by a line feed.
     * @param {Schedule[]} schedules
     * @return {string}
     */
    public static async text(schedules: Array<Schedule>): Promise<string> {
        const text: { str: string, toString: Function } = { str: ScheduleCsv.HEADER + "\n", toString: function() { return this.str; } };
        {
            let array = (await GemListUtil.toArraySync(await ScheduleCsv.inOrderOfCreation(schedules)));
            for(let index = 0; index < array.length; index++) {
                let schedule = array[index];
                {
                    /* append */(sb => { sb.str += <any>ScheduleCsv.row(schedule.getMachine(), schedule.getDescription(), schedule.getStartTime(), "" + schedule.getDuration(), /* Enum.name */DurationUnit[schedule.getDurationUnit()].toLowerCase(), "" + schedule.getRepeatEvery(), /* Enum.name */RepeatUnit[schedule.getRepeatUnit()].toLowerCase(), schedule.isExactTimeSpecified() ? "true" : "false"); return sb; })(text);
                    /* append */(sb => { sb.str += <any>"\n"; return sb; })(text);
                }
            }
        }
        return /* toString */text.str;
    }

    /**
     * The identifiers of schedules grow in the order of creation.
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

    public static row(machine: string, description: string, startTime: string, duration: string, durationUnit: string, repeatEvery: string, repeatUnit: string, confirmed: string): string {
        return ScheduleCsv.quoted(machine) + "," + ScheduleCsv.quoted(description) + "," + ScheduleCsv.quoted(startTime) + "," + ScheduleCsv.quoted(duration) + "," + ScheduleCsv.quoted(durationUnit) + "," + ScheduleCsv.quoted(repeatEvery) + "," + ScheduleCsv.quoted(repeatUnit) + "," + ScheduleCsv.quoted(confirmed);
    }

    public static quoted(field: string): string {
        const quoted: { str: string, toString: Function } = { str: "\"", toString: function() { return this.str; } };
        for(let i: number = 0; i < field.length; i++) {{
            const character: string = field.substring(i, i + 1);
            if ("\"" === character){
                /* append */(sb => { sb.str += <any>"\"\""; return sb; })(quoted);
            } else {
                /* append */(sb => { sb.str += <any>character; return sb; })(quoted);
            }
        };}
        return /* toString *//* append */(sb => { sb.str += <any>"\""; return sb; })(quoted).str;
    }
}
ScheduleCsv["__class"] = "gui.logic.ScheduleCsv";



