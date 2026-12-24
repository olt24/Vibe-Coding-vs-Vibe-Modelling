/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringVacuumGripper_setRotationDeSer extends CommandDeSer<MonitoringVacuumGripper_setRotation> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringVacuumGripper_setRotation | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringVacuumGripper_setRotation(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["rotation"]));
    }

    public buildJson(command: MonitoringVacuumGripper_setRotation, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("rotation", command.getRotation());
    }
}
MonitoringVacuumGripper_setRotationDeSer["__class"] = "dtps.commands.MonitoringVacuumGripper_setRotationDeSer";




import { MonitoringVacuumGripper_setRotation } from 'dtps/commands/MonitoringVacuumGripper_setRotation';

