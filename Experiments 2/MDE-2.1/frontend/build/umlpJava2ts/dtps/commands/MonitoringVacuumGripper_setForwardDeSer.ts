/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringVacuumGripper_setForwardDeSer extends CommandDeSer<MonitoringVacuumGripper_setForward> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringVacuumGripper_setForward | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringVacuumGripper_setForward(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["forward"]));
    }

    public buildJson(command: MonitoringVacuumGripper_setForward, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("forward", command.getForward());
    }
}
MonitoringVacuumGripper_setForwardDeSer["__class"] = "dtps.commands.MonitoringVacuumGripper_setForwardDeSer";




import { MonitoringVacuumGripper_setForward } from 'dtps/commands/MonitoringVacuumGripper_setForward';

