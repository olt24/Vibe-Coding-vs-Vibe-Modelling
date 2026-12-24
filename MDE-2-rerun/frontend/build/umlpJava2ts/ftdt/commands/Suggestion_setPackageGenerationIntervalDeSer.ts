/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class Suggestion_setPackageGenerationIntervalDeSer extends CommandDeSer<Suggestion_setPackageGenerationInterval> {
    async fromJsonObject(jsonObject: any): Promise<(Suggestion_setPackageGenerationInterval | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new Suggestion_setPackageGenerationInterval(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["packageGenerationInterval"]));
    }

    public buildJson(command: Suggestion_setPackageGenerationInterval, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("packageGenerationInterval", command.getPackageGenerationInterval());
    }
}
Suggestion_setPackageGenerationIntervalDeSer["__class"] = "ftdt.commands.Suggestion_setPackageGenerationIntervalDeSer";




import { Suggestion_setPackageGenerationInterval } from 'ftdt/commands/Suggestion_setPackageGenerationInterval';

