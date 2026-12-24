/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * @param {number} machine the position of the machine in line order, 0 to 5
 * @param {number} year
 * @param {number} month
 * @class
 */
export class Timeline {
    static MULTIPLIER: number = 48271;

    static MODULUS: number = 2.147483647E9;

    /*private*/ year: number;

    /*private*/ month: number;

    /*private*/ state: number;

    /**
     * The machine's offset of the month, 0 to 29.
     */
    public offset: number;

    /**
     * Workpieces per hour, for each hour from the first day's 00:00.
     */
    public throughput: number[];

    /**
     * Error rate in %, for the same hours.
     */
    public errorRate: number[];

    public constructor(machine: number, year: number, month: number) {
        if (this.year === undefined) { this.year = 0; }
        if (this.month === undefined) { this.month = 0; }
        if (this.state === undefined) { this.state = 0; }
        if (this.offset === undefined) { this.offset = 0; }
        if (this.throughput === undefined) { this.throughput = null; }
        if (this.errorRate === undefined) { this.errorRate = null; }
        this.year = year;
        this.month = month;
        this.state = (machine + 1) * 1.0E8 + year * 100 + month;
        this.offset = (<number>(this.draw() % 30)|0);
        const hours: number = CalendarDates.daysInMonth(year, month) * 24;
        this.throughput = (s => { let a=[]; while(s-->0) a.push(0); return a; })(hours);
        this.errorRate = (s => { let a=[]; while(s-->0) a.push(0); return a; })(hours);
        for(let i: number = 0; i < hours; i++) {{
            const hour: number = i % 24;
            const noise: number = this.draw() % 101 - 50;
            this.throughput[i] = Math.max(0, Timeline.base(hour) + this.offset + 3 * month + noise);
            const errorNoise: number = (this.draw() % 1001) / 1000 - 0.5;
            this.errorRate[i] = Math.max(0, Timeline.errorBase(hour) + 0.1 * (this.offset % 5) + errorNoise);
        };}
    }

    /**
     * The timeline of a machine for the month of a date {@code yyyy-MM-dd}.
     * @param {string} machineKey
     * @param {string} date
     * @return {Timeline}
     */
    public static of(machineKey: string, date: string): Timeline {
        let machine: number = 0;
        for(let i: number = 0; i < ScheduleMachines.KEYS_$LI$().length; i++) {{
            if (ScheduleMachines.KEYS_$LI$()[i] === machineKey){
                machine = i;
            }
        };}
        return new Timeline(machine, RunForm.wholeNumber(date.substring(0, 4)), RunForm.wholeNumber(date.substring(5, 7)));
    }

    /*private*/ draw(): number {
        this.state = (this.state * Timeline.MULTIPLIER) % Timeline.MODULUS;
        return this.state;
    }

    /*private*/ static base(hour: number): number {
        return hour < 6 ? 60 : hour < 12 ? 140 : hour < 18 ? 180 : 100;
    }

    /*private*/ static errorBase(hour: number): number {
        return hour < 6 ? 2 : hour < 18 ? 1 : 1.5;
    }

    public hours(): number {
        return this.throughput.length;
    }

    /**
     * The lower, the better the hour for maintenance.
     * @param {number} index
     * @return {number}
     */
    public score(index: number): number {
        return this.throughput[index] * (1 + this.errorRate[index] / 100);
    }

    /**
     * The hours with the lowest and the next lowest score; ties go to the earlier hour.
     * @return {int[]}
     */
    public bestHours(): number[] {
        let best: number = -1;
        let second: number = -1;
        for(let i: number = 0; i < this.hours(); i++) {{
            if (best < 0 || this.score(i) < this.score(best)){
                second = best;
                best = i;
            } else if (second < 0 || this.score(i) < this.score(second)){
                second = i;
            }
        };}
        return [best, second];
    }

    public day(index: number): number {
        return (<number>Math.floor(index / 24.0)|0) + 1;
    }

    public date(index: number): string {
        return CalendarDates.date(this.year, this.month, this.day(index));
    }

    /**
     * The hour as a range, {@code 03:00-04:00} with a dash.
     * @param {number} index
     * @return {string}
     */
    public range(index: number): string {
        return Timeline.two(index % 24) + ":00\u2013" + Timeline.two((index % 24 + 1) % 24) + ":00";
    }

    /*private*/ static two(value: number): string {
        return value < 10 ? "0" + value : "" + value;
    }

    /**
     * A rate in % with two decimals, rounded half up.
     * @param {number} rate
     * @return {string}
     */
    public static percent(rate: number): string {
        const hundredths: number = (<number>Math.floor(rate * 100 + 0.5)|0);
        return (<number>Math.floor(hundredths / 100.0)|0) + "." + Timeline.two(hundredths % 100) + " %";
    }

    /**
     * The description of the best (rank 0) or second-best (rank 1) hour.
     * @param {string} machineKey
     * @param {string} date
     * @param {number} rank
     * @return {string}
     */
    public static line(machineKey: string, date: string, rank: number): string {
        const timeline: Timeline = Timeline.of(machineKey, date);
        const hour: number = timeline.bestHours()[rank];
        return (rank === 0 ? "Best hour: " : "Second-best hour: ") + timeline.date(hour) + ", " + timeline.range(hour) + ", throughput " + (<number>timeline.throughput[hour]|0) + " pkg/h, error rate " + Timeline.percent(timeline.errorRate[hour]);
    }

    /**
     * The draft that applying the best (rank 0) or second-best (rank 1) hour records.
     * @param {string} machineKey
     * @param {string} date
     * @param {number} rank
     * @return {string}
     */
    public static draft(machineKey: string, date: string, rank: number): string {
        const timeline: Timeline = Timeline.of(machineKey, date);
        const hour: number = timeline.bestHours()[rank];
        return "Draft: " + ScheduleMachines.displayName(machineKey) + ", " + timeline.date(hour) + " " + timeline.range(hour);
    }

    /**
     * The month and machine a timeline is shown for.
     * @param {string} machineKey
     * @param {string} date
     * @return {string}
     */
    public static title(machineKey: string, date: string): string {
        return ScheduleCalendar.title(RunForm.wholeNumber(date.substring(0, 4)), RunForm.wholeNumber(date.substring(5, 7))) + ", " + ScheduleMachines.displayName(machineKey);
    }
}
Timeline["__class"] = "gui.logic.Timeline";




import { ScheduleCalendar } from './ScheduleCalendar';


import { RunForm } from './RunForm';


import { ScheduleMachines } from './ScheduleMachines';


import { CalendarDates } from './CalendarDates';

