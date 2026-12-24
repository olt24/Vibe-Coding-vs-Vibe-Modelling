/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringVacuumGripper_setLineIndexDeSer extends CommandDeSer<MonitoringVacuumGripper_setLineIndex> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringVacuumGripper_setLineIndex | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringVacuumGripper_setLineIndex(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["lineIndex"]));
    }

    public buildJson(command: MonitoringVacuumGripper_setLineIndex, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("lineIndex", command.getLineIndex());
    }
}
MonitoringVacuumGripper_setLineIndexDeSer["__class"] = "dtps.commands.MonitoringVacuumGripper_setLineIndexDeSer";




import { MonitoringVacuumGripper_setLineIndex } from 'dtps/commands/MonitoringVacuumGripper_setLineIndex';

