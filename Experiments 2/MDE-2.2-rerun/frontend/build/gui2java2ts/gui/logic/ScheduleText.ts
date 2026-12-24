/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DurationUnit } from 'dtps/DurationUnit';
import { RepeatUnit } from 'dtps/RepeatUnit';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The wording of a schedule's values. JSweet-safe.
 * @class
 */
export class ScheduleText {
    /*private*/ static counted(number: number, units: string): string {
        return number + " " + (number === 1 ? units.substring(0, units.length - 1) : units);
    }

    public static duration(duration: number, unit: DurationUnit): string {
        return ScheduleText.counted(duration, /* Enum.name */DurationUnit[unit].toLowerCase());
    }

    public static interval(every: number, unit: RepeatUnit): string {
        return "every " + ScheduleText.counted(every, /* Enum.name */RepeatUnit[unit].toLowerCase());
    }

    /**
     * A start time as date and time of day.
     * @param {string} startTime
     * @return {string}
     */
    public static start(startTime: string): string {
        return startTime.substring(0, 10) + " " + startTime.substring(11, 16);
    }
}
ScheduleText["__class"] = "gui.logic.ScheduleText";



