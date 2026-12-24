/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimMachineResult_getDeSer extends CommandDeSer<SimMachineResult_get> {
    async fromJsonObject(jsonObject: any): Promise<(SimMachineResult_get | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimMachineResult_get(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: SimMachineResult_get, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
SimMachineResult_getDeSer["__class"] = "dtps.commands.SimMachineResult_getDeSer";




import { SimMachineResult_get } from 'dtps/commands/SimMachineResult_get';

