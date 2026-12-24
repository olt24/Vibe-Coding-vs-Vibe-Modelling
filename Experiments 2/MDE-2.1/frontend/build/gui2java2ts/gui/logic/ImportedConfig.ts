/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * What reading a configuration file gave: either the 13 values of SRS Table 3.3 or the
 * messages that name why the file starts nothing. Plain data that also runs in the browser.
 * @class
 */
export class ImportedConfig {
    /**
     * Empty when the file may start a run.
     */
    public messages: Array<string>;

    public simulationName: string;

    public simulationSpeed: number;

    public allMachines: boolean;

    /**
     * In line order, each once, for a partial run; empty for a full run.
     */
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

    public isValid(): boolean {
        return /* size */(<number>this.messages.length) === 0;
    }

    constructor() {
        this.messages = <any>([]);
        this.simulationName = "";
        if (this.simulationSpeed === undefined) { this.simulationSpeed = 0; }
        if (this.allMachines === undefined) { this.allMachines = false; }
        this.machineKeys = "";
        if (this.errorChancePercent === undefined) { this.errorChancePercent = 0; }
        if (this.nonRecoverableErrorChancePercent === undefined) { this.nonRecoverableErrorChancePercent = 0; }
        this.maxRetriesPerPackage = 2;
        if (this.errorRecoveryTimeSec === undefined) { this.errorRecoveryTimeSec = 0; }
        this.redPackagesCount = 1;
        this.bluePackagesCount = 1;
        this.packageOrder = SimulationForm.COLOR_SORTED;
        if (this.randomSeed === undefined) { this.randomSeed = 0; }
        if (this.verboseLog === undefined) { this.verboseLog = false; }
    }
}
ImportedConfig["__class"] = "gui.logic.ImportedConfig";




import { SimulationForm } from './SimulationForm';

