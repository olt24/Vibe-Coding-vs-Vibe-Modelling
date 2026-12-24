/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The rules of the form for a new schedule (SCH-1). JSweet-safe.
 * @class
 */
export class ScheduleForm {
    /**
     * The date of what a date input hands over: MontiGem's input appends a time of day,
     * {@code yyyy-MM-ddTHH:mm:ss}.
     * @param {string} entry
     * @return {string}
     */
    public static dateOfEntry(entry: string): string {
        if (entry != null && entry.length > 10 && ("T" === entry.substring(10, 11))){
            return entry.substring(0, 10);
        }
        return entry;
    }

    /**
     * The time of day of what a time input hands over: {@code HH:mm}, possibly led by a date and
     * followed by seconds.
     * @param {string} entry
     * @return {string}
     */
    public static timeOfEntry(entry: string): string {
        if (entry == null){
            return "";
        }
        if (entry.length >= 16 && ("T" === entry.substring(10, 11))){
            return entry.substring(11, 16);
        }
        if (entry.length >= 5 && (":" === entry.substring(2, 3))){
            return entry.substring(0, 5);
        }
        return entry;
    }

    public static isTime(time: string): boolean {
        if (time == null || time.length !== 5 || !(":" === time.substring(2, 3))){
            return false;
        }
        const hour: number = RunForm.wholeNumber(time.substring(0, 2));
        const minute: number = RunForm.wholeNumber(time.substring(3, 5));
        return hour >= 0 && hour < 24 && minute >= 0 && minute < 60;
    }

    /**
     * Like {@link #problem}, for the editor, which also asks for a time of day.
     * @param {string} description
     * @param {string} machine
     * @param {string} startDate
     * @param {string} startTime
     * @param {string} duration
     * @param {string} durationUnit
     * @param {string} repeatEvery
     * @param {string} repeatUnit
     * @return {string}
     */
    public static editProblem(description: string, machine: string, startDate: string, startTime: string, duration: string, durationUnit: string, repeatEvery: string, repeatUnit: string): string {
        const found: string = ScheduleForm.problem(description, machine, startDate, duration, durationUnit, repeatEvery, repeatUnit);
        if (found.length === 0 && !ScheduleForm.isTime(ScheduleForm.timeOfEntry(startTime))){
            return "Enter a start time.";
        }
        return found;
    }

    /**
     * What keeps the input from creating a schedule, as a message for the user, or the empty text if
     * nothing does.
     * @param {string} description
     * @param {string} machine
     * @param {string} startDate
     * @param {string} duration
     * @param {string} durationUnit
     * @param {string} repeatEvery
     * @param {string} repeatUnit
     * @return {string}
     */
    public static problem(description: string, machine: string, startDate: string, duration: string, durationUnit: string, repeatEvery: string, repeatUnit: string): string {
        if (description == null || description.trim().length === 0){
            return "Enter a description.";
        }
        if (!ScheduleMachines.isKey(machine)){
            return "Choose a machine.";
        }
        if (CalendarDates.parseDay(ScheduleForm.dateOfEntry(startDate)) == null){
            return "Enter a start date.";
        }
        if (RunForm.wholeNumber(duration) < 1){
            return "Duration must be a whole number of 1 or more.";
        }
        if (!("MINUTES" === durationUnit) && !("HOURS" === durationUnit)){
            return "Choose the unit of the duration.";
        }
        if (RunForm.wholeNumber(repeatEvery) < 1){
            return "Interval must be a whole number of 1 or more.";
        }
        if (!("HOURS" === repeatUnit) && !("DAYS" === repeatUnit) && !("WEEKS" === repeatUnit) && !("MONTHS" === repeatUnit) && !("YEARS" === repeatUnit)){
            return "Choose the unit of the interval.";
        }
        return "";
    }
}
ScheduleForm["__class"] = "gui.logic.ScheduleForm";




import { CalendarDates } from './CalendarDates';


import { ScheduleMachines } from './ScheduleMachines';


import { RunForm } from './RunForm';

