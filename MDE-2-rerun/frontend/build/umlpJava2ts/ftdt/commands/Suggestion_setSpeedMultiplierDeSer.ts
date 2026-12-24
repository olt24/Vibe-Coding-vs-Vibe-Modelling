/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class Suggestion_setSpeedMultiplierDeSer extends CommandDeSer<Suggestion_setSpeedMultiplier> {
    async fromJsonObject(jsonObject: any): Promise<(Suggestion_setSpeedMultiplier | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new Suggestion_setSpeedMultiplier(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["speedMultiplier"]));
    }

    public buildJson(command: Suggestion_setSpeedMultiplier, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("speedMultiplier", command.getSpeedMultiplier());
    }
}
Suggestion_setSpeedMultiplierDeSer["__class"] = "ftdt.commands.Suggestion_setSpeedMultiplierDeSer";




import { Suggestion_setSpeedMultiplier } from 'ftdt/commands/Suggestion_setSpeedMultiplier';

