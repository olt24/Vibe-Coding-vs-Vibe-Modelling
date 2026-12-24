/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimConfig_setBluePackagesCountDeSer extends CommandDeSer<SimConfig_setBluePackagesCount> {
    async fromJsonObject(jsonObject: any): Promise<(SimConfig_setBluePackagesCount | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimConfig_setBluePackagesCount(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["bluePackagesCount"]));
    }

    public buildJson(command: SimConfig_setBluePackagesCount, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("bluePackagesCount", command.getBluePackagesCount());
    }
}
SimConfig_setBluePackagesCountDeSer["__class"] = "dtps.commands.SimConfig_setBluePackagesCountDeSer";




import { SimConfig_setBluePackagesCount } from 'dtps/commands/SimConfig_setBluePackagesCount';

