/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The texts of the dashboard and the band of a health score (SRS MON-1). A negative score
 * means unknown; it is in no band. Plain Java that also runs in the browser.
 * @class
 */
export class DashboardText {
    public static healthText(score: number): string {
        return score < 0 ? "N/A" : score + " %";
    }

    public static isGood(score: number): boolean {
        return score >= UiConstants.HEALTH_GOOD_FROM;
    }

    public static isFair(score: number): boolean {
        return score >= UiConstants.HEALTH_FAIR_FROM && score < UiConstants.HEALTH_GOOD_FROM;
    }

    public static isPoor(score: number): boolean {
        return score >= 0 && score < UiConstants.HEALTH_FAIR_FROM;
    }

    public static grams(value: number): string {
        return MachineText.twoDecimals(value) + " g";
    }

    public static kilowattHours(value: number): string {
        return MachineText.twoDecimals(value) + " kWh";
    }
}
DashboardText["__class"] = "gui.logic.DashboardText";




import { MachineText } from './MachineText';


import { UiConstants } from './UiConstants';

