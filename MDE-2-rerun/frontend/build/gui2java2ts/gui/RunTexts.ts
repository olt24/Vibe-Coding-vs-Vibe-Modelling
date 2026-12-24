/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * How the values of stored runs read, the same in Java and in the browser.
 * @class
 */
export class RunTexts {
    /**
     * The number of runs the run list adds at a time.
     */
    public static RUN_PAGE_SIZE: number = 50;

    /**
     * A non-negative number with one decimal.
     * @param {number} value
     * @return {string}
     */
    public static oneDecimal(value: number): string {
        const tenths: number = Math.round(value * 10);
        const whole: number = (n => n<0?Math.ceil(n):Math.floor(n))(<number>Math.floor(tenths / 10.0));
        return whole + "." + (tenths - whole * 10);
    }

    /**
     * A non-negative number with two decimals.
     * @param {number} value
     * @return {string}
     */
    public static twoDecimals(value: number): string {
        const hundredths: number = Math.round(value * 100);
        const whole: number = (n => n<0?Math.ceil(n):Math.floor(n))(<number>Math.floor(hundredths / 100.0));
        const rest: number = hundredths - whole * 100;
        return whole + (rest < 10 ? ".0" : ".") + rest;
    }

    /**
     * (generated − expected) ÷ expected × 100 with one decimal; expected must not be 0.
     * @param {number} expected
     * @param {number} generated
     * @return {string}
     */
    public static differenceInPercent(expected: number, generated: number): string {
        const tenths: number = Math.round(Math.abs(generated - expected) * 1000.0 / expected);
        const sign: string = generated < expected && tenths > 0 ? "-" : "";
        return sign + RunTexts.oneDecimal(tenths / 10.0) + " %";
    }

    /**
     * A duration given in milliseconds, in whole hours, minutes and seconds.
     * @param {number} millis
     * @return {string}
     */
    public static duration(millis: number): string {
        const seconds: number = (n => n<0?Math.ceil(n):Math.floor(n))(<number>Math.floor(millis / 1000.0));
        const hours: number = (n => n<0?Math.ceil(n):Math.floor(n))(<number>Math.floor(seconds / 3600.0));
        const minutes: number = (n => n<0?Math.ceil(n):Math.floor(n))(<number>Math.floor((seconds - hours * 3600) / 60.0));
        const rest: number = seconds - hours * 3600 - minutes * 60;
        const text: string = minutes + " min " + rest + " s";
        return hours > 0 ? hours + " h " + text : text;
    }

    public static dateTime(time: Date): string {
        const date = new Date(<any>time); const two = (value: number) => (value < 10 ? '0' : '') + value; return date.getFullYear() + '-' + two(date.getMonth() + 1) + '-' + two(date.getDate()) + ' ' + two(date.getHours()) + ':' + two(date.getMinutes()) + ':' + two(date.getSeconds());
    }

    public static twoDigits(value: number): string {
        return value < 10 ? "0" + value : "" + value;
    }
}
RunTexts["__class"] = "gui.RunTexts";



