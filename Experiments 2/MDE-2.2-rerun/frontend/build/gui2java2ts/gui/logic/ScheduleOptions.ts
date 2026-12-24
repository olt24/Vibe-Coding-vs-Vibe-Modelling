/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { Option } from '@umlp/input';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The choices of the schedule forms. Each method returns a new list.
 * @class
 */
export class ScheduleOptions {
    public static async machines(): Promise<Array<Option>> {
        const machines: Array<Option> = <any>([]);
        for(let i: number = 0; i < ScheduleMachines.KEYS_$LI$().length; i++) {{
            /* add */(machines.push(new Option(ScheduleMachines.KEYS_$LI$()[i], ScheduleMachines.displayName(ScheduleMachines.KEYS_$LI$()[i])))>0);
        };}
        return machines;
    }

    public static async durationUnits(): Promise<Array<Option>> {
        const units: Array<Option> = <any>([]);
        /* add */(units.push(new Option("MINUTES", "minutes"))>0);
        /* add */(units.push(new Option("HOURS", "hours"))>0);
        return units;
    }

    public static async repeatUnits(): Promise<Array<Option>> {
        const units: Array<Option> = <any>([]);
        /* add */(units.push(new Option("HOURS", "hours"))>0);
        /* add */(units.push(new Option("DAYS", "days"))>0);
        /* add */(units.push(new Option("WEEKS", "weeks"))>0);
        /* add */(units.push(new Option("MONTHS", "months"))>0);
        /* add */(units.push(new Option("YEARS", "years"))>0);
        return units;
    }
}
ScheduleOptions["__class"] = "gui.logic.ScheduleOptions";




import { ScheduleMachines } from './ScheduleMachines';

