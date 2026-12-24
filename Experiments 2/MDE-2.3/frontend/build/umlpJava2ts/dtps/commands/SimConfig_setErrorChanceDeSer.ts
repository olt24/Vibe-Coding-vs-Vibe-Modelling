/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimConfig_setErrorChanceDeSer extends CommandDeSer<SimConfig_setErrorChance> {
    async fromJsonObject(jsonObject: any): Promise<(SimConfig_setErrorChance | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimConfig_setErrorChance(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["errorChance"]));
    }

    public buildJson(command: SimConfig_setErrorChance, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("errorChance", command.getErrorChance());
    }
}
SimConfig_setErrorChanceDeSer["__class"] = "dtps.commands.SimConfig_setErrorChanceDeSer";




import { SimConfig_setErrorChance } from 'dtps/commands/SimConfig_setErrorChance';

