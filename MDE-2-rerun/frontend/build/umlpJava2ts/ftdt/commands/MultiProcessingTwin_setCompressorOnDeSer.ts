/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MultiProcessingTwin_setCompressorOnDeSer extends CommandDeSer<MultiProcessingTwin_setCompressorOn> {
    async fromJsonObject(jsonObject: any): Promise<(MultiProcessingTwin_setCompressorOn | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MultiProcessingTwin_setCompressorOn(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["compressorOn"]));
    }

    public buildJson(command: MultiProcessingTwin_setCompressorOn, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("compressorOn", command.isCompressorOn());
    }
}
MultiProcessingTwin_setCompressorOnDeSer["__class"] = "ftdt.commands.MultiProcessingTwin_setCompressorOnDeSer";




import { MultiProcessingTwin_setCompressorOn } from 'ftdt/commands/MultiProcessingTwin_setCompressorOn';

