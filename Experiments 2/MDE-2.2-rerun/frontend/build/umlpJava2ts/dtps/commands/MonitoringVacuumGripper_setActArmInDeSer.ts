/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringVacuumGripper_setActArmInDeSer extends CommandDeSer<MonitoringVacuumGripper_setActArmIn> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringVacuumGripper_setActArmIn | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringVacuumGripper_setActArmIn(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["actArmIn"]));
    }

    public buildJson(command: MonitoringVacuumGripper_setActArmIn, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("actArmIn", command.isActArmIn());
    }
}
MonitoringVacuumGripper_setActArmInDeSer["__class"] = "dtps.commands.MonitoringVacuumGripper_setActArmInDeSer";




import { MonitoringVacuumGripper_setActArmIn } from 'dtps/commands/MonitoringVacuumGripper_setActArmIn';

