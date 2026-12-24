/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringConveyorBelt_setMaintenanceDueDeSer extends CommandDeSer<MonitoringConveyorBelt_setMaintenanceDue> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringConveyorBelt_setMaintenanceDue | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringConveyorBelt_setMaintenanceDue(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["maintenanceDue"]));
    }

    public buildJson(command: MonitoringConveyorBelt_setMaintenanceDue, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("maintenanceDue", command.getMaintenanceDue());
    }
}
MonitoringConveyorBelt_setMaintenanceDueDeSer["__class"] = "dtps.commands.MonitoringConveyorBelt_setMaintenanceDueDeSer";




import { MonitoringConveyorBelt_setMaintenanceDue } from 'dtps/commands/MonitoringConveyorBelt_setMaintenanceDue';

