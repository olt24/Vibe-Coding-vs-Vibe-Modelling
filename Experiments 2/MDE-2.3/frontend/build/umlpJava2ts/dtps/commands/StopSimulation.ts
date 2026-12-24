/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StatusResult } from '@umlp/commonj2ts';
import { StopSimulationTOP } from 'dtps/commands/StopSimulationTOP';

/**
 * Stops a running run (SIM-6, MOD-7).
 * @param {number} simulationGemId
 * @class
 * @extends StopSimulationTOP
 */
export class StopSimulation extends StopSimulationTOP {
    public constructor(simulationGemId: number) {
        super(simulationGemId);
    }

    /**
     * The browser only sends the command; the runs it acts on exist in the backend.
     * @return {StatusResult}
     */
    public async doAction(): Promise<StatusResult> {
throw new Error('This method can only be called in the backend!');
    }
}
StopSimulation["__class"] = "dtps.commands.StopSimulation";




import { RunActions } from 'dtps/RunActions';

