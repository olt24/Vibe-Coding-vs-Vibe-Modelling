/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimVacuumGripper_setActionLogDeSer extends CommandDeSer<SimVacuumGripper_setActionLog> {
    async fromJsonObject(jsonObject: any): Promise<(SimVacuumGripper_setActionLog | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimVacuumGripper_setActionLog(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["actionLog"]));
    }

    public buildJson(command: SimVacuumGripper_setActionLog, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("actionLog", command.getActionLog());
    }
}
SimVacuumGripper_setActionLogDeSer["__class"] = "dtps.commands.SimVacuumGripper_setActionLogDeSer";




import { SimVacuumGripper_setActionLog } from 'dtps/commands/SimVacuumGripper_setActionLog';

