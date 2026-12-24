/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimVacuumGripper_setResultDeSer extends CommandDeSer<SimVacuumGripper_setResult> {
    async fromJsonObject(jsonObject: any): Promise<(SimVacuumGripper_setResult | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimVacuumGripper_setResult(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["resultGemId"]));
    }

    public buildJson(command: SimVacuumGripper_setResult, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("resultGemId", command.getResultGemId());
    }
}
SimVacuumGripper_setResultDeSer["__class"] = "dtps.commands.SimVacuumGripper_setResultDeSer";




import { SimVacuumGripper_setResult } from 'dtps/commands/SimVacuumGripper_setResult';

