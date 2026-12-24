/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class GlobalStats_setTotalEnergyConsumptionDeSer extends CommandDeSer<GlobalStats_setTotalEnergyConsumption> {
    async fromJsonObject(jsonObject: any): Promise<(GlobalStats_setTotalEnergyConsumption | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new GlobalStats_setTotalEnergyConsumption(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["totalEnergyConsumption"]));
    }

    public buildJson(command: GlobalStats_setTotalEnergyConsumption, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("totalEnergyConsumption", command.getTotalEnergyConsumption());
    }
}
GlobalStats_setTotalEnergyConsumptionDeSer["__class"] = "dtps.commands.GlobalStats_setTotalEnergyConsumptionDeSer";




import { GlobalStats_setTotalEnergyConsumption } from 'dtps/commands/GlobalStats_setTotalEnergyConsumption';

