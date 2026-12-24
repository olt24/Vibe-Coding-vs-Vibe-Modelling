/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringSortingLine_setMaintenanceDueDeSer extends CommandDeSer<MonitoringSortingLine_setMaintenanceDue> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringSortingLine_setMaintenanceDue | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringSortingLine_setMaintenanceDue(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["maintenanceDue"]));
    }

    public buildJson(command: MonitoringSortingLine_setMaintenanceDue, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("maintenanceDue", command.getMaintenanceDue());
    }
}
MonitoringSortingLine_setMaintenanceDueDeSer["__class"] = "dtps.commands.MonitoringSortingLine_setMaintenanceDueDeSer";




import { MonitoringSortingLine_setMaintenanceDue } from 'dtps/commands/MonitoringSortingLine_setMaintenanceDue';

