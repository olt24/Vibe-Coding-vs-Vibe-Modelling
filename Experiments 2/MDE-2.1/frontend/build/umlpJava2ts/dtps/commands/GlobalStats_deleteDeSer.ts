/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class GlobalStats_deleteDeSer extends CommandDeSer<GlobalStats_delete> {
    async fromJsonObject(jsonObject: any): Promise<(GlobalStats_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new GlobalStats_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: GlobalStats_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
GlobalStats_deleteDeSer["__class"] = "dtps.commands.GlobalStats_deleteDeSer";




import { GlobalStats_delete } from 'dtps/commands/GlobalStats_delete';


import { GlobalStatsDeSer } from 'dtps/GlobalStatsDeSer';


import { GlobalStats } from 'dtps/GlobalStats';

