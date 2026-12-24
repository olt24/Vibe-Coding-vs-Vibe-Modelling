/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringVacuumGripper_setActArmOutDeSer extends CommandDeSer<MonitoringVacuumGripper_setActArmOut> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringVacuumGripper_setActArmOut | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringVacuumGripper_setActArmOut(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["actArmOut"]));
    }

    public buildJson(command: MonitoringVacuumGripper_setActArmOut, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("actArmOut", command.isActArmOut());
    }
}
MonitoringVacuumGripper_setActArmOutDeSer["__class"] = "dtps.commands.MonitoringVacuumGripper_setActArmOutDeSer";




import { MonitoringVacuumGripper_setActArmOut } from 'dtps/commands/MonitoringVacuumGripper_setActArmOut';

