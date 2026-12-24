/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringHighBay_setLastMaintenanceDeSer extends CommandDeSer<MonitoringHighBay_setLastMaintenance> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringHighBay_setLastMaintenance | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringHighBay_setLastMaintenance(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["lastMaintenance"]));
    }

    public buildJson(command: MonitoringHighBay_setLastMaintenance, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("lastMaintenance", command.getLastMaintenance());
    }
}
MonitoringHighBay_setLastMaintenanceDeSer["__class"] = "dtps.commands.MonitoringHighBay_setLastMaintenanceDeSer";




import { MonitoringHighBay_setLastMaintenance } from 'dtps/commands/MonitoringHighBay_setLastMaintenance';

