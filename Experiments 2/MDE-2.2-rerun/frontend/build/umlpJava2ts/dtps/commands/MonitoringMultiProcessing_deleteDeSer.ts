/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringMultiProcessing_deleteDeSer extends CommandDeSer<MonitoringMultiProcessing_delete> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringMultiProcessing_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringMultiProcessing_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: MonitoringMultiProcessing_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
MonitoringMultiProcessing_deleteDeSer["__class"] = "dtps.commands.MonitoringMultiProcessing_deleteDeSer";




import { MonitoringMultiProcessing_delete } from 'dtps/commands/MonitoringMultiProcessing_delete';


import { MonitoringMultiProcessingDeSer } from 'dtps/MonitoringMultiProcessingDeSer';


import { MonitoringMultiProcessing } from 'dtps/MonitoringMultiProcessing';

