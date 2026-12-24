/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringVacuumGripper_getDeSer extends CommandDeSer<MonitoringVacuumGripper_get> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringVacuumGripper_get | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringVacuumGripper_get(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: MonitoringVacuumGripper_get, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
MonitoringVacuumGripper_getDeSer["__class"] = "dtps.commands.MonitoringVacuumGripper_getDeSer";




import { MonitoringVacuumGripper_get } from 'dtps/commands/MonitoringVacuumGripper_get';

