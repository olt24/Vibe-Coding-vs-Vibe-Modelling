/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimPackage_deleteDeSer extends CommandDeSer<SimPackage_delete> {
    async fromJsonObject(jsonObject: any): Promise<(SimPackage_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimPackage_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: SimPackage_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
SimPackage_deleteDeSer["__class"] = "ftdt.commands.SimPackage_deleteDeSer";




import { SimPackage_delete } from 'ftdt/commands/SimPackage_delete';


import { SimPackageDeSer } from 'ftdt/SimPackageDeSer';


import { SimPackage } from 'ftdt/SimPackage';

