/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class Schedule_setApplyToMonitoringDeSer extends CommandDeSer<Schedule_setApplyToMonitoring> {
    async fromJsonObject(jsonObject: any): Promise<(Schedule_setApplyToMonitoring | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new Schedule_setApplyToMonitoring(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["applyToMonitoring"]));
    }

    public buildJson(command: Schedule_setApplyToMonitoring, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("applyToMonitoring", command.isApplyToMonitoring());
    }
}
Schedule_setApplyToMonitoringDeSer["__class"] = "dtps.commands.Schedule_setApplyToMonitoringDeSer";




import { Schedule_setApplyToMonitoring } from 'dtps/commands/Schedule_setApplyToMonitoring';

