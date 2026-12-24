/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class RestartSimulationDeSer extends CommandDeSer<RestartSimulation> {
    async fromJsonObject(jsonObject: any): Promise<(RestartSimulation | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new RestartSimulation(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["simulationGemId"]));
    }

    public buildJson(command: RestartSimulation, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("simulationGemId", command.getSimulationGemId());
    }
}
RestartSimulationDeSer["__class"] = "dtps.commands.RestartSimulationDeSer";




import { RestartSimulation } from 'dtps/commands/RestartSimulation';

