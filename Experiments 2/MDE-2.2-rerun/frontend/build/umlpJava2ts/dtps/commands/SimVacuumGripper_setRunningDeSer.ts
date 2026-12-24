/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimVacuumGripper_setRunningDeSer extends CommandDeSer<SimVacuumGripper_setRunning> {
    async fromJsonObject(jsonObject: any): Promise<(SimVacuumGripper_setRunning | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimVacuumGripper_setRunning(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["running"]));
    }

    public buildJson(command: SimVacuumGripper_setRunning, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("running", command.isRunning());
    }
}
SimVacuumGripper_setRunningDeSer["__class"] = "dtps.commands.SimVacuumGripper_setRunningDeSer";




import { SimVacuumGripper_setRunning } from 'dtps/commands/SimVacuumGripper_setRunning';

