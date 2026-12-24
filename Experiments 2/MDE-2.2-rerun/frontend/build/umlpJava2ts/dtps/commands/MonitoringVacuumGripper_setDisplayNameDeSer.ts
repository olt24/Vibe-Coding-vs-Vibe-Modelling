/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringVacuumGripper_setDisplayNameDeSer extends CommandDeSer<MonitoringVacuumGripper_setDisplayName> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringVacuumGripper_setDisplayName | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringVacuumGripper_setDisplayName(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["displayName"]));
    }

    public buildJson(command: MonitoringVacuumGripper_setDisplayName, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("displayName", command.getDisplayName());
    }
}
MonitoringVacuumGripper_setDisplayNameDeSer["__class"] = "dtps.commands.MonitoringVacuumGripper_setDisplayNameDeSer";




import { MonitoringVacuumGripper_setDisplayName } from 'dtps/commands/MonitoringVacuumGripper_setDisplayName';

