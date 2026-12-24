/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringVacuumGripper_deleteDeSer extends CommandDeSer<MonitoringVacuumGripper_delete> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringVacuumGripper_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringVacuumGripper_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: MonitoringVacuumGripper_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
MonitoringVacuumGripper_deleteDeSer["__class"] = "dtps.commands.MonitoringVacuumGripper_deleteDeSer";




import { MonitoringVacuumGripper_delete } from 'dtps/commands/MonitoringVacuumGripper_delete';


import { MonitoringVacuumGripperDeSer } from 'dtps/MonitoringVacuumGripperDeSer';


import { MonitoringVacuumGripper } from 'dtps/MonitoringVacuumGripper';

