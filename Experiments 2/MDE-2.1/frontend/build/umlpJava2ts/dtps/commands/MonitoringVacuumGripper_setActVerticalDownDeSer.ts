/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringVacuumGripper_setActVerticalDownDeSer extends CommandDeSer<MonitoringVacuumGripper_setActVerticalDown> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringVacuumGripper_setActVerticalDown | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringVacuumGripper_setActVerticalDown(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["actVerticalDown"]));
    }

    public buildJson(command: MonitoringVacuumGripper_setActVerticalDown, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("actVerticalDown", command.isActVerticalDown());
    }
}
MonitoringVacuumGripper_setActVerticalDownDeSer["__class"] = "dtps.commands.MonitoringVacuumGripper_setActVerticalDownDeSer";




import { MonitoringVacuumGripper_setActVerticalDown } from 'dtps/commands/MonitoringVacuumGripper_setActVerticalDown';

