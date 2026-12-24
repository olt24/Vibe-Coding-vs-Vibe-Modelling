/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringVacuumGripper_setLastMaintenanceDeSer extends CommandDeSer<MonitoringVacuumGripper_setLastMaintenance> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringVacuumGripper_setLastMaintenance | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringVacuumGripper_setLastMaintenance(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["lastMaintenance"]));
    }

    public buildJson(command: MonitoringVacuumGripper_setLastMaintenance, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("lastMaintenance", command.getLastMaintenance());
    }
}
MonitoringVacuumGripper_setLastMaintenanceDeSer["__class"] = "dtps.commands.MonitoringVacuumGripper_setLastMaintenanceDeSer";




import { MonitoringVacuumGripper_setLastMaintenance } from 'dtps/commands/MonitoringVacuumGripper_setLastMaintenance';

