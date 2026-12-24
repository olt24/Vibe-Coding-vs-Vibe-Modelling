/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimConfig_setRedPackagesCountDeSer extends CommandDeSer<SimConfig_setRedPackagesCount> {
    async fromJsonObject(jsonObject: any): Promise<(SimConfig_setRedPackagesCount | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimConfig_setRedPackagesCount(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["redPackagesCount"]));
    }

    public buildJson(command: SimConfig_setRedPackagesCount, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("redPackagesCount", command.getRedPackagesCount());
    }
}
SimConfig_setRedPackagesCountDeSer["__class"] = "dtps.commands.SimConfig_setRedPackagesCountDeSer";




import { SimConfig_setRedPackagesCount } from 'dtps/commands/SimConfig_setRedPackagesCount';

