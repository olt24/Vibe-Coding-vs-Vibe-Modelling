/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringConveyorBelt_setLineIndexDeSer extends CommandDeSer<MonitoringConveyorBelt_setLineIndex> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringConveyorBelt_setLineIndex | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringConveyorBelt_setLineIndex(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["lineIndex"]));
    }

    public buildJson(command: MonitoringConveyorBelt_setLineIndex, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("lineIndex", command.getLineIndex());
    }
}
MonitoringConveyorBelt_setLineIndexDeSer["__class"] = "dtps.commands.MonitoringConveyorBelt_setLineIndexDeSer";




import { MonitoringConveyorBelt_setLineIndex } from 'dtps/commands/MonitoringConveyorBelt_setLineIndex';

