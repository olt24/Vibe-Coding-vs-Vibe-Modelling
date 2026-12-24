/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringHighBay_deleteDeSer extends CommandDeSer<MonitoringHighBay_delete> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringHighBay_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringHighBay_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: MonitoringHighBay_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
MonitoringHighBay_deleteDeSer["__class"] = "dtps.commands.MonitoringHighBay_deleteDeSer";




import { MonitoringHighBay_delete } from 'dtps/commands/MonitoringHighBay_delete';


import { MonitoringHighBayDeSer } from 'dtps/MonitoringHighBayDeSer';


import { MonitoringHighBay } from 'dtps/MonitoringHighBay';

