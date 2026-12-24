/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StatusResult } from '@umlp/commonj2ts';
import { StopSimulationTOP } from 'dtps/commands/StopSimulationTOP';

/**
 * Stops a run that works; it then ends as FAILED with "Stopped by user". Anything else changes nothing.
 * @param {number} simulationGemId
 * @class
 * @extends StopSimulationTOP
 */
export class StopSimulation extends StopSimulationTOP {
    public constructor(simulationGemId: number) {
        super(simulationGemId);
    }

    /**
     * 
     * @return {StatusResult}
     */
    public async doAction(): Promise<StatusResult> {
        const handler: SimulationCommands.Handler = SimulationCommands.handler();
        return handler != null && await handler.stop(this.getSimulationGemId()) ? this.replySuccess() : this.replyFail();
    }
}
StopSimulation["__class"] = "dtps.commands.StopSimulation";




import { SimulationCommands } from 'dtps/SimulationCommands';

