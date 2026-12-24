/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { ChronoUnit } from 'java/time/temporal/ChronoUnit';

/**
 * @param {number} every the number of units between two occurrences, at least 1
 * @param {Date} start
 * @param {RepeatUnit} unit
 * @class
 */
export class OccurrenceSeries {
    static LAST_YEAR: number = 9999;

    static MONTHS_PER_YEAR: number = 12;

    /*private*/ start: Date;

    /*private*/ every: number;

    /*private*/ unit: RepeatUnit;

    public constructor(start: Date, every: number, unit: RepeatUnit) {
        if (this.start === undefined) { this.start = null; }
        if (this.every === undefined) { this.every = 0; }
        if (this.unit === undefined) { this.unit = null; }
        this.start = start;
        this.every = every;
        this.unit = unit;
    }

    /**
     * The latest occurrence that is not after the time, if the series has begun by then.
     * @param {Date} time
     * @return {Optional}
     */
    public latestAtOrBefore(time: Date): (Date | null) {
        return /* isAfter */(
new Date(this.start)
.getTime()
 > 
new Date(
time
)
.getTime())
 ? null : ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(this.occurrence(this.lastIndex(time)));
    }

    /**
     * The earliest occurrence after the time.
     * @param {Date} time
     * @return {Optional}
     */
    public firstAfter(time: Date): (Date | null) {
        if (/* isAfter */(
new Date(this.start)
.getTime()
 > 
new Date(
time
)
.getTime())
){
            return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(this.start);
        }
        const next: number = this.lastIndex(time) + 1;
        if (this.monthly() && next * this.monthsPerStep() > (OccurrenceSeries.LAST_YEAR + 1) * OccurrenceSeries.MONTHS_PER_YEAR){
            return null;
        }
        const found: Date = this.occurrence(next);
        return /* getYear */new Date(found)
.getUTCFullYear()
 > OccurrenceSeries.LAST_YEAR ? null : ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(found);
    }

    /**
     * The index of the latest occurrence not after the time, which must not lie before the start.
     * @param {Date} time
     * @return {number}
     * @private
     */
    /*private*/ lastIndex(time: Date): number {
        if (!this.monthly()){
            return (n => n<0?Math.ceil(n):Math.floor(n))(Duration.between(this.start, time).toMinutes() / (this.every * this.minutesPerUnit()));
        }
        const index: number = (n => n<0?Math.ceil(n):Math.floor(n))(ChronoUnit["_$wrappers"][ChronoUnit.MONTHS].between(YearMonth.from(this.start), YearMonth.from(time)) / this.monthsPerStep());
        return /* isAfter */(
new Date(this.occurrence(index))
.getTime()
 > 
new Date(
time
)
.getTime())
 ? index - 1 : index;
    }

    /*private*/ occurrence(index: number): Date {
        return this.monthly() ? /* plusMonths */((d) => { 
let res = new Date(d.getTime()); 
let checkDay = res.getUTCDate(); 
res.setUTCMonth(res.getUTCMonth()
 + 
index * this.monthsPerStep()
); 
if (res.getUTCDate() !== checkDay) { res.setUTCDate(0); } 
return res; })(
new Date(this.start)
)
 : /* plusMinutes */((d) => { 
let res = new Date(d.getTime()); 
res.setUTCMinutes(res.getUTCMinutes()
 + (
index * this.every * this.minutesPerUnit()
)); 
return res; })(
new Date(this.start)
)
;
    }

    /*private*/ monthly(): boolean {
        return this.unit === RepeatUnit.MONTHS || this.unit === RepeatUnit.YEARS;
    }

    /*private*/ monthsPerStep(): number {
        return this.unit === RepeatUnit.YEARS ? this.every * OccurrenceSeries.MONTHS_PER_YEAR : this.every;
    }

    /*private*/ minutesPerUnit(): number {
        if (this.unit === RepeatUnit.HOURS){
            return 60;
        }
        return this.unit === RepeatUnit.DAYS ? 1440 : 7 * 1440;
    }
}
OccurrenceSeries["__class"] = "dtps.schedules.OccurrenceSeries";




import { RepeatUnit } from 'dtps/RepeatUnit';

