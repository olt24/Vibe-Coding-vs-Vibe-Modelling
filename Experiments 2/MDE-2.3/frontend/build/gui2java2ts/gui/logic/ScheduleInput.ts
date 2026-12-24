/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DurationUnit } from 'dtps/DurationUnit';
import { RepeatUnit } from 'dtps/RepeatUnit';
import { Schedule } from 'dtps/Schedule';
import { CreateSchedule } from 'dtps/commands/CreateSchedule';
import { SaveSchedule } from 'dtps/commands/SaveSchedule';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The fields of a schedule as the user enters them, and their checks (SCH-1). Plain Java that JSweet can
 * transpile, testable on the JVM.
 * @class
 */
export class ScheduleInput {
    public static MINUTES: string = "MINUTES";

    public static HOURS: string = "HOURS";

    public static REPEAT_UNITS: string = "HOURS DAYS WEEKS MONTHS YEARS";

    static MAXIMUM: number = 2147483647;

    public description: string;

    /**
     * A schedule key.
     */
    public machine: string;

    /**
     * {@code yyyy-MM-dd}, or the entry of a date input, see {@link #dateOf(String)}
     */
    public startDate: string;

    public duration: string;

    public durationUnit: string;

    public interval: string;

    public intervalUnit: string;

    /**
     * {@code HH:mm}, or the entry of a time input, see {@link #timeOf(String)}; only when editing.
     */
    public startTime: string;

    /**
     * Only when editing.
     */
    public applyToMonitoring: boolean;

    public static async machineKeys(): Promise<Array<string>> {
        return (await GemListUtil.toArraySync(await ScheduleInput.words(DtpsUiConstants.SCHEDULE_KEYS)));
    }

    public static async durationUnits(): Promise<Array<string>> {
        return (await GemListUtil.toArraySync(await ScheduleInput.words(ScheduleInput.MINUTES + " " + ScheduleInput.HOURS)));
    }

    public static async repeatUnits(): Promise<Array<string>> {
        return (await GemListUtil.toArraySync(await ScheduleInput.words(ScheduleInput.REPEAT_UNITS)));
    }

    /**
     * Why no schedule may be created from these fields: the first problem found, or an empty text.
     * @return {string}
     */
    public async problem(): Promise<string> {
        if (this.description == null || /* isEmpty */(this.description.trim().length === 0)){
            return "Enter a description";
        }
        if (!/* contains */((await GemListUtil.toArraySync((await ScheduleInput.machineKeys()))).indexOf(<any>(this.machine)) >= 0)){
            return "Choose a machine";
        }
        if (CalendarMath.parseDate(ScheduleInput.dateOf(this.startDate)) == null){
            return "Enter a start date";
        }
        if (!ScheduleInput.isPositive(this.duration)){
            return "Duration must be a positive whole number";
        }
        if (!/* contains */((await GemListUtil.toArraySync((await ScheduleInput.durationUnits()))).indexOf(<any>(this.durationUnit)) >= 0)){
            return "Choose a unit for the duration";
        }
        if (!ScheduleInput.isPositive(this.interval)){
            return "Interval must be a positive whole number";
        }
        if (!/* contains */((await GemListUtil.toArraySync((await ScheduleInput.repeatUnits()))).indexOf(<any>(this.intervalUnit)) >= 0)){
            return "Choose a unit for the interval";
        }
        return "";
    }

    /**
     * The stored values of a schedule, as the editor starts with them.
     * @param {Schedule} schedule
     * @return {ScheduleInput}
     */
    public static of(schedule: Schedule): ScheduleInput {
        const input: ScheduleInput = new ScheduleInput();
        input.description = schedule.getDescription();
        input.machine = schedule.getMachine();
        input.startDate = schedule.getStartTime();
        input.startTime = schedule.getStartTime();
        input.duration = "" + schedule.getDuration();
        input.durationUnit = schedule.getDurationUnit() === DurationUnit.HOURS ? ScheduleInput.HOURS : ScheduleInput.MINUTES;
        input.interval = "" + schedule.getRepeatEvery();
        input.intervalUnit = ScheduleInput.repeatUnitName(schedule.getRepeatUnit());
        input.applyToMonitoring = schedule.isApplyToMonitoring();
        return input;
    }

