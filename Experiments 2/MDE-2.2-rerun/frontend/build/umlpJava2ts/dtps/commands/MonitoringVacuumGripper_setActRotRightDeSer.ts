/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringVacuumGripper_setActRotRightDeSer extends CommandDeSer<MonitoringVacuumGripper_setActRotRight> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringVacuumGripper_setActRotRight | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringVacuumGripper_setActRotRight(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["actRotRight"]));
    }

    public buildJson(command: MonitoringVacuumGripper_setActRotRight, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("actRotRight", command.isActRotRight());
    }
}
MonitoringVacuumGripper_setActRotRightDeSer["__class"] = "dtps.commands.MonitoringVacuumGripper_setActRotRightDeSer";




import { MonitoringVacuumGripper_setActRotRight } from 'dtps/commands/MonitoringVacuumGripper_setActRotRight';

