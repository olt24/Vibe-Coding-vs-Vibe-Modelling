/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringMultiProcessing_setNameDeSer extends CommandDeSer<MonitoringMultiProcessing_setName> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringMultiProcessing_setName | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringMultiProcessing_setName(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["name"]));
    }

    public buildJson(command: MonitoringMultiProcessing_setName, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("name", command.getName());
    }
}
MonitoringMultiProcessing_setNameDeSer["__class"] = "dtps.commands.MonitoringMultiProcessing_setNameDeSer";




import { MonitoringMultiProcessing_setName } from 'dtps/commands/MonitoringMultiProcessing_setName';

