/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { UMLPArrayList } from '@umlp/commonj2ts';
import { IUMLPList } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';
import { StartRunTOP } from 'ftdt/commands/StartRunTOP';

/**
 * Starts a simulation run. The behaviour lives in {@link RunController}; a rejected start is
 * reported through the status message of the simulation service (SRS SIM-3), so the command
 * itself still succeeds.
 * @param {number} simulationDays
 * @param {number} simulationHours
 * @param {number} simulationMinutes
 * @param {number} speedMultiplier
 * @param {number} packageGenerationInterval
 * @param {number} mSortingLine01
 * @param {number} mVacuumGripper02
 * @param {number} mConveyorBelt01
 * @param {number} mVacuumGripper01
 * @param {number} mMultiProcessing01
 * @param {number} mHighBay01
 * @class
 * @extends StartRunTOP
 */
export class StartRun extends StartRunTOP {
    public constructor(simulationDays: number, simulationHours: number, simulationMinutes: number, speedMultiplier: number, packageGenerationInterval: number, mSortingLine01: number, mVacuumGripper02: number, mConveyorBelt01: number, mVacuumGripper01: number, mMultiProcessing01: number, mHighBay01: number) {
        super(simulationDays, simulationHours, simulationMinutes, speedMultiplier, packageGenerationInterval, mSortingLine01, mVacuumGripper02, mConveyorBelt01, mVacuumGripper01, mMultiProcessing01, mHighBay01);
    }

    /**
     * 
     * @return {StatusResult}
     */
    public async doAction(): Promise<StatusResult> {
throw new Error('This method can only be called in the backend!');
    }
}
StartRun["__class"] = "ftdt.commands.StartRun";




import { FtdtManager } from 'ftdt/FtdtManager';

