/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringVacuumGripper_setCo2PerEventDeSer extends CommandDeSer<MonitoringVacuumGripper_setCo2PerEvent> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringVacuumGripper_setCo2PerEvent | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringVacuumGripper_setCo2PerEvent(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["co2PerEvent"]));
    }

    public buildJson(command: MonitoringVacuumGripper_setCo2PerEvent, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("co2PerEvent", command.getCo2PerEvent());
    }
}
MonitoringVacuumGripper_setCo2PerEventDeSer["__class"] = "dtps.commands.MonitoringVacuumGripper_setCo2PerEventDeSer";




import { MonitoringVacuumGripper_setCo2PerEvent } from 'dtps/commands/MonitoringVacuumGripper_setCo2PerEvent';

