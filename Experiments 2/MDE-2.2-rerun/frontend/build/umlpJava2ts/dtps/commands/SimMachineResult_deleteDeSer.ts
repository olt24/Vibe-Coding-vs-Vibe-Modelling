/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimMachineResult_deleteDeSer extends CommandDeSer<SimMachineResult_delete> {
    async fromJsonObject(jsonObject: any): Promise<(SimMachineResult_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimMachineResult_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: SimMachineResult_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
SimMachineResult_deleteDeSer["__class"] = "dtps.commands.SimMachineResult_deleteDeSer";




import { SimMachineResult_delete } from 'dtps/commands/SimMachineResult_delete';


import { SimMachineResultDeSer } from 'dtps/SimMachineResultDeSer';


import { SimMachineResult } from 'dtps/SimMachineResult';

