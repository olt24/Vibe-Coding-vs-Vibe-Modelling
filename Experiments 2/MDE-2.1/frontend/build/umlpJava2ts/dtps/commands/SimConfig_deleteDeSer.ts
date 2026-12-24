/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimConfig_deleteDeSer extends CommandDeSer<SimConfig_delete> {
    async fromJsonObject(jsonObject: any): Promise<(SimConfig_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimConfig_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: SimConfig_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
SimConfig_deleteDeSer["__class"] = "dtps.commands.SimConfig_deleteDeSer";




import { SimConfig_delete } from 'dtps/commands/SimConfig_delete';


import { SimConfigDeSer } from 'dtps/SimConfigDeSer';


import { SimConfig } from 'dtps/SimConfig';

