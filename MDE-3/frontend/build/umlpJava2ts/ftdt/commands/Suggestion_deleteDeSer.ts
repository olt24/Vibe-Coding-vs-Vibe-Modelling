/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class Suggestion_deleteDeSer extends CommandDeSer<Suggestion_delete> {
    async fromJsonObject(jsonObject: any): Promise<(Suggestion_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new Suggestion_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: Suggestion_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
Suggestion_deleteDeSer["__class"] = "ftdt.commands.Suggestion_deleteDeSer";




import { Suggestion_delete } from 'ftdt/commands/Suggestion_delete';


import { SuggestionDeSer } from 'ftdt/SuggestionDeSer';


import { Suggestion } from 'ftdt/Suggestion';