    /**
     * Why a schedule may not be saved with these fields: the first problem found, or an empty text.
     * @return {string}
     */
    public async editProblem(): Promise<string> {
        const problem: string = await this.problem();
        if (/* isEmpty */(problem.length === 0) && !ScheduleInput.isTime(ScheduleInput.timeOf(this.startTime))){
            return "Enter a start time";
        }
        return problem;
    }

    /**
     * The command that saves fields that passed {@link #editProblem()}.
     * 
     * @param {boolean} timeWasPicked whether the time was taken from a suggestion
     * @param {number} scheduleGemId
     * @return {SaveSchedule}
     */
    public saveCommand(scheduleGemId: number, timeWasPicked: boolean): SaveSchedule {
        return new SaveSchedule(scheduleGemId, this.description, this.machine, ScheduleInput.dateOf(this.startDate), ScheduleInput.timeOf(this.startTime), RunForm.intValue(this.duration), this.durationUnit, RunForm.intValue(this.interval), this.intervalUnit, this.applyToMonitoring, timeWasPicked);
    }

    /**
     * The command that creates a schedule from fields that passed {@link #problem()}.
     * @return {CreateSchedule}
     */
    public createCommand(): CreateSchedule {
        return new CreateSchedule(this.description, this.machine, ScheduleInput.dateOf(this.startDate), RunForm.intValue(this.duration), this.durationUnit, RunForm.intValue(this.interval), this.intervalUnit);
    }

    /**
     * The date in the entry of a {@code GemTextInput} of type date, which passes on a chosen date as
     * {@code yyyy-MM-ddTHH:mm:ss}.
     * @param {string} entry
     * @return {string}
     */
    public static dateOf(entry: string): string {
        if (entry == null){
            return "";
        }
        return entry.length > 10 && ("T" === entry.substring(10, 11)) ? entry.substring(0, 10) : entry;
    }

    /**
     * The time of day in the entry of a {@code GemTextInput} of type time, which passes on a chosen time behind
     * a date, as {@code yyyy-MM-ddTHH:mm:ss}.
     * @param {string} entry
     * @return {string}
     */
    public static timeOf(entry: string): string {
        if (entry == null){
            return "";
        }
        if (entry.length >= 16 && ("T" === entry.substring(10, 11))){
            return entry.substring(11, 16);
        }
        return entry;
    }

    static isTime(text: string): boolean {
        return text.length === 5 && (":" === text.substring(2, 3)) && RunForm.isUpTo(text.substring(0, 2), 23) && RunForm.isUpTo(text.substring(3, 5), 59);
    }

    /*private*/ static repeatUnitName(unit: RepeatUnit): string {
        if (unit === RepeatUnit.HOURS){
            return ScheduleInput.HOURS;
        }
        if (unit === RepeatUnit.DAYS){
            return "DAYS";
        }
        if (unit === RepeatUnit.MONTHS){
            return "MONTHS";
        }
        return unit === RepeatUnit.YEARS ? "YEARS" : "WEEKS";
    }

    static isPositive(text: string): boolean {
        return RunForm.isUpTo(text, ScheduleInput.MAXIMUM) && RunForm.intValue(text) > 0;
    }

    /*private*/ static async words(text: string): Promise<Array<string>> {
        const words: Array<string> = <any>([]);
        {
            let array = StringHelper.split(text, " ");
            for(let index = 0; index < array.length; index++) {
                let word = array[index];
                {
                    /* add */(words.push(word)>0);
                }
            }
        }
        return words;
    }

    constructor() {
        this.description = "";
        this.machine = "";
        this.startDate = "";
        this.duration = "";
        this.durationUnit = ScheduleInput.MINUTES;
        this.interval = "";
        this.intervalUnit = "WEEKS";
        this.startTime = "";
        if (this.applyToMonitoring === undefined) { this.applyToMonitoring = false; }
    }
}
ScheduleInput["__class"] = "gui.logic.ScheduleInput";




import { RunForm } from './RunForm';


import { CalendarMath } from './CalendarMath';


import { DtpsUiConstants } from './DtpsUiConstants';

