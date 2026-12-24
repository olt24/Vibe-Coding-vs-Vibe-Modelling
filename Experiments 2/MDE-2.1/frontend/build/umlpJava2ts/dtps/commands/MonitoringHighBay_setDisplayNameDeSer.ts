/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringHighBay_setDisplayNameDeSer extends CommandDeSer<MonitoringHighBay_setDisplayName> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringHighBay_setDisplayName | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringHighBay_setDisplayName(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["displayName"]));
    }

    public buildJson(command: MonitoringHighBay_setDisplayName, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("displayName", command.getDisplayName());
    }
}
MonitoringHighBay_setDisplayNameDeSer["__class"] = "dtps.commands.MonitoringHighBay_setDisplayNameDeSer";




import { MonitoringHighBay_setDisplayName } from 'dtps/commands/MonitoringHighBay_setDisplayName';

