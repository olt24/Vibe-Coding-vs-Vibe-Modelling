/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringConveyorBelt_setLastMaintenanceDeSer extends CommandDeSer<MonitoringConveyorBelt_setLastMaintenance> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringConveyorBelt_setLastMaintenance | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringConveyorBelt_setLastMaintenance(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["lastMaintenance"]));
    }

    public buildJson(command: MonitoringConveyorBelt_setLastMaintenance, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("lastMaintenance", command.getLastMaintenance());
    }
}
MonitoringConveyorBelt_setLastMaintenanceDeSer["__class"] = "dtps.commands.MonitoringConveyorBelt_setLastMaintenanceDeSer";




import { MonitoringConveyorBelt_setLastMaintenance } from 'dtps/commands/MonitoringConveyorBelt_setLastMaintenance';

