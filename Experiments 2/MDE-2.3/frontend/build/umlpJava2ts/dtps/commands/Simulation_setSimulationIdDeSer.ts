/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class Simulation_setSimulationIdDeSer extends CommandDeSer<Simulation_setSimulationId> {
    async fromJsonObject(jsonObject: any): Promise<(Simulation_setSimulationId | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new Simulation_setSimulationId(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["simulationId"]));
    }

    public buildJson(command: Simulation_setSimulationId, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("simulationId", command.getSimulationId());
    }
}
Simulation_setSimulationIdDeSer["__class"] = "dtps.commands.Simulation_setSimulationIdDeSer";




import { Simulation_setSimulationId } from 'dtps/commands/Simulation_setSimulationId';

