/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimPackage_setPackageIdDeSer extends CommandDeSer<SimPackage_setPackageId> {
    async fromJsonObject(jsonObject: any): Promise<(SimPackage_setPackageId | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimPackage_setPackageId(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["packageId"]));
    }

    public buildJson(command: SimPackage_setPackageId, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("packageId", command.getPackageId());
    }
}
SimPackage_setPackageIdDeSer["__class"] = "ftdt.commands.SimPackage_setPackageIdDeSer";




import { SimPackage_setPackageId } from 'ftdt/commands/SimPackage_setPackageId';

