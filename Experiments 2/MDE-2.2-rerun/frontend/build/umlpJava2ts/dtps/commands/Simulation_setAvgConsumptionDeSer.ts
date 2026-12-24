/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class Simulation_setAvgConsumptionDeSer extends CommandDeSer<Simulation_setAvgConsumption> {
    async fromJsonObject(jsonObject: any): Promise<(Simulation_setAvgConsumption | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new Simulation_setAvgConsumption(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["avgConsumption"]));
    }

    public buildJson(command: Simulation_setAvgConsumption, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("avgConsumption", command.getAvgConsumption());
    }
}
Simulation_setAvgConsumptionDeSer["__class"] = "dtps.commands.Simulation_setAvgConsumptionDeSer";




import { Simulation_setAvgConsumption } from 'dtps/commands/Simulation_setAvgConsumption';

