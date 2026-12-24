/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringVacuumGripper_setValveDeSer extends CommandDeSer<MonitoringVacuumGripper_setValve> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringVacuumGripper_setValve | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringVacuumGripper_setValve(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["valve"]));
    }

    public buildJson(command: MonitoringVacuumGripper_setValve, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("valve", command.isValve());
    }
}
MonitoringVacuumGripper_setValveDeSer["__class"] = "dtps.commands.MonitoringVacuumGripper_setValveDeSer";




import { MonitoringVacuumGripper_setValve } from 'dtps/commands/MonitoringVacuumGripper_setValve';

