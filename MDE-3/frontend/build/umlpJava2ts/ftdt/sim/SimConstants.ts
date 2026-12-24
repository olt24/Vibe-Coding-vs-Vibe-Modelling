/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';

/**
 * Constants of SRS Table 1.3 and the machine names of Table 1.2.
 * Names are the exact SRS identifiers. Simulated-time constants are in milliseconds
 * (OVERHEAT_TIMEOUT and RESTART_TIME are divided by the machine multiplier by the caller).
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
     * Every heat level drops by 1 at each multiple of this period, in simulated ms.
     */
    public static COOLING_INTERVAL_MS: number = 180000;

    /**
     * Length of the overheated phase at 0 W, in simulated ms at multiplier 1.
     */
    public static OVERHEAT_TIMEOUT: number = 30000;

    /**
     * Length of the restart phase, in simulated ms at multiplier 1.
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

    /**
     * Machine names in process order (SRS Table 1.2).
     */
    public static MACHINES: IUMLPList<string>; public static MACHINES_$LI$(): IUMLPList<string> { if (SimConstants.MACHINES == null) { SimConstants.MACHINES = /* unmodifiableList */new UMLPArrayList(/* asList */new UMLPArrayList(["SortingLine01", "VacuumGripper02", "ConveyorBelt01", "VacuumGripper01", "MultiProcessing01", "HighBay01"])); }  return SimConstants.MACHINES; }

    constructor() {
    }
}
SimConstants["__class"] = "ftdt.sim.SimConstants";



