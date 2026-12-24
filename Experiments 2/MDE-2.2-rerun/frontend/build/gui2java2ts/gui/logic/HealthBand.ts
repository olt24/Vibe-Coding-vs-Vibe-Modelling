/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The bands in which the dashboard shows the health score (MON-1). JSweet-safe.
 * @class
 */
export class HealthBand {
    static GOOD_FROM: number = 80;

    static FAIR_FROM: number = 50;

    /**
     * A negative score stands for unknown.
     * @param {number} score
     * @return {boolean}
     */
    public static isUnknown(score: number): boolean {
        return score < 0;
    }

    public static isGood(score: number): boolean {
        return score >= HealthBand.GOOD_FROM;
    }

    public static isFair(score: number): boolean {
        return score >= HealthBand.FAIR_FROM && score < HealthBand.GOOD_FROM;
    }

    public static isPoor(score: number): boolean {
        return score >= 0 && score < HealthBand.FAIR_FROM;
    }
}
HealthBand["__class"] = "gui.logic.HealthBand";



