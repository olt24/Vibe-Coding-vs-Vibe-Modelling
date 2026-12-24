/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';

/**
 * The fields of a new schedule as the user states them (SCH-1).
 * 
 * @param {string} machine      a schedule key of SRS Table 1.2
 * @param {string} startDate    {@code yyyy-MM-dd}
 * @param {string} durationUnit the name of a {@link DurationUnit}
 * @param {string} repeatUnit   the name of a {@link RepeatUnit}
 * @param {string} description
 * @param {number} duration
 * @param {number} repeatEvery
 * @class
 */
export class ScheduleRequest {
    /*private*/ __description: string;

    /*private*/ __machine: string;

    /*private*/ __startDate: string;

    /*private*/ __duration: number;

    /*private*/ __durationUnit: string;

    /*private*/ __repeatEvery: number;

    /*private*/ __repeatUnit: string;

    static DATE: Pattern; public static DATE_$LI$(): Pattern { if (ScheduleRequest.DATE == null) { ScheduleRequest.DATE = Pattern.compile("\\d{4}-\\d{2}-\\d{2}"); }  return ScheduleRequest.DATE; }

    static TIME: Pattern; public static TIME_$LI$(): Pattern { if (ScheduleRequest.TIME == null) { ScheduleRequest.TIME = Pattern.compile("([01]\\d|2[0-3]):[0-5]\\d"); }  return ScheduleRequest.TIME; }

    /**
     * Why no schedule can be created from these fields, if so.
     * @return {Optional}
     */
    public async problem(): Promise<(string | null)> {
        if (this.__description == null || (this.__description.trim().length === 0)){
            return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })("The description is blank");
        }
        if (this.__machine == null || ((await MachineLine.stationOfScheduleKey(this.__machine)) == null)){
            return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })("Unknown machine \'" + this.__machine + "\'");
        }
        if (!ScheduleRequest.isDate(this.__startDate)){
            return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })("\'" + this.__startDate + "\' is no date");
        }
        if (this.__duration < 1){
            return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })("The duration is not positive");
        }
        if ((this.parsedDurationUnit() == null)){
            return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })("Unknown duration unit \'" + this.__durationUnit + "\'");
        }
        if (this.__repeatEvery < 1){
            return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })("The interval is not positive");
        }
        if ((this.parsedRepeatUnit() == null)){
            return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })("Unknown interval unit \'" + this.__repeatUnit + "\'");
        }
        return null;
    }

    /**
     * Whether the text is a time of day, {@code HH:mm}.
     * @param {string} text
     * @return {boolean}
     */
    static isTime(text: string): boolean {
        return text != null && ScheduleRequest.TIME_$LI$().matcher(text).matches();
    }

    /**
     * A new schedule starts at the beginning of its date.
     * @return {string}
     */
    public startTime(): string {
        return this.__startDate + "T00:00";
    }

    parsedDurationUnit(): (DurationUnit | null) {
        {
            let array = /* Enum.values */function() { let result: DurationUnit[] = []; for(let val in DurationUnit) { if (!isNaN(<any>val)) { result.push(parseInt(val,10)); } } return result; }();
            for(let index = 0; index < array.length; index++) {
                let unit = array[index];
                {
                    if (/* Enum.name */DurationUnit[unit] === this.__durationUnit){
                        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(unit);
                    }
                }
            }
        }
        return null;
    }

    parsedRepeatUnit(): (RepeatUnit | null) {
        {
            let array = /* Enum.values */function() { let result: RepeatUnit[] = []; for(let val in RepeatUnit) { if (!isNaN(<any>val)) { result.push(parseInt(val,10)); } } return result; }();
            for(let index = 0; index < array.length; index++) {
                let unit = array[index];
                {
                    if (/* Enum.name */RepeatUnit[unit] === this.__repeatUnit){
                        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(unit);
                    }
                }
            }
        }
        return null;
    }

    /*private*/ static isDate(text: string): boolean {
        if (text == null || !ScheduleRequest.DATE_$LI$().matcher(text).matches() || /* startsWith */((str, searchString, position = 0) => str.substr(position, searchString.length) === searchString)(text, "0000")){
            return false;
        }
        try {
            /* parse */new Date(text + 'Z');
            return true;
        } catch(e) {
            return false;
        }
    }

    constructor() {
        if (this.__description === undefined) { this.__description = null; }
        if (this.__machine === undefined) { this.__machine = null; }
        if (this.__startDate === undefined) { this.__startDate = null; }
        if (this.__duration === undefined) { this.__duration = 0; }
        if (this.__durationUnit === undefined) { this.__durationUnit = null; }
        if (this.__repeatEvery === undefined) { this.__repeatEvery = 0; }
        if (this.__repeatUnit === undefined) { this.__repeatUnit = null; }
    }
}
ScheduleRequest["__class"] = "dtps.schedules.ScheduleRequest";




import { MachineLine } from 'dtps/machines/MachineLine';


import { RepeatUnit } from 'dtps/RepeatUnit';


import { DurationUnit } from 'dtps/DurationUnit';

