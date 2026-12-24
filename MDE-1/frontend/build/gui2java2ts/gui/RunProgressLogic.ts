/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The calculations and texts of the run progress display: the percentage rounded down and times as
 * minutes and seconds. Plain Java that is transpiled for the browser: whole-number arithmetic, no
 * String.format and no regular expressions. Only Java code calls the static methods; the .gui
 * files go through instance helpers of the HWC classes.
 * @class
 */
export class RunProgressLogic {
    constructor() {
    }

    /**
     * Elapsed ÷ total × 100 rounded down; 0 if the total is not positive; between 0 and 100.
     * @param {number} elapsedSeconds
     * @param {number} totalSeconds
     * @return {number}
     */
    public static percent(elapsedSeconds: number, totalSeconds: number): number {
        if (totalSeconds <= 0 || elapsedSeconds <= 0){
            return 0;
        }
        if (elapsedSeconds >= totalSeconds){
            return 100;
        }
        return (<number>((n => n<0?Math.ceil(n):Math.floor(n))((elapsedSeconds * 100) / totalSeconds))|0);
    }

    /**
     * Simulated seconds as {@code mm:ss}; the minutes are not limited to 59.
     * @param {number} seconds
     * @return {string}
     */
    public static formatTime(seconds: number): string {
        const value: number = seconds < 0 ? 0 : seconds;
        const minutes: number = (n => n<0?Math.ceil(n):Math.floor(n))(value / 60);
        const rest: number = value % 60;
        return RunProgressLogic.pad(minutes) + ":" + RunProgressLogic.pad(rest);
    }

    /*private*/ static pad(number: number): string {
        return number < 10 ? "0" + number : "" + number;
    }

    /**
     * The width of the bar fill, for example {@code 50%}.
     * @param {number} elapsedSeconds
     * @param {number} totalSeconds
     * @return {string}
     */
    public static barWidth(elapsedSeconds: number, totalSeconds: number): string {
        return RunProgressLogic.percent(elapsedSeconds, totalSeconds) + "%";
    }

    /**
     * For example {@code 50 %, elapsed 02:30 of 05:00}.
     * @param {number} elapsedSeconds
     * @param {number} totalSeconds
     * @return {string}
     */
    public static timeText(elapsedSeconds: number, totalSeconds: number): string {
        return RunProgressLogic.percent(elapsedSeconds, totalSeconds) + " % done, elapsed " + RunProgressLogic.formatTime(elapsedSeconds) + " of " + RunProgressLogic.formatTime(totalSeconds) + " simulated";
    }

    /**
     * For example {@code Packages: 10 expected, 7 generated, 5 completed; overheating events: 2}.
     * @param {number} expected
     * @param {number} generated
     * @param {number} completed
     * @param {number} overheating
     * @return {string}
     */
    public static packagesText(expected: number, generated: number, completed: number, overheating: number): string {
        return "Packages: " + expected + " expected, " + generated + " generated, " + completed + " completed; overheating events: " + overheating;
    }
}
RunProgressLogic["__class"] = "gui.RunProgressLogic";



