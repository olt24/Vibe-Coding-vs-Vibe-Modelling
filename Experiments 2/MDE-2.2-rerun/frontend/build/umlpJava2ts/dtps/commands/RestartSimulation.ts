/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StatusResult } from '@umlp/commonj2ts';
import { RestartSimulationTOP } from 'dtps/commands/RestartSimulationTOP';

export class RestartSimulation extends RestartSimulationTOP {
    public constructor(simulationGemId: number) {
        super(simulationGemId);
    }

    /**
     * 
     * @return {StatusResult}
     */
    public async doAction(): Promise<StatusResult> {
throw new Error('This method can only be called in the backend!');
    }
}
RestartSimulation["__class"] = "dtps.commands.RestartSimulation";



