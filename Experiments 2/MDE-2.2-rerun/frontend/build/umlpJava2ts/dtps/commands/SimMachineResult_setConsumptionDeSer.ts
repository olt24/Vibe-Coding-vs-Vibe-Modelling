/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimMachineResult_setConsumptionDeSer extends CommandDeSer<SimMachineResult_setConsumption> {
    async fromJsonObject(jsonObject: any): Promise<(SimMachineResult_setConsumption | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimMachineResult_setConsumption(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["consumption"]));
    }

    public buildJson(command: SimMachineResult_setConsumption, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("consumption", command.getConsumption());
    }
}
SimMachineResult_setConsumptionDeSer["__class"] = "dtps.commands.SimMachineResult_setConsumptionDeSer";




import { SimMachineResult_setConsumption } from 'dtps/commands/SimMachineResult_setConsumption';

