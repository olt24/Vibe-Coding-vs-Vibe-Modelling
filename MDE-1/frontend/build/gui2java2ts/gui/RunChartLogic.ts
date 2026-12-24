/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The numbers, labels and texts of the charts and the machine table of the run view (SRS ANA-4,
 * ANA-5). Plain Java that is transpiled for the browser: loops instead of streams, no
 * String.format, no Comparator, no locale. Only Java code calls the static methods; the .gui files
 * go through instance helpers of the HWC class.
 * @class
 */
export class RunChartLogic {
    /**
     * The energy series has one entry per minute up to this duration, otherwise one per hour.
     */
    public static MINUTE_SERIES_LIMIT: number = 300;

    constructor() {
    }

    /**
     * The share of every energy in the total, in percent with one decimal. The last non-zero entry
     * takes the rounding difference, so that the shares add up to 100.0; all are 0 for a total of 0.
     * @param {double[]} energies
     * @return {double[]}
     */
    public static shares(energies: number[]): number[] {
        const result: number[] = (s => { let a=[]; while(s-->0) a.push(0); return a; })(energies.length);
        let total: number = 0.0;
        for(let i: number = 0; i < energies.length; i++) {{
            total += energies[i];
        };}
        if (total <= 0.0){
            return result;
        }
        let sumTenths: number = 0;
        let last: number = -1;
        for(let i: number = 0; i < energies.length; i++) {{
            const tenths: number = Math.round(energies[i] / total * 1000.0);
            result[i] = tenths / 10.0;
            sumTenths += tenths;
            if (energies[i] > 0.0){
                last = i;
            }
        };}
        if (last >= 0){
            const corrected: number = Math.round(result[last] * 10.0) + (1000 - sumTenths);
            result[last] = corrected / 10.0;
        }
        return result;
    }

    /**
     * The energy divided by the generated packages; 0 if there are none.
     * @param {number} energy
     * @param {number} generatedPackages
     * @return {number}
     */
    public static energyPerPackage(energy: number, generatedPackages: number): number {
        if (generatedPackages <= 0){
            return 0.0;
        }
        return energy / generatedPackages;
    }

    /**
     * The indices of the machines with the most overheating events; none if the maximum is 0.
     * @param {int[]} counts
     * @return {number[]}
     */
    public static async mostOverheating(counts: number[]): Promise<Array<number>> {
        const result: Array<number> = <any>([]);
        let max: number = 0;
        for(let i: number = 0; i < counts.length; i++) {{
            if (counts[i] > max){
                max = counts[i];
            }
        };}
        if (max <= 0){
            return result;
        }
        for(let i: number = 0; i < counts.length; i++) {{
            if (counts[i] === max){
                /* add */(result.push(i)>0);
            }
        };}
        return result;
    }

    /**
     * For example {@code Most overheating events (5): VacuumGripper01}.
     * @param {java.lang.String[]} names
     * @param {int[]} counts
     * @return {string}
     */
    public static async mostOverheatingText(names: string[], counts: number[]): Promise<string> {
        const most: Array<number> = (await GemListUtil.toArraySync(await RunChartLogic.mostOverheating(counts)));
        if (/* isEmpty */(most.length == 0)){
            return "No machine overheated";
        }
        let text: string = "";
        for(let i: number = 0; i < /* size */(<number>most.length); i++) {{
            text = text + (i === 0 ? "" : ", ") + names[/* get */most[i]];
        };}
        return "Most overheating events (" + counts[/* get */most[0]] + "): " + text;
    }

    /**
     * The labels {@code h0, h1, ...} of the packages per hour.
     * @param {number} count
     * @return {string[]}
     */
    public static async hourLabels(count: number): Promise<Array<string>> {
        const labels: Array<string> = <any>([]);
        for(let i: number = 0; i < count; i++) {{
            /* add */(labels.push("h" + i)>0);
        };}
        return labels;
    }

    /**
     * The labels of the energy series: minutes if T is at most 300 minutes, otherwise hours.
     * @param {number} count
     * @param {number} totalMinutes
     * @return {string[]}
     */
    public static async seriesLabels(count: number, totalMinutes: number): Promise<Array<string>> {
        const labels: Array<string> = <any>([]);
        const unit: string = totalMinutes <= RunChartLogic.MINUTE_SERIES_LIMIT ? " min" : " h";
        for(let i: number = 1; i <= count; i++) {{
            /* add */(labels.push(i + unit)>0);
        };}
        return labels;
    }

    /**
     * The unit of the x axis of the energy series.
     * @param {number} totalMinutes
     * @return {string}
     */
    public static seriesUnit(totalMinutes: number): string {
        return totalMinutes <= RunChartLogic.MINUTE_SERIES_LIMIT ? "minutes" : "hours";
    }

    /**
     * A whole number for a bar chart.
     * @param {number} value
     * @return {number}
     */
    public static whole(value: number): number {
        return (<number>Math.round(value)|0);
    }

    /**
     * Watt hours as whole milliwatt hours, so that small energies do not collapse to 0.
     * @param {number} wattHours
     * @return {number}
     */
    public static milliWattHours(wattHours: number): number {
        return (<number>Math.round(wattHours * 1000.0)|0);
    }

    /**
     * Minutes as whole seconds.
     * @param {number} minutes
     * @return {number}
     */
    public static seconds(minutes: number): number {
        return (<number>Math.round(minutes * 60.0)|0);
    }
}
RunChartLogic["__class"] = "gui.RunChartLogic";



