/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * Selection and texts of the run list and the run view (SRS ANA-1, ANA-3, PER-5). Plain Java that
 * is transpiled for the browser: loops instead of streams, no String.format, no Comparator, no
 * locale. Only Java code calls the static methods; the .gui files go through instance helpers of
 * the HWC classes. Every method builds fresh lists and never changes the list it is given.
 * @class
 */
export class RunListLogic {
    /**
     * How many runs the list loads and shows at a time.
     */
    public static RUN_PAGE_SIZE: number = 50;

    /**
     * The prefix of the filter for the newest runs; the backend answers {@code newest:<N>}.
     */
    public static NEWEST_FILTER: string = "newest:";

    /**
     * The tolerance when a multiplier is compared with 1.0.
     */
    static EPSILON: number = 1.0E-9;

    constructor() {
    }

    /**
     * The {@code count} highest ids, highest first. Only ids are sorted; the runs behind them are
     * loaded by the caller, only these.
     * @param {number[]} ids
     * @param {number} count
     * @return {number[]}
     */
    public static async newestIds(ids: Array<number>, count: number): Promise<Array<number>> {
        const sorted: Array<number> = <any>([]);
        if (ids == null){
            return sorted;
        }
        for(let i: number = 0; i < /* size */(<number>ids.length); i++) {{
            const id: number = /* get */ids[i];
            let at: number = /* size */(<number>sorted.length);
            while((at > 0 && /* get */sorted[at - 1] < id)) {{
                at--;
            }};
            /* add */sorted.splice(at, 0, id);
        };}
        while((/* size */(<number>sorted.length) > count)) {{
            /* remove */sorted.splice(/* size */(<number>sorted.length) - 1, 1)[0];
        }};
        return sorted;
    }

    /**
     * How many of the multipliers are not equal to 1.0.
     * @param {double[]} multipliers
     * @return {number}
     */
    public static changedMachines(multipliers: number[]): number {
        let count: number = 0;
        for(let i: number = 0; i < multipliers.length; i++) {{
            const difference: number = multipliers[i] - 1.0;
            if (difference > RunListLogic.EPSILON || difference < -RunListLogic.EPSILON){
                count++;
            }
        };}
        return count;
    }

    /**
     * For example {@code s = 2, g = 1.0, 1 machines with m ≠ 1.0}.
     * @param {number} speedMultiplier
     * @param {number} packageGenerationInterval
     * @param {double[]} multipliers
     * @return {string}
     */
    public static summaryText(speedMultiplier: number, packageGenerationInterval: number, multipliers: number[]): string {
        return "s = " + speedMultiplier + ", g = " + RunListLogic.decimals(packageGenerationInterval, 1) + ", " + RunListLogic.changedMachines(multipliers) + " machines with m \u2260 1.0";
    }

    /**
     * For example {@code 1 h 15 min 0 s}; below a minute {@code 45 s}.
     * @param {number} millis
     * @return {string}
     */
    public static formatDuration(millis: number): string {
        const seconds: number = Math.round(Math.max(0, millis) / 1000.0);
        const hours: number = (n => n<0?Math.ceil(n):Math.floor(n))(seconds / 3600);
        const minutes: number = (n => n<0?Math.ceil(n):Math.floor(n))((seconds % 3600) / 60);
        const rest: number = seconds % 60;
        if (hours > 0){
            return hours + " h " + minutes + " min " + rest + " s";
        }
        if (minutes > 0){
            return minutes + " min " + rest + " s";
        }
        return rest + " s";
    }

    /**
     * {@code yyyy-MM-dd HH:mm:ss} from the parts of a local timestamp.
     * @param {number} year
     * @param {number} month
     * @param {number} day
     * @param {number} hour
     * @param {number} minute
     * @param {number} second
     * @return {string}
     */
    public static startText(year: number, month: number, day: number, hour: number, minute: number, second: number): string {
        return year + "-" + RunListLogic.two(month) + "-" + RunListLogic.two(day) + " " + RunListLogic.two(hour) + ":" + RunListLogic.two(minute) + ":" + RunListLogic.two(second);
    }

    /*private*/ static two(value: number): string {
        return value < 10 ? "0" + value : "" + value;
    }

    /**
     * The value rounded to the given number of decimals (0 to 3), without locale or exponent.
     * @param {number} value
     * @param {number} places
     * @return {string}
     */
    public static decimals(value: number, places: number): string {
        let factor: number = 1;
        for(let i: number = 0; i < places; i++) {{
            factor = factor * 10;
        };}
        const scaled: number = Math.round(Math.abs(value) * factor);
        const sign: string = value < 0 && scaled !== 0 ? "-" : "";
        if (places === 0){
            return sign + scaled;
        }
        let fraction: string = "" + (scaled % factor);
        while((fraction.length < places)) {{
            fraction = "0" + fraction;
        }};
        return sign + ((n => n<0?Math.ceil(n):Math.floor(n))(scaled / factor)) + "." + fraction;
    }

    /**
     * The total energy divided by the number of generated packages; 0 if there are none.
     * @param {number} totalEnergy
     * @param {number} generatedPackages
     * @return {number}
     */
    public static energyPerPackage(totalEnergy: number, generatedPackages: number): number {
        if (generatedPackages <= 0){
            return 0.0;
        }
        return totalEnergy / generatedPackages;
    }

    /**
     * The simulated duration T in minutes from the stored parameters.
     * @param {number} days
     * @param {number} hours
     * @param {number} minutes
     * @return {number}
     */
    public static totalMinutes(days: number, hours: number, minutes: number): number {
        return days * 1440 + hours * 60 + minutes;
    }

    /**
     * The difference of generated against expected packages in percent with one decimal, for
     * example {@code -42.7 %}; {@code -} if no package was expected.
     * @param {number} expectedPackages
     * @param {number} generatedPackages
     * @return {string}
     */
    public static differenceText(expectedPackages: number, generatedPackages: number): string {
        if (expectedPackages <= 0){
            return "-";
        }
        const percent: number = (generatedPackages - expectedPackages) * 100.0 / expectedPackages;
        const tenths: number = Math.round(Math.abs(percent) * 10.0);
        const sign: string = tenths === 0 ? "" : (percent < 0 ? "-" : "+");
        return sign + ((n => n<0?Math.ceil(n):Math.floor(n))(tenths / 10)) + "." + (tenths % 10) + " %";
    }
}
RunListLogic["__class"] = "gui.RunListLogic";



