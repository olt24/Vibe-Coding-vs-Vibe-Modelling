/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringVacuumGripper_setMaintenanceDueDeSer extends CommandDeSer<MonitoringVacuumGripper_setMaintenanceDue> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringVacuumGripper_setMaintenanceDue | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringVacuumGripper_setMaintenanceDue(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["maintenanceDue"]));
    }

    public buildJson(command: MonitoringVacuumGripper_setMaintenanceDue, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("maintenanceDue", command.getMaintenanceDue());
    }
}
MonitoringVacuumGripper_setMaintenanceDueDeSer["__class"] = "dtps.commands.MonitoringVacuumGripper_setMaintenanceDueDeSer";




import { MonitoringVacuumGripper_setMaintenanceDue } from 'dtps/commands/MonitoringVacuumGripper_setMaintenanceDue';

