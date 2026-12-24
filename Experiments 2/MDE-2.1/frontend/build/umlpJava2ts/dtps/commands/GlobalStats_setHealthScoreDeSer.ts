/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class GlobalStats_setHealthScoreDeSer extends CommandDeSer<GlobalStats_setHealthScore> {
    async fromJsonObject(jsonObject: any): Promise<(GlobalStats_setHealthScore | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new GlobalStats_setHealthScore(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["healthScore"]));
    }

    public buildJson(command: GlobalStats_setHealthScore, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("healthScore", command.getHealthScore());
    }
}
GlobalStats_setHealthScoreDeSer["__class"] = "dtps.commands.GlobalStats_setHealthScoreDeSer";




import { GlobalStats_setHealthScore } from 'dtps/commands/GlobalStats_setHealthScore';

