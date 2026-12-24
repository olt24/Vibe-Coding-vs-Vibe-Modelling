/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class StopSimulationDeSer extends CommandDeSer<StopSimulation> {
    async fromJsonObject(jsonObject: any): Promise<(StopSimulation | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new StopSimulation(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["simulationGemId"]));
    }

    public buildJson(command: StopSimulation, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("simulationGemId", command.getSimulationGemId());
    }
}
StopSimulationDeSer["__class"] = "dtps.commands.StopSimulationDeSer";




import { StopSimulation } from 'dtps/commands/StopSimulation';

