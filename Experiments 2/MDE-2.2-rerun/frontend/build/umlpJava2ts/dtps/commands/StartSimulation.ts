/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StatusResult } from '@umlp/commonj2ts';
import { StartSimulationTOP } from 'dtps/commands/StartSimulationTOP';
import { StringHelper } from '@umlp/commonj2ts';

export class StartSimulation extends StartSimulationTOP {
    public constructor(simulationName: string, simulationSpeed: number, allMachines: boolean, machineKeys: string, errorChancePercent: number, nonRecoverableErrorChancePercent: number, maxRetriesPerPackage: number, errorRecoveryTimeSec: number, redPackagesCount: number, bluePackagesCount: number, packageOrder: string, randomSeed: number, verboseLog: boolean) {
        super(simulationName, simulationSpeed, allMachines, machineKeys, errorChancePercent, nonRecoverableErrorChancePercent, maxRetriesPerPackage, errorRecoveryTimeSec, redPackagesCount, bluePackagesCount, packageOrder, randomSeed, verboseLog);
    }

    /**
     * 
     * @return {StatusResult}
     */
    public async doAction(): Promise<StatusResult> {
throw new Error('This method can only be called in the backend!');
    }
}
StartSimulation["__class"] = "dtps.commands.StartSimulation";



