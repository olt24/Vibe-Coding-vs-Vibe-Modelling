/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MultiProcessingSnapshot_setTurntablePosSawDeSer extends CommandDeSer<MultiProcessingSnapshot_setTurntablePosSaw> {
    async fromJsonObject(jsonObject: any): Promise<(MultiProcessingSnapshot_setTurntablePosSaw | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MultiProcessingSnapshot_setTurntablePosSaw(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["turntablePosSaw"]));
    }

    public buildJson(command: MultiProcessingSnapshot_setTurntablePosSaw, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("turntablePosSaw", command.isTurntablePosSaw());
    }
}
MultiProcessingSnapshot_setTurntablePosSawDeSer["__class"] = "ftdt.commands.MultiProcessingSnapshot_setTurntablePosSawDeSer";




import { MultiProcessingSnapshot_setTurntablePosSaw } from 'ftdt/commands/MultiProcessingSnapshot_setTurntablePosSaw';

