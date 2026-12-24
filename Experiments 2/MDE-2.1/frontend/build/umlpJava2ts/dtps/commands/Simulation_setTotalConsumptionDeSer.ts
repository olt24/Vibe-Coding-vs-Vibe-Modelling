/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class Simulation_setTotalConsumptionDeSer extends CommandDeSer<Simulation_setTotalConsumption> {
    async fromJsonObject(jsonObject: any): Promise<(Simulation_setTotalConsumption | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new Simulation_setTotalConsumption(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["totalConsumption"]));
    }

    public buildJson(command: Simulation_setTotalConsumption, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("totalConsumption", command.getTotalConsumption());
    }
}
Simulation_setTotalConsumptionDeSer["__class"] = "dtps.commands.Simulation_setTotalConsumptionDeSer";




import { Simulation_setTotalConsumption } from 'dtps/commands/Simulation_setTotalConsumption';

