/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimConfig_setSpeedModifierDeSer extends CommandDeSer<SimConfig_setSpeedModifier> {
    async fromJsonObject(jsonObject: any): Promise<(SimConfig_setSpeedModifier | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimConfig_setSpeedModifier(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["speedModifier"]));
    }

    public buildJson(command: SimConfig_setSpeedModifier, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("speedModifier", command.getSpeedModifier());
    }
}
SimConfig_setSpeedModifierDeSer["__class"] = "dtps.commands.SimConfig_setSpeedModifierDeSer";




import { SimConfig_setSpeedModifier } from 'dtps/commands/SimConfig_setSpeedModifier';

