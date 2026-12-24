/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MultiProcessingSnapshot_setCompressorOnDeSer extends CommandDeSer<MultiProcessingSnapshot_setCompressorOn> {
    async fromJsonObject(jsonObject: any): Promise<(MultiProcessingSnapshot_setCompressorOn | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MultiProcessingSnapshot_setCompressorOn(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["compressorOn"]));
    }

    public buildJson(command: MultiProcessingSnapshot_setCompressorOn, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("compressorOn", command.isCompressorOn());
    }
}
MultiProcessingSnapshot_setCompressorOnDeSer["__class"] = "ftdt.commands.MultiProcessingSnapshot_setCompressorOnDeSer";




import { MultiProcessingSnapshot_setCompressorOn } from 'ftdt/commands/MultiProcessingSnapshot_setCompressorOn';

