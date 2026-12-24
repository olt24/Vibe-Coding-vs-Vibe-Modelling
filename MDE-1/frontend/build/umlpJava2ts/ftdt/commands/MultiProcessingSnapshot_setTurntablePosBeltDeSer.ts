/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MultiProcessingSnapshot_setTurntablePosBeltDeSer extends CommandDeSer<MultiProcessingSnapshot_setTurntablePosBelt> {
    async fromJsonObject(jsonObject: any): Promise<(MultiProcessingSnapshot_setTurntablePosBelt | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MultiProcessingSnapshot_setTurntablePosBelt(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["turntablePosBelt"]));
    }

    public buildJson(command: MultiProcessingSnapshot_setTurntablePosBelt, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("turntablePosBelt", command.isTurntablePosBelt());
    }
}
MultiProcessingSnapshot_setTurntablePosBeltDeSer["__class"] = "ftdt.commands.MultiProcessingSnapshot_setTurntablePosBeltDeSer";




import { MultiProcessingSnapshot_setTurntablePosBelt } from 'ftdt/commands/MultiProcessingSnapshot_setTurntablePosBelt';

