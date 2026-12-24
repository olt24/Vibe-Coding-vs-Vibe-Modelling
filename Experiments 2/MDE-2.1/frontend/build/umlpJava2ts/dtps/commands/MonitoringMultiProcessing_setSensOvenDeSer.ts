/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringMultiProcessing_setSensOvenDeSer extends CommandDeSer<MonitoringMultiProcessing_setSensOven> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringMultiProcessing_setSensOven | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringMultiProcessing_setSensOven(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["sensOven"]));
    }

    public buildJson(command: MonitoringMultiProcessing_setSensOven, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("sensOven", command.isSensOven());
    }
}
MonitoringMultiProcessing_setSensOvenDeSer["__class"] = "dtps.commands.MonitoringMultiProcessing_setSensOvenDeSer";




import { MonitoringMultiProcessing_setSensOven } from 'dtps/commands/MonitoringMultiProcessing_setSensOven';

