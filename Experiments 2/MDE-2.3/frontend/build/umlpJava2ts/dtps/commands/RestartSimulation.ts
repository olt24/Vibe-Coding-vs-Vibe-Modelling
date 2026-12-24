/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StatusResult } from '@umlp/commonj2ts';
import { RestartSimulationTOP } from 'dtps/commands/RestartSimulationTOP';

/**
 * Starts an ended run again as a new one with the same parameters and seed (SIM-6).
 * @param {number} simulationGemId
 * @class
 * @extends RestartSimulationTOP
 */
export class RestartSimulation extends RestartSimulationTOP {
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
RestartSimulation["__class"] = "dtps.commands.RestartSimulation";




import { RunActions } from 'dtps/RunActions';

