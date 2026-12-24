/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class DiscardRequestDeSer extends CommandDeSer<DiscardRequest> {
    async fromJsonObject(jsonObject: any): Promise<(DiscardRequest | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new DiscardRequest(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["requestId"]));
    }

    public buildJson(command: DiscardRequest, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("requestId", command.getRequestId());
    }
}
DiscardRequestDeSer["__class"] = "ftdt.commands.DiscardRequestDeSer";




import { DiscardRequest } from 'ftdt/commands/DiscardRequest';

