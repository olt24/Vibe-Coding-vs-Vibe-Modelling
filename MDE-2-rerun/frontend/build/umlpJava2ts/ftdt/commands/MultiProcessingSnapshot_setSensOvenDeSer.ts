/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MultiProcessingSnapshot_setSensOvenDeSer extends CommandDeSer<MultiProcessingSnapshot_setSensOven> {
    async fromJsonObject(jsonObject: any): Promise<(MultiProcessingSnapshot_setSensOven | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MultiProcessingSnapshot_setSensOven(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["sensOven"]));
    }

    public buildJson(command: MultiProcessingSnapshot_setSensOven, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("sensOven", command.isSensOven());
    }
}
MultiProcessingSnapshot_setSensOvenDeSer["__class"] = "ftdt.commands.MultiProcessingSnapshot_setSensOvenDeSer";




import { MultiProcessingSnapshot_setSensOven } from 'ftdt/commands/MultiProcessingSnapshot_setSensOven';

