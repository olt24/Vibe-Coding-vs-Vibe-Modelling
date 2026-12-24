/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StatusResult } from '@umlp/commonj2ts';
import { RestartSimulationTOP } from 'dtps/commands/RestartSimulationTOP';

/**
 * Starts a new run like an ended one (same name, parameters and seed); the old run stays.
 * @param {number} simulationGemId
 * @class
 * @extends RestartSimulationTOP
 */
export class RestartSimulation extends RestartSimulationTOP {
    public constructor(simulationGemId: number) {
        super(simulationGemId);
    }

    /**
     * 
     * @return {StatusResult}
     */
    public async doAction(): Promise<StatusResult> {
        const handler: SimulationCommands.Handler = SimulationCommands.handler();
        return handler != null && await handler.restart(this.getSimulationGemId()) ? this.replySuccess() : this.replyFail();
    }
}
RestartSimulation["__class"] = "dtps.commands.RestartSimulation";




import { SimulationCommands } from 'dtps/SimulationCommands';

