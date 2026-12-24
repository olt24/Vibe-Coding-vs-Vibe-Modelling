/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringMultiProcessing_setMaintenanceDueDeSer extends CommandDeSer<MonitoringMultiProcessing_setMaintenanceDue> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringMultiProcessing_setMaintenanceDue | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringMultiProcessing_setMaintenanceDue(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["maintenanceDue"]));
    }

    public buildJson(command: MonitoringMultiProcessing_setMaintenanceDue, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("maintenanceDue", command.getMaintenanceDue());
    }
}
MonitoringMultiProcessing_setMaintenanceDueDeSer["__class"] = "dtps.commands.MonitoringMultiProcessing_setMaintenanceDueDeSer";




import { MonitoringMultiProcessing_setMaintenanceDue } from 'dtps/commands/MonitoringMultiProcessing_setMaintenanceDue';

