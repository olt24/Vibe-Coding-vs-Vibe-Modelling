/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The figures of the run comparison (SRS ANA-2, PER-5). Plain static code transpiled by JSweet: no
 * exceptions, no integer division, no <code>String.format</code>, no streams. Every list it
 * returns is new.
 * @class
 */
export class RunCompareRules {
    /**
     * How many runs are compared: the runs with the three highest IDs.
     */
    public static COMPARE_COUNT: number = 3;

    constructor() {
    }

    /**
     * The IDs of the runs to compare: the highest {@link #COMPARE_COUNT}, newest first.
     * @param {number[]} ids
     * @return {number[]}
     */
    public static async newestIds(ids: Array<number>): Promise<Array<number>> {
        return (await GemListUtil.toArraySync(await RunWindow.firstN((await GemListUtil.toArraySync((await RunWindow.sortDescending(ids)))), RunCompareRules.COMPARE_COUNT)));
    }

    /**
     * (generated - expected) / expected x 100; 0 if nothing was expected.
     * @param {number} expected
     * @param {number} generated
     * @return {number}
     */
    public static differencePercent(expected: number, generated: number): number {
        if (expected <= 0){
            return 0.0;
        }
        return (<number>generated - <number>expected) / <number>expected * 100.0;
    }

    /**
     * The difference as text: "-42.7 %", "12.5 %", "0.0 %", or "n/a" if nothing was expected. The
     * magnitude is rounded half up to one decimal, the sign is written only if the rounded value is
     * not zero.
     * @param {number} expected
     * @param {number} generated
     * @return {string}
     */
    public static differenceText(expected: number, generated: number): string {
        if (expected <= 0){
            return "n/a";
        }
        const difference: number = RunCompareRules.differencePercent(expected, generated);
        const magnitude: number = Math.abs(difference);
        const zero: boolean = Math.floor(magnitude * 10.0 + 0.5) <= 0.0;
        const sign: string = difference < 0 && !zero ? "-" : "";
        return sign + SimulationFormRules.oneDecimal(magnitude) + " %";
    }

    /**
     * The text lines of one column: start, real duration, packages per hour (the real throughput),
     * total energy, expected and generated packages and their difference.
     * @param {string} start
     * @param {string} duration
     * @param {number} realThroughput
     * @param {number} totalEnergy
     * @param {number} expected
     * @param {number} generated
     * @return {string[]}
     */
    public static async columnLines(start: string, duration: string, realThroughput: number, totalEnergy: number, expected: number, generated: number): Promise<Array<string>> {
        const lines: Array<string> = <any>([]);
        /* add */(lines.push("Started: " + start)>0);
        /* add */(lines.push("Real duration: " + duration)>0);
        /* add */(lines.push("Packages per hour: " + SimulationFormRules.oneDecimal(realThroughput))>0);
        /* add */(lines.push("Total energy: " + SimulationFormRules.oneDecimal(totalEnergy) + " Wh")>0);
        /* add */(lines.push("Expected packages: " + expected)>0);
        /* add */(lines.push("Generated packages: " + generated)>0);
        /* add */(lines.push("Difference: " + RunCompareRules.differenceText(expected, generated))>0);
        return lines;
    }
}
RunCompareRules["__class"] = "gui.RunCompareRules";




import { SimulationFormRules } from './SimulationFormRules';


import { RunWindow } from './RunWindow';

