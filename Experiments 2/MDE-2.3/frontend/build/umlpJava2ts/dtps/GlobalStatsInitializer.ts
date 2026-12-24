/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
/**
 * Creates the single {@link GlobalStats} instance of a running backend.
 * @class
 */
export class GlobalStatsInitializer {
    public static UNKNOWN_HEALTH_SCORE: number = -1;

    constructor() {
    }

    /**
     * Creates the instance with unknown health score and zero totals, unless one exists already.
     */
    public static async createIfAbsent() {
        if (!(await DtpsManager.getGlobalStatsList()).isEmpty()){
            return;
        }
        /* orElseThrow */((v, getError) => { if (v == null) throw getError(); return v; })((await (await DtpsManager.globalStatsBuilder()).healthScore(GlobalStatsInitializer.UNKNOWN_HEALTH_SCORE).totalCo2Emissions(0.0).totalEnergyConsumption(0.0).build()),() => Object.defineProperty(new Error("GlobalStats could not be created"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.IllegalStateException','java.lang.Object','java.lang.RuntimeException','java.lang.Exception'] }));
    }
}
GlobalStatsInitializer["__class"] = "dtps.GlobalStatsInitializer";




import { DtpsManager } from 'dtps/DtpsManager';

