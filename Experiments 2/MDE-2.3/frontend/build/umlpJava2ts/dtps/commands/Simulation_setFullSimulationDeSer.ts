/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class Simulation_setFullSimulationDeSer extends CommandDeSer<Simulation_setFullSimulation> {
    async fromJsonObject(jsonObject: any): Promise<(Simulation_setFullSimulation | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new Simulation_setFullSimulation(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["fullSimulation"]));
    }

    public buildJson(command: Simulation_setFullSimulation, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("fullSimulation", command.isFullSimulation());
    }
}
Simulation_setFullSimulationDeSer["__class"] = "dtps.commands.Simulation_setFullSimulationDeSer";




import { Simulation_setFullSimulation } from 'dtps/commands/Simulation_setFullSimulation';

