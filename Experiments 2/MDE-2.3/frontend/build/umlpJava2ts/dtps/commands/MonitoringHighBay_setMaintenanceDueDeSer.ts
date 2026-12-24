/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringHighBay_setMaintenanceDueDeSer extends CommandDeSer<MonitoringHighBay_setMaintenanceDue> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringHighBay_setMaintenanceDue | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringHighBay_setMaintenanceDue(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["maintenanceDue"]));
    }

    public buildJson(command: MonitoringHighBay_setMaintenanceDue, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("maintenanceDue", command.getMaintenanceDue());
    }
}
MonitoringHighBay_setMaintenanceDueDeSer["__class"] = "dtps.commands.MonitoringHighBay_setMaintenanceDueDeSer";




import { MonitoringHighBay_setMaintenanceDue } from 'dtps/commands/MonitoringHighBay_setMaintenanceDue';

