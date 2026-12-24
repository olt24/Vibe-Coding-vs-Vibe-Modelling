/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringConveyorBelt_deleteDeSer extends CommandDeSer<MonitoringConveyorBelt_delete> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringConveyorBelt_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringConveyorBelt_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: MonitoringConveyorBelt_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
MonitoringConveyorBelt_deleteDeSer["__class"] = "dtps.commands.MonitoringConveyorBelt_deleteDeSer";




import { MonitoringConveyorBelt_delete } from 'dtps/commands/MonitoringConveyorBelt_delete';


import { MonitoringConveyorBeltDeSer } from 'dtps/MonitoringConveyorBeltDeSer';


import { MonitoringConveyorBelt } from 'dtps/MonitoringConveyorBelt';

