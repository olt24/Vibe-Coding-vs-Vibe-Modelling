/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringVacuumGripper_setActVerticalUpDeSer extends CommandDeSer<MonitoringVacuumGripper_setActVerticalUp> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringVacuumGripper_setActVerticalUp | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringVacuumGripper_setActVerticalUp(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["actVerticalUp"]));
    }

    public buildJson(command: MonitoringVacuumGripper_setActVerticalUp, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("actVerticalUp", command.isActVerticalUp());
    }
}
MonitoringVacuumGripper_setActVerticalUpDeSer["__class"] = "dtps.commands.MonitoringVacuumGripper_setActVerticalUpDeSer";




import { MonitoringVacuumGripper_setActVerticalUp } from 'dtps/commands/MonitoringVacuumGripper_setActVerticalUp';

