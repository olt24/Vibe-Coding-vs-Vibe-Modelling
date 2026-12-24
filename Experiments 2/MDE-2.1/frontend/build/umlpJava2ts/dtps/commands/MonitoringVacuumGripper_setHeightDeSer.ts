/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringVacuumGripper_setHeightDeSer extends CommandDeSer<MonitoringVacuumGripper_setHeight> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringVacuumGripper_setHeight | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringVacuumGripper_setHeight(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["height"]));
    }

    public buildJson(command: MonitoringVacuumGripper_setHeight, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("height", command.getHeight());
    }
}
MonitoringVacuumGripper_setHeightDeSer["__class"] = "dtps.commands.MonitoringVacuumGripper_setHeightDeSer";




import { MonitoringVacuumGripper_setHeight } from 'dtps/commands/MonitoringVacuumGripper_setHeight';

