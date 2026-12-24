/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class Suggestion_setRequestIdDeSer extends CommandDeSer<Suggestion_setRequestId> {
    async fromJsonObject(jsonObject: any): Promise<(Suggestion_setRequestId | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new Suggestion_setRequestId(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["requestId"]));
    }

    public buildJson(command: Suggestion_setRequestId, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("requestId", command.getRequestId());
    }
}
Suggestion_setRequestIdDeSer["__class"] = "ftdt.commands.Suggestion_setRequestIdDeSer";




import { Suggestion_setRequestId } from 'ftdt/commands/Suggestion_setRequestId';

