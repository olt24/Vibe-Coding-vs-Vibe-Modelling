/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
/**
 * Constants of SRS Table 1.3 under their exact SRS names. Time constants are simulated
 * milliseconds; {@link #OVERHEAT_TIMEOUT} and {@link #RESTART_TIME} are divided by the machine
 * speed multiplier where they are used.
 * @class
 */
export class SimConstants {
    /**
     * Power of a simulated machine in a wait state, in W.
     */
    public static IDLE_ENERGY_USAGE: number = 24;

    /**
     * Power of a simulated machine during an activity, in W.
     */
    public static ACTIVE_ENERGY_USAGE: number = 120;

    /**
     * Power while restarting after overheating, in W.
     */
    public static RESTART_ENERGY_USAGE: number = 60;

    /**
     * Overheating starts when a heat level exceeds this value.
     */
    public static HEAT_THRESHOLD: number = 20;

    /**
     * Every heat level drops by 1 at each multiple of this period (simulated ms).
     */
    public static COOLING_INTERVAL_MS: number = 180000;

    /**
     * Length of the overheated phase at 0 W (simulated ms, divided by the multiplier).
     */
    public static OVERHEAT_TIMEOUT: number = 30000;

    /**
     * Length of the restart phase (simulated ms, divided by the multiplier).
     */
    public static RESTART_TIME: number = 5000;

    /**
     * Most recent packages shown in package tracking.
     */
    public static MAX_PACKETS: number = 100;

    /**
     * Stored runs used per prediction.
     */
    public static K: number = 5;

    /**
     * Candidate parameter sets per optimization request.
     */
    public static PREDICTION_RANDOM_SAMPLES: number = 1000;

    constructor() {
    }
}
SimConstants["__class"] = "ftdt.sim.SimConstants";



