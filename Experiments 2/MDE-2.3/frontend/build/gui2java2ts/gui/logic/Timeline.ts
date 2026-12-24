/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The simulated hourly throughput of a machine in a month and the two best hours for maintenance in it (SCH-9,
 * steps 5 and 6, interpretation I-27). The values are made up: they come from a pseudo-random generator seeded
 * with the machine and the month. Plain Java that JSweet can transpile, with the same numbers on the JVM.
 * @class
 */
export class Timeline {
    static MULTIPLIER: number = 48271;

    static MODULUS: number = 2147483647;

    /**
     * 100 % in thousandths of a percent.
     */
    static WHOLE: number = 100000;

    public year: number;

    public month: number;

    /**
     * The hours of the month in order.
     */
    public hours: Array<Timeline.Hour>;

    /**
     * The hour with the lowest score, the earlier of equal ones.
     */
    public best: Timeline.Hour;

    /**
     * The hour with the next lowest score.
     */
    public second: Timeline.Hour;

    /**
     * The state of the generator, a whole number below {@link #MODULUS}.
     */
    /*private*/ state: number;

    constructor(line: number, year: number, month: number) {
        if (this.year === undefined) { this.year = 0; }
        if (this.month === undefined) { this.month = 0; }
        this.hours = <any>([]);
        if (this.best === undefined) { this.best = null; }
        if (this.second === undefined) { this.second = null; }
        if (this.state === undefined) { this.state = 0; }
        this.year = year;
        this.month = month;
        this.state = (line + 1) * 1.0E8 + year * 100 + month;
        const offset: number = this.draw(30);
        for(let day: number = 1; day <= CalendarMath.daysInMonth(year, month); day++) {{
            for(let hour: number = 0; hour < 24; hour++) {{
                const throughputNoise: number = this.draw(101) - 50;
                const errorNoise: number = this.draw(1001) - 500;
                const throughput: number = Timeline.baseThroughput(hour) + offset + 3 * month + throughputNoise;
                const error: number = Timeline.baseError(hour) + 100 * (offset % 5) + errorNoise;
                this.add(new Timeline.Hour(day, hour, Math.max(0, throughput), Math.max(0, error)));
            };}
        };}
    }

    /**
     * @param {string} scheduleKey the schedule key of a machine
     * @param {string} month       {@code yyyy-MM}
     * @return {Timeline} the timeline, or null for an unknown machine or a text that is no month
     */
    public static async of(scheduleKey: string, month: string): Promise<Timeline> {
        const line: number = await (await GemListUtil.toArraySync((await ScheduleInput.machineKeys()))).indexOf(scheduleKey);
        const first: CalendarMath.Day = month == null ? null : CalendarMath.parseDate(month + "-01");
        return line < 0 || first == null ? null : new Timeline(line, first.year, first.month);
    }

    public date(hour: Timeline.Hour): string {
        return CalendarMath.formatDate(this.year, this.month, hour.day);
    }

    /**
     * The date and the hour from its start to its end, such as {@code 2027-03-29, 23:00–00:00}.
     * @param {Timeline.Hour} hour
     * @return {string}
     */
    public when(hour: Timeline.Hour): string {
        return this.date(hour) + ", " + CalendarMath.formatTime(hour.hour * 60) + "\u2013" + CalendarMath.formatTime((hour.hour + 1) % 24 * 60);
    }

    public describe(hour: Timeline.Hour): string {
        return this.when(hour) + ": throughput " + hour.throughput + ", error rate " + Timeline.percent(hour.errorMilliPercent);
    }

    /**
     * Thousandths of a percent as a percentage with three decimals.
     * @param {number} milliPercent
     * @return {string}
     */
    public static percent(milliPercent: number): string {
        return (milliPercent / 1000|0) + "." + ("" + (1000 + milliPercent % 1000)).substring(1) + " %";
    }

    async add(hour: Timeline.Hour) {
        /* add */(this.hours.push(hour)>0);
        if (this.best == null || hour.score() < this.best.score()){
            this.second = this.best;
            this.best = hour;
        } else if (this.second == null || hour.score() < this.second.score()){
            this.second = hour;
        }
    }

    /**
     * The next number of the Park–Miller generator, taken modulo the bound.
     * @param {number} bound
     * @return {number}
     * @private
     */
    draw(bound: number): number {
        this.state = (this.state * Timeline.MULTIPLIER) % Timeline.MODULUS;
        return (<number>(this.state % bound)|0);
    }

    static baseThroughput(hour: number): number {
        if (hour < 6){
            return 60;
        }
        if (hour < 12){
            return 140;
        }
        return hour < 18 ? 180 : 100;
    }

    static baseError(hour: number): number {
        if (hour < 6){
            return 2000;
        }
        return hour < 18 ? 1000 : 1500;
    }
}
Timeline["__class"] = "gui.logic.Timeline";


export namespace Timeline {

    /**
     * One hour of the month.
     * @param {number} day
     * @param {number} hour
     * @param {number} throughput
     * @param {number} errorMilliPercent
     * @class
     */
    export class Hour {
        public day: number;

        /**
         * 0 to 23
         */
        public hour: number;

        public throughput: number;

        /**
         * The error rate in thousandths of a percent, so that all arithmetic stays whole.
         */
        public errorMilliPercent: number;

        public constructor(day: number, hour: number, throughput: number, errorMilliPercent: number) {
            if (this.day === undefined) { this.day = 0; }
            if (this.hour === undefined) { this.hour = 0; }
            if (this.throughput === undefined) { this.throughput = 0; }
            if (this.errorMilliPercent === undefined) { this.errorMilliPercent = 0; }
            this.day = day;
            this.hour = hour;
            this.throughput = throughput;
            this.errorMilliPercent = errorMilliPercent;
        }

        /**
         * The throughput times one plus the error rate, times 100,000; the lower, the better for maintenance.
         * @return {number}
         */
        public score(): number {
            return this.throughput * (Timeline.WHOLE + this.errorMilliPercent);
        }
    }
    Hour["__class"] = "gui.logic.Timeline.Hour";

}




import { ScheduleInput } from './ScheduleInput';


import { CalendarMath } from './CalendarMath';

