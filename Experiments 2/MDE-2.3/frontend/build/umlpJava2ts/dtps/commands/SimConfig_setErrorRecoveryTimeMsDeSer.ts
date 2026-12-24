/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimConfig_setErrorRecoveryTimeMsDeSer extends CommandDeSer<SimConfig_setErrorRecoveryTimeMs> {
    async fromJsonObject(jsonObject: any): Promise<(SimConfig_setErrorRecoveryTimeMs | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimConfig_setErrorRecoveryTimeMs(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["errorRecoveryTimeMs"]));
    }

    public buildJson(command: SimConfig_setErrorRecoveryTimeMs, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("errorRecoveryTimeMs", command.getErrorRecoveryTimeMs());
    }
}
SimConfig_setErrorRecoveryTimeMsDeSer["__class"] = "dtps.commands.SimConfig_setErrorRecoveryTimeMsDeSer";




import { SimConfig_setErrorRecoveryTimeMs } from 'dtps/commands/SimConfig_setErrorRecoveryTimeMs';

