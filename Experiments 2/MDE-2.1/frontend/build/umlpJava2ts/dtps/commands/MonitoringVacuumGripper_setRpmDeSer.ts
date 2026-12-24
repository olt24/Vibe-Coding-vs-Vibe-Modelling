/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringVacuumGripper_setRpmDeSer extends CommandDeSer<MonitoringVacuumGripper_setRpm> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringVacuumGripper_setRpm | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringVacuumGripper_setRpm(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["rpm"]));
    }

    public buildJson(command: MonitoringVacuumGripper_setRpm, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("rpm", command.getRpm());
    }
}
MonitoringVacuumGripper_setRpmDeSer["__class"] = "dtps.commands.MonitoringVacuumGripper_setRpmDeSer";




import { MonitoringVacuumGripper_setRpm } from 'dtps/commands/MonitoringVacuumGripper_setRpm';

