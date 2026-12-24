/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * What an imported file says: the parameters of a run, or in {@code problem} why it starts nothing.
 * The initial values are those of missing keys (SIM-9). JSweet-safe.
 * @class
 */
export class ImportedConfig {
    public problem: string;

    public simulationName: string;

    public simulationSpeed: number;

    public allMachines: boolean;

    public machineKeys: string;

    public errorChancePercent: number;

    public nonRecoverableErrorChancePercent: number;

    public maxRetriesPerPackage: number;

    public errorRecoveryTimeSec: number;

    public redPackagesCount: number;

    public bluePackagesCount: number;

    public packageOrder: string;

    public randomSeed: number;

    public verboseLog: boolean;

    constructor() {
        this.problem = "";
        this.simulationName = "";
        this.simulationSpeed = 0;
        this.allMachines = false;
        this.machineKeys = "";
        this.errorChancePercent = 0;
        this.nonRecoverableErrorChancePercent = 0;
        this.maxRetriesPerPackage = 2;
        this.errorRecoveryTimeSec = 0;
        this.redPackagesCount = 1;
        this.bluePackagesCount = 1;
        this.packageOrder = "COLOR_SORTED";
        this.randomSeed = 0;
        this.verboseLog = false;
    }
}
ImportedConfig["__class"] = "gui.logic.ImportedConfig";



