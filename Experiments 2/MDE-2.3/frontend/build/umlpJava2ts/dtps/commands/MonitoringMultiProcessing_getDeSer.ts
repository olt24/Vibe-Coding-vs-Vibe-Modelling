/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringMultiProcessing_getDeSer extends CommandDeSer<MonitoringMultiProcessing_get> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringMultiProcessing_get | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringMultiProcessing_get(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: MonitoringMultiProcessing_get, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
MonitoringMultiProcessing_getDeSer["__class"] = "dtps.commands.MonitoringMultiProcessing_getDeSer";




import { MonitoringMultiProcessing_get } from 'dtps/commands/MonitoringMultiProcessing_get';

