/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimConfig_setNonRecoverableErrorChanceDeSer extends CommandDeSer<SimConfig_setNonRecoverableErrorChance> {
    async fromJsonObject(jsonObject: any): Promise<(SimConfig_setNonRecoverableErrorChance | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimConfig_setNonRecoverableErrorChance(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["nonRecoverableErrorChance"]));
    }

    public buildJson(command: SimConfig_setNonRecoverableErrorChance, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("nonRecoverableErrorChance", command.getNonRecoverableErrorChance());
    }
}
SimConfig_setNonRecoverableErrorChanceDeSer["__class"] = "dtps.commands.SimConfig_setNonRecoverableErrorChanceDeSer";




import { SimConfig_setNonRecoverableErrorChance } from 'dtps/commands/SimConfig_setNonRecoverableErrorChance';

