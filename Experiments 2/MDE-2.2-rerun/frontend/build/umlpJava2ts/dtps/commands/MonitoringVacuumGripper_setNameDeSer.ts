/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringVacuumGripper_setNameDeSer extends CommandDeSer<MonitoringVacuumGripper_setName> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringVacuumGripper_setName | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringVacuumGripper_setName(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["name"]));
    }

    public buildJson(command: MonitoringVacuumGripper_setName, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("name", command.getName());
    }
}
MonitoringVacuumGripper_setNameDeSer["__class"] = "dtps.commands.MonitoringVacuumGripper_setNameDeSer";




import { MonitoringVacuumGripper_setName } from 'dtps/commands/MonitoringVacuumGripper_setName';

