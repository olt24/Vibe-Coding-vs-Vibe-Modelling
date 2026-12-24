/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringMultiProcessing_setLineIndexDeSer extends CommandDeSer<MonitoringMultiProcessing_setLineIndex> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringMultiProcessing_setLineIndex | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringMultiProcessing_setLineIndex(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["lineIndex"]));
    }

    public buildJson(command: MonitoringMultiProcessing_setLineIndex, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("lineIndex", command.getLineIndex());
    }
}
MonitoringMultiProcessing_setLineIndexDeSer["__class"] = "dtps.commands.MonitoringMultiProcessing_setLineIndexDeSer";




import { MonitoringMultiProcessing_setLineIndex } from 'dtps/commands/MonitoringMultiProcessing_setLineIndex';

