/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimConfig_setProcessNameDeSer extends CommandDeSer<SimConfig_setProcessName> {
    async fromJsonObject(jsonObject: any): Promise<(SimConfig_setProcessName | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimConfig_setProcessName(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["processName"]));
    }

    public buildJson(command: SimConfig_setProcessName, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("processName", command.getProcessName());
    }
}
SimConfig_setProcessNameDeSer["__class"] = "dtps.commands.SimConfig_setProcessNameDeSer";




import { SimConfig_setProcessName } from 'dtps/commands/SimConfig_setProcessName';

