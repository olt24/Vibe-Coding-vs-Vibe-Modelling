/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimVacuumGripper_setConfigDeSer extends CommandDeSer<SimVacuumGripper_setConfig> {
    async fromJsonObject(jsonObject: any): Promise<(SimVacuumGripper_setConfig | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimVacuumGripper_setConfig(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["configGemId"]));
    }

    public buildJson(command: SimVacuumGripper_setConfig, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("configGemId", command.getConfigGemId());
    }
}
SimVacuumGripper_setConfigDeSer["__class"] = "dtps.commands.SimVacuumGripper_setConfigDeSer";




import { SimVacuumGripper_setConfig } from 'dtps/commands/SimVacuumGripper_setConfig';

