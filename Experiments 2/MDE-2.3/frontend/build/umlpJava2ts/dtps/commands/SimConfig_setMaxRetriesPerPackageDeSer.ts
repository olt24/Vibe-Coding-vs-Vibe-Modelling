/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimConfig_setMaxRetriesPerPackageDeSer extends CommandDeSer<SimConfig_setMaxRetriesPerPackage> {
    async fromJsonObject(jsonObject: any): Promise<(SimConfig_setMaxRetriesPerPackage | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimConfig_setMaxRetriesPerPackage(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["maxRetriesPerPackage"]));
    }

    public buildJson(command: SimConfig_setMaxRetriesPerPackage, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("maxRetriesPerPackage", command.getMaxRetriesPerPackage());
    }
}
SimConfig_setMaxRetriesPerPackageDeSer["__class"] = "dtps.commands.SimConfig_setMaxRetriesPerPackageDeSer";




import { SimConfig_setMaxRetriesPerPackage } from 'dtps/commands/SimConfig_setMaxRetriesPerPackage';

