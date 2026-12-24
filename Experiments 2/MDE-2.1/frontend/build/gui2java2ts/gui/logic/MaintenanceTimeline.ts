/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * Computes the timeline; the machine is its index in line order, 0 to 5.
 * @param {number} lineIndex
 * @param {number} year
 * @param {number} month
 * @class
 */
export class MaintenanceTimeline {
    /*private*/ year: number;

    /*private*/ month: number;

    /*private*/ offset: number;

    /*private*/ hours: number;

    /*private*/ throughput: number[];

    /*private*/ errorRate: number[];

    /*private*/ best: number;

    /*private*/ second: number;

    public constructor(lineIndex: number, year: number, month: number) {
        if (this.year === undefined) { this.year = 0; }
        if (this.month === undefined) { this.month = 0; }
        if (this.offset === undefined) { this.offset = 0; }
        if (this.hours === undefined) { this.hours = 0; }
        if (this.throughput === undefined) { this.throughput = null; }
        if (this.errorRate === undefined) { this.errorRate = null; }
        this.best = -1;
        this.second = -1;
        this.year = year;
        this.month = month;
        this.hours = ScheduleDates.daysInMonth(year, month) * 24;
        this.throughput = (s => { let a=[]; while(s-->0) a.push(0); return a; })(this.hours);
        this.errorRate = (s => { let a=[]; while(s-->0) a.push(0); return a; })(this.hours);
        const random: TimelineRandom = new TimelineRandom(MaintenanceTimeline.seed(lineIndex, year, month));
        this.offset = (<number>(random.next() % 30)|0);
        for(let h: number = 0; h < this.hours; h++) {{
            const hourOfDay: number = h % 24;
            const throughputNoise: number = (random.next() % 101) - 50;
            const errorNoise: number = (random.next() % 1001) / 1000.0 - 0.5;
            this.throughput[h] = Math.max(0, MaintenanceTimeline.baseThroughput(hourOfDay) + this.offset + 3 * month + throughputNoise);
            this.errorRate[h] = Math.max(0, MaintenanceTimeline.baseErrorRate(hourOfDay) + 0.1 * (this.offset % 5) + errorNoise);
        };}
        this.findBest();
    }

    /**
     * {@code (line index + 1) × 100000000 + year × 100 + month}.
     * @param {number} lineIndex
     * @param {number} year
     * @param {number} month
     * @return {number}
     */
    public static seed(lineIndex: number, year: number, month: number): number {
        return (lineIndex + 1) * 1.0E8 + year * 100.0 + month;
    }

    /**
     * The throughput base of an hour of day: 60, 140, 180 or 100.
     * @param {number} hourOfDay
     * @return {number}
     */
    public static baseThroughput(hourOfDay: number): number {
        if (hourOfDay < 6){
            return 60;
        }
        if (hourOfDay < 12){
            return 140;
        }
        return hourOfDay < 18 ? 180 : 100;
    }

    /**
     * The error rate base in percent of an hour of day: 2, 1 or 1.5.
     * @param {number} hourOfDay
     * @return {number}
     */
    public static baseErrorRate(hourOfDay: number): number {
        if (hourOfDay < 6){
            return 2;
        }
        return hourOfDay < 18 ? 1 : 1.5;
    }

    /**
     * The two lowest scores in one pass; equal scores keep the earlier hour first (strict comparisons).
     * @private
     */
    /*private*/ findBest() {
        for(let h: number = 0; h < this.hours; h++) {{
            const score: number = this.score(h);
            if (this.best < 0 || score < this.score(this.best)){
                this.second = this.best;
                this.best = h;
            } else if (this.second < 0 || score < this.score(this.second)){
                this.second = h;
            }
        };}
    }

    public getYear(): number {
        return this.year;
    }

    public getMonth(): number {
        return this.month;
    }

    /**
     * The machine offset, 0 to 29.
     * @return {number}
     */
    public getOffset(): number {
        return this.offset;
    }

    /**
     * The number of hours: 24 times the days of the month.
     * @return {number}
     */
    public getHours(): number {
        return this.hours;
    }

    public throughputAt(hour: number): number {
        return this.throughput[hour];
    }

    /**
     * The error rate of an hour in percent.
     * @param {number} hour
     * @return {number}
     */
    public errorRateAt(hour: number): number {
        return this.errorRate[hour];
    }

    /**
     * Throughput × (1 + error rate ÷ 100).
     * @param {number} hour
     * @return {number}
     */
    public score(hour: number): number {
        return this.throughput[hour] * (1 + this.errorRate[hour] / 100);
    }

    /**
     * The hour with the lowest score.
     * @return {number}
     */
    public getBestHour(): number {
        return this.best;
    }

    /**
     * The hour with the next lowest score.
     * @return {number}
     */
    public getSecondHour(): number {
        return this.second;
    }

    public static hourOfDay(hour: number): number {
        return hour % 24;
    }

    /**
     * The day of the month, from 1.
     * @param {number} hour
     * @return {number}
     */
    public static dayOf(hour: number): number {
        return (<number>Math.floor(hour / 24.0)|0) + 1;
    }
}
MaintenanceTimeline["__class"] = "gui.logic.MaintenanceTimeline";




import { TimelineRandom } from './TimelineRandom';


import { ScheduleDates } from './ScheduleDates';

