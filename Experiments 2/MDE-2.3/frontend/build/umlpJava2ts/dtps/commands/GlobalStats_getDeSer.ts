/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class GlobalStats_getDeSer extends CommandDeSer<GlobalStats_get> {
    async fromJsonObject(jsonObject: any): Promise<(GlobalStats_get | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new GlobalStats_get(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: GlobalStats_get, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
GlobalStats_getDeSer["__class"] = "dtps.commands.GlobalStats_getDeSer";




import { GlobalStats_get } from 'dtps/commands/GlobalStats_get';

