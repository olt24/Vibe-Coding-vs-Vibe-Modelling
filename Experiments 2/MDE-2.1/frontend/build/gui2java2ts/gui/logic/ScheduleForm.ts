/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The form that creates a schedule (SRS SCH-1): the six machines by schedule key and display name,
 * the units and the check before anything is sent. The backend's {@code ScheduleRules} makes the
 * same checks again; tests on both sides use the same values. Plain Java that also runs in the browser.
 * @class
 */
export class ScheduleForm {
    /**
     * The schedule keys of SRS Table 1.2 in line order (they differ from the run slot keys).
     */
    public static MACHINE_KEYS: string[]; public static MACHINE_KEYS_$LI$(): string[] { if (ScheduleForm.MACHINE_KEYS == null) { ScheduleForm.MACHINE_KEYS = ["sortingLine", "vacuumGripper1", "conveyorBelt", "vacuumGripper2", "multiProcessing", "highBay"]; }  return ScheduleForm.MACHINE_KEYS; }

    /**
     * The display names of Table 1.2 in the same order.
     */
    public static MACHINE_NAMES: string[]; public static MACHINE_NAMES_$LI$(): string[] { if (ScheduleForm.MACHINE_NAMES == null) { ScheduleForm.MACHINE_NAMES = ["SortingLine #1", "VacuumGripper #1", "ConveyorBelt #1", "VacuumGripper #2", "MultiProcessingwithOven #1", "HighBay #1"]; }  return ScheduleForm.MACHINE_NAMES; }

    public static DURATION_UNITS: string[]; public static DURATION_UNITS_$LI$(): string[] { if (ScheduleForm.DURATION_UNITS == null) { ScheduleForm.DURATION_UNITS = ["minutes", "hours"]; }  return ScheduleForm.DURATION_UNITS; }

    public static REPEAT_UNITS: string[]; public static REPEAT_UNITS_$LI$(): string[] { if (ScheduleForm.REPEAT_UNITS == null) { ScheduleForm.REPEAT_UNITS = ["hours", "days", "weeks", "months", "years"]; }  return ScheduleForm.REPEAT_UNITS; }

    /**
     * The date of what a date input hands over: the input gives yyyy-MM-ddT00:00:00, the form works with
     * yyyy-MM-dd. Anything else is returned as it is, for the check to refuse.
     * @param {string} entry
     * @return {string}
     */
    public static dateOf(entry: string): string {
        if (entry != null && entry.length > 10 && (entry.substring(10, 11) === ("T"))){
            return entry.substring(0, 10);
        }
        return entry;
    }

    /**
     * The time of day, HH:mm, of what a time input hands over: HH:mm, HH:mm:ss or a date and a time
     * (yyyy-MM-ddTHH:mm:ss). Anything else is returned as it is, for the check to refuse.
     * @param {string} entry
     * @return {string}
     */
    public static timeOf(entry: string): string {
        if (entry == null){
            return null;
        }
        let time: string = entry;
        const t: number = time.indexOf("T");
        if (t >= 0){
            time = time.substring(t + 1);
        }
        if (time.length > 5 && (time.substring(2, 3) === (":")) && (time.substring(5, 6) === (":"))){
            return time.substring(0, 5);
        }
        return time;
    }

    /**
     * The time of day of a stored start time yyyy-MM-ddTHH:mm; empty if it is none.
     * @param {string} startTime
     * @return {string}
     */
    public static timeOfStart(startTime: string): string {
        return startTime != null && startTime.length === 16 ? startTime.substring(11) : "";
    }

    /**
     * The date of a stored start time yyyy-MM-ddTHH:mm; empty if it is none.
     * @param {string} startTime
     * @return {string}
     */
    public static dateOfStart(startTime: string): string {
        return startTime != null && startTime.length === 16 ? startTime.substring(0, 10) : "";
    }

    /**
     * The problems of what was entered when a schedule is saved: those of a new schedule and a time of
     * day that is not a real HH:mm.
     * @param {string} description
     * @param {string} machine
     * @param {string} startDate
     * @param {string} startTime
     * @param {string} duration
     * @param {string} durationUnit
     * @param {string} every
     * @param {string} repeatUnit
     * @return {string[]}
     */
    public static async saveProblems(description: string, machine: string, startDate: string, startTime: string, duration: string, durationUnit: string, every: string, repeatUnit: string): Promise<Array<string>> {
        const messages: Array<string> = (await GemListUtil.toArraySync(await ScheduleForm.problems(description, machine, startDate, duration, durationUnit, every, repeatUnit)));
        if (!ScheduleForm.isTimeOfDay(ScheduleForm.timeOf(startTime))){
            /* add */(messages.push("The time of day must be a real time in the form HH:mm.")>0);
        }
        return messages;
    }

