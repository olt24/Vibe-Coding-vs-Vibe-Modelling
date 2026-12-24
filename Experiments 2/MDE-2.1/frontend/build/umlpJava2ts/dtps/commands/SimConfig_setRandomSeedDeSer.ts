/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimConfig_setRandomSeedDeSer extends CommandDeSer<SimConfig_setRandomSeed> {
    async fromJsonObject(jsonObject: any): Promise<(SimConfig_setRandomSeed | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimConfig_setRandomSeed(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["randomSeed"]));
    }

    public buildJson(command: SimConfig_setRandomSeed, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("randomSeed", command.getRandomSeed());
    }
}
SimConfig_setRandomSeedDeSer["__class"] = "dtps.commands.SimConfig_setRandomSeedDeSer";




import { SimConfig_setRandomSeed } from 'dtps/commands/SimConfig_setRandomSeed';

