/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringSortingLine_setDisplayNameDeSer extends CommandDeSer<MonitoringSortingLine_setDisplayName> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringSortingLine_setDisplayName | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringSortingLine_setDisplayName(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["displayName"]));
    }

    public buildJson(command: MonitoringSortingLine_setDisplayName, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("displayName", command.getDisplayName());
    }
}
MonitoringSortingLine_setDisplayNameDeSer["__class"] = "dtps.commands.MonitoringSortingLine_setDisplayNameDeSer";




import { MonitoringSortingLine_setDisplayName } from 'dtps/commands/MonitoringSortingLine_setDisplayName';

