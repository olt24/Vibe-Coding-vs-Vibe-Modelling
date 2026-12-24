/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class OptimizationRequest_removeSuggestionsDeSer extends CommandDeSer<OptimizationRequest_removeSuggestions> {
    async fromJsonObject(jsonObject: any): Promise<(OptimizationRequest_removeSuggestions | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new OptimizationRequest_removeSuggestions(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["suggestionsGemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["indexInList"]));
    }

    public buildJson(command: OptimizationRequest_removeSuggestions, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("suggestionsGemId", command.getSuggestionsGemId());
        jsonPrinter.member("indexInList", command.getIndexInList());
    }
}
OptimizationRequest_removeSuggestionsDeSer["__class"] = "ftdt.commands.OptimizationRequest_removeSuggestionsDeSer";




import { OptimizationRequest_removeSuggestions } from 'ftdt/commands/OptimizationRequest_removeSuggestions';

