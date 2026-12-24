/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringVacuumGripper_setRegistrationIndexDeSer extends CommandDeSer<MonitoringVacuumGripper_setRegistrationIndex> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringVacuumGripper_setRegistrationIndex | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringVacuumGripper_setRegistrationIndex(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["registrationIndex"]));
    }

    public buildJson(command: MonitoringVacuumGripper_setRegistrationIndex, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("registrationIndex", command.getRegistrationIndex());
    }
}
MonitoringVacuumGripper_setRegistrationIndexDeSer["__class"] = "dtps.commands.MonitoringVacuumGripper_setRegistrationIndexDeSer";




import { MonitoringVacuumGripper_setRegistrationIndex } from 'dtps/commands/MonitoringVacuumGripper_setRegistrationIndex';

