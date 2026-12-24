/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimHighBay_deleteDeSer extends CommandDeSer<SimHighBay_delete> {
    async fromJsonObject(jsonObject: any): Promise<(SimHighBay_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimHighBay_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: SimHighBay_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
SimHighBay_deleteDeSer["__class"] = "dtps.commands.SimHighBay_deleteDeSer";




import { SimHighBay_delete } from 'dtps/commands/SimHighBay_delete';


import { SimHighBayDeSer } from 'dtps/SimHighBayDeSer';


import { SimHighBay } from 'dtps/SimHighBay';

