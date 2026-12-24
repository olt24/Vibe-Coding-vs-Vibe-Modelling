/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MultiProcessingSnapshot_getDeSer extends CommandDeSer<MultiProcessingSnapshot_get> {
    async fromJsonObject(jsonObject: any): Promise<(MultiProcessingSnapshot_get | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MultiProcessingSnapshot_get(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: MultiProcessingSnapshot_get, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
MultiProcessingSnapshot_getDeSer["__class"] = "ftdt.commands.MultiProcessingSnapshot_getDeSer";




import { MultiProcessingSnapshot_get } from 'ftdt/commands/MultiProcessingSnapshot_get';

