/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StatusResult } from '@umlp/commonj2ts';
import { StartSimulationTOP } from 'dtps/commands/StartSimulationTOP';
import { StringHelper } from '@umlp/commonj2ts';

/**
 * Starts a run from the parameters of SRS Table 3.3; what no run can have creates nothing.
 * @param {string} simulationName
 * @param {number} simulationSpeed
 * @param {boolean} allMachines
 * @param {string} machineKeys
 * @param {number} errorChancePercent
 * @param {number} nonRecoverableErrorChancePercent
 * @param {number} maxRetriesPerPackage
 * @param {number} errorRecoveryTimeSec
 * @param {number} redPackagesCount
 * @param {number} bluePackagesCount
 * @param {string} packageOrder
 * @param {number} randomSeed
 * @param {boolean} verboseLog
 * @class
 * @extends StartSimulationTOP
 */
export class StartSimulation extends StartSimulationTOP {
    public constructor(simulationName: string, simulationSpeed: number, allMachines: boolean, machineKeys: string, errorChancePercent: number, nonRecoverableErrorChancePercent: number, maxRetriesPerPackage: number, errorRecoveryTimeSec: number, redPackagesCount: number, bluePackagesCount: number, packageOrder: string, randomSeed: number, verboseLog: boolean) {
        super(simulationName, simulationSpeed, allMachines, machineKeys, errorChancePercent, nonRecoverableErrorChancePercent, maxRetriesPerPackage, errorRecoveryTimeSec, redPackagesCount, bluePackagesCount, packageOrder, randomSeed, verboseLog);
    }

    /**
     * 
     * @return {StatusResult}
     */
    public async doAction(): Promise<StatusResult> {
        const handler: SimulationCommands.Handler = SimulationCommands.handler();
        const done: boolean = handler != null && await handler.start(this.getSimulationName(), this.getSimulationSpeed(), this.isAllMachines(), this.getMachineKeys(), this.getErrorChancePercent(), this.getNonRecoverableErrorChancePercent(), this.getMaxRetriesPerPackage(), this.getErrorRecoveryTimeSec(), this.getRedPackagesCount(), this.getBluePackagesCount(), this.getPackageOrder(), this.getRandomSeed(), this.isVerboseLog());
        return done ? this.replySuccess() : this.replyFail();
    }
}
StartSimulation["__class"] = "dtps.commands.StartSimulation";




import { SimulationCommands } from 'dtps/SimulationCommands';

