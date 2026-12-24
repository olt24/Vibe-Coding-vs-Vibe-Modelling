/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringHighBay_setLineIndexDeSer extends CommandDeSer<MonitoringHighBay_setLineIndex> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringHighBay_setLineIndex | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringHighBay_setLineIndex(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["lineIndex"]));
    }

    public buildJson(command: MonitoringHighBay_setLineIndex, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("lineIndex", command.getLineIndex());
    }
}
MonitoringHighBay_setLineIndexDeSer["__class"] = "dtps.commands.MonitoringHighBay_setLineIndexDeSer";




import { MonitoringHighBay_setLineIndex } from 'dtps/commands/MonitoringHighBay_setLineIndex';

