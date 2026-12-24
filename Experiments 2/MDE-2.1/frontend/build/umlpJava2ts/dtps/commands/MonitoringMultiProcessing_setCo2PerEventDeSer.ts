/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringMultiProcessing_setCo2PerEventDeSer extends CommandDeSer<MonitoringMultiProcessing_setCo2PerEvent> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringMultiProcessing_setCo2PerEvent | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringMultiProcessing_setCo2PerEvent(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["co2PerEvent"]));
    }

    public buildJson(command: MonitoringMultiProcessing_setCo2PerEvent, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("co2PerEvent", command.getCo2PerEvent());
    }
}
MonitoringMultiProcessing_setCo2PerEventDeSer["__class"] = "dtps.commands.MonitoringMultiProcessing_setCo2PerEventDeSer";




import { MonitoringMultiProcessing_setCo2PerEvent } from 'dtps/commands/MonitoringMultiProcessing_setCo2PerEvent';

