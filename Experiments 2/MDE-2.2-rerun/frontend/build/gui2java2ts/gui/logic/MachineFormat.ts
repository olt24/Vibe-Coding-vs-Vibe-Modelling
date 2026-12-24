/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The readable form of monitored values (SRS MON-3, I-15). JSweet-safe.
 * @class
 */
export class MachineFormat {
    public static yesNo(value: boolean): string {
        return value ? "yes" : "no";
    }

    /**
     * The belt's {@code forward}.
     * @param {boolean} forward
     * @return {string}
     */
    public static direction(forward: boolean): string {
        return forward ? "forward" : "backward";
    }

    /**
     * One value for the two signals of a gripper axis; the first named wins if both are true.
     * @param {boolean} first
     * @param {boolean} second
     * @param {string} firstName
     * @param {string} secondName
     * @return {string}
     */
    public static axis(first: boolean, second: boolean, firstName: string, secondName: string): string {
        if (first){
            return firstName;
        }
        return second ? secondName : "none";
    }

    /**
     * An angle in [0, 360) with two decimals.
     * @param {number} angle
     * @return {string}
     */
    public static degrees(angle: number): string {
        let hundredths: number = (<number>Math.round(angle * 100)|0);
        if (hundredths >= 36000){
            hundredths = hundredths - 36000;
        }
        return MachineFormat.decimal(hundredths) + " \u00b0";
    }

    public static celsius(temperature: number): string {
        return MachineFormat.decimal((<number>Math.round(temperature * 100)|0)) + " \u00b0C";
    }

    public static millimetres(length: number): string {
        return length + " mm";
    }

    public static grams(mass: number): string {
        return MachineFormat.twoDecimals(mass) + " g";
    }

    public static kilowattHours(energy: number): string {
        return MachineFormat.twoDecimals(energy) + " kWh";
    }

    public static percent(share: number): string {
        return share + " %";
    }

    /**
     * A non-negative total with two decimals. Totals keep growing while the line runs, so unlike
     * {@link #decimal} this does not count hundredths in an {@code int}.
     * @param {number} value
     * @return {string}
     */
    public static twoDecimals(value: number): string {
        const hundredths: number = Math.floor(value * 100 + 0.5);
        const whole: number = (n => n<0?Math.ceil(n):Math.floor(n))(<number>Math.floor(hundredths / 100));
        const rest: number = (<number>(hundredths - whole * 100.0)|0);
        return whole + (rest < 10 ? ".0" : ".") + rest;
    }

    /**
     * A non-negative number of hundredths as a number with two decimals.
     * @param {number} hundredths
     * @return {string}
     * @private
     */
    /*private*/ static decimal(hundredths: number): string {
        const whole: number = (<number>Math.floor(hundredths / 100.0)|0);
        const rest: number = hundredths - whole * 100;
        return whole + (rest < 10 ? ".0" : ".") + rest;
    }
}
MachineFormat["__class"] = "gui.logic.MachineFormat";



