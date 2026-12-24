/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringVacuumGripper_setActRotLeftDeSer extends CommandDeSer<MonitoringVacuumGripper_setActRotLeft> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringVacuumGripper_setActRotLeft | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringVacuumGripper_setActRotLeft(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["actRotLeft"]));
    }

    public buildJson(command: MonitoringVacuumGripper_setActRotLeft, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("actRotLeft", command.isActRotLeft());
    }
}
MonitoringVacuumGripper_setActRotLeftDeSer["__class"] = "dtps.commands.MonitoringVacuumGripper_setActRotLeftDeSer";




import { MonitoringVacuumGripper_setActRotLeft } from 'dtps/commands/MonitoringVacuumGripper_setActRotLeft';

