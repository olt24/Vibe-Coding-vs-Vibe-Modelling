/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * Figures of the run progress display (SRS SIM-7): the percentage, the time text and the bar
 * segments. Plain static code transpiled by JSweet, so no integer division and no
 * <code>String.format</code> are used.
 * @class
 */
export class RunProgressRules {
    /**
     * Number of segments of the progress bar; each stands for 2 percent.
     */
    public static SEGMENTS: number = 50;

    /**
     * Marker for a filled segment in the bar list.
     */
    public static FILLED: string = "on";

    /**
     * Marker for an empty segment in the bar list.
     */
    public static EMPTY: string = "off";

    constructor() {
    }

    /**
     * elapsed / total x 100 rounded down, limited to 0..100; 0 if the total is not positive.
     * @param {number} elapsedSeconds
     * @param {number} totalSeconds
     * @return {number}
     */
    public static percent(elapsedSeconds: number, totalSeconds: number): number {
        if (totalSeconds <= 0 || elapsedSeconds <= 0){
            return 0;
        }
        const p: number = Math.floor(elapsedSeconds * 100.0 / totalSeconds);
        if (p > 100){
            return 100;
        }
        return (n => n<0?Math.ceil(n):Math.floor(n))(<number>p);
    }

    /**
     * Seconds as "m min s s", e.g. 300 gives "5 min 0 s".
     * @param {number} seconds
     * @return {string}
     */
    public static minutesAndSeconds(seconds: number): string {
        const s: number = seconds < 0 ? 0 : seconds;
        const minutes: number = Math.floor(s / 60.0);
        const rest: number = s - (n => n<0?Math.ceil(n):Math.floor(n))(<number>minutes) * 60;
        return (n => n<0?Math.ceil(n):Math.floor(n))(<number>minutes) + " min " + rest + " s";
    }

    /**
     * The number of filled segments for a percentage: floor(percent / 2), at most SEGMENTS.
     * @param {number} percent
     * @return {number}
     */
    public static filledSegments(percent: number): number {
        const filled: number = (n => n<0?Math.ceil(n):Math.floor(n))(<number>Math.floor(percent / 2.0));
        if (filled < 0){
            return 0;
        }
        if (filled > RunProgressRules.SEGMENTS){
            return RunProgressRules.SEGMENTS;
        }
        return (<number>filled|0);
    }

    /**
     * A fresh list of SEGMENTS markers, the first filledSegments(percent) of them FILLED.
     * @param {number} percent
     * @return {string[]}
     */
    public static async segments(percent: number): Promise<Array<string>> {
        const filled: number = RunProgressRules.filledSegments(percent);
        const list: Array<string> = <any>([]);
        for(let i: number = 0; i < RunProgressRules.SEGMENTS; i++) {{
            /* add */(list.push(i < filled ? RunProgressRules.FILLED : RunProgressRules.EMPTY)>0);
        };}
        return list;
    }

    /**
     * The route of the results page of a run, e.g. "/gui/RunView/7".
     * @param {number} runId
     * @return {string}
     */
    public static resultsRoute(runId: number): string {
        return "/gui/RunView/" + runId;
    }
}
RunProgressRules["__class"] = "gui.RunProgressRules";



