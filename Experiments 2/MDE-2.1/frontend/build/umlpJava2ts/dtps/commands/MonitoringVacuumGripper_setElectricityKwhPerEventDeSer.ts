/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringVacuumGripper_setElectricityKwhPerEventDeSer extends CommandDeSer<MonitoringVacuumGripper_setElectricityKwhPerEvent> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringVacuumGripper_setElectricityKwhPerEvent | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringVacuumGripper_setElectricityKwhPerEvent(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["electricityKwhPerEvent"]));
    }

    public buildJson(command: MonitoringVacuumGripper_setElectricityKwhPerEvent, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("electricityKwhPerEvent", command.getElectricityKwhPerEvent());
    }
}
MonitoringVacuumGripper_setElectricityKwhPerEventDeSer["__class"] = "dtps.commands.MonitoringVacuumGripper_setElectricityKwhPerEventDeSer";




import { MonitoringVacuumGripper_setElectricityKwhPerEvent } from 'dtps/commands/MonitoringVacuumGripper_setElectricityKwhPerEvent';