    /**
     * Whether a text is a real time of day written HH:mm.
     * @param {string} text
     * @return {boolean}
     */
    public static isTimeOfDay(text: string): boolean {
        if (text == null || text.length !== 5 || !(text.substring(2, 3) === (":"))){
            return false;
        }
        const hours: number = SimulationForm.parseWhole(text.substring(0, 2));
        const minutes: number = SimulationForm.parseWhole(text.substring(3, 5));
        return hours >= 0 && hours <= 23 && minutes >= 0 && minutes <= 59;
    }

    /**
     * The display name of a machine key; the key itself if it is none of the six.
     * @param {string} key
     * @return {string}
     */
    public static machineName(key: string): string {
        for(let i: number = 0; i < ScheduleForm.MACHINE_KEYS_$LI$().length; i++) {{
            if (ScheduleForm.MACHINE_KEYS_$LI$()[i] === key){
                return ScheduleForm.MACHINE_NAMES_$LI$()[i];
            }
        };}
        return key == null ? "" : key;
    }

    public static async durationUnitTexts(): Promise<Array<string>> {
        return (await GemListUtil.toArraySync(await ScheduleForm.list(ScheduleForm.DURATION_UNITS_$LI$())));
    }

    public static async repeatUnitTexts(): Promise<Array<string>> {
        return (await GemListUtil.toArraySync(await ScheduleForm.list(ScheduleForm.REPEAT_UNITS_$LI$())));
    }

    /*private*/ static async list(values: string[]): Promise<Array<string>> {
        const texts: Array<string> = <any>([]);
        for(let index = 0; index < values.length; index++) {
            let value = values[index];
            {
                /* add */(texts.push(value)>0);
            }
        }
        return texts;
    }

    /**
     * The problems of what was entered, each as a message that names its field; empty if a schedule
     * may be created. The numbers are the texts of their fields.
     * @param {string} description
     * @param {string} machine
     * @param {string} startDate
     * @param {string} duration
     * @param {string} durationUnit
     * @param {string} every
     * @param {string} repeatUnit
     * @return {string[]}
     */
    public static async problems(description: string, machine: string, startDate: string, duration: string, durationUnit: string, every: string, repeatUnit: string): Promise<Array<string>> {
        const messages: Array<string> = <any>([]);
        if (description == null || description.trim().length === 0){
            /* add */(messages.push("The description is blank.")>0);
        }
        if (!ScheduleForm.contains(ScheduleForm.MACHINE_KEYS_$LI$(), machine)){
            /* add */(messages.push("The machine must be chosen.")>0);
        }
        if (!ScheduleDates.isDateText(ScheduleForm.dateOf(startDate))){
            /* add */(messages.push("The start date must be a real date in the form yyyy-MM-dd.")>0);
        }
        await ScheduleForm.positive(messages, "duration", duration);
        if (!ScheduleForm.contains(ScheduleForm.DURATION_UNITS_$LI$(), durationUnit)){
            /* add */(messages.push("The duration unit must be minutes or hours.")>0);
        }
        await ScheduleForm.positive(messages, "interval", every);
        if (!ScheduleForm.contains(ScheduleForm.REPEAT_UNITS_$LI$(), repeatUnit)){
            /* add */(messages.push("The interval unit must be hours, days, weeks, months or years.")>0);
        }
        return messages;
    }

    /*private*/ static contains(values: string[], value: string): boolean {
        for(let index = 0; index < values.length; index++) {
            let candidate = values[index];
            {
                if (candidate === value){
                    return true;
                }
            }
        }
        return false;
    }

    /*private*/ static async positive(messages: Array<string>, field: string, text: string) {
        const value: number = SimulationForm.parseWhole(text);
        if (value < 1 || value > SimulationForm.MAX_VALUE){
            /* add */(messages.push("The " + field + " must be a positive whole number.")>0);
        }
    }
}
ScheduleForm["__class"] = "gui.logic.ScheduleForm";




import { ScheduleDates } from './ScheduleDates';


import { SimulationForm } from './SimulationForm';

