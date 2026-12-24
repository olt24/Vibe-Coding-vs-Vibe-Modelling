/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MultiProcessingSnapshot_setOvenLightDeSer extends CommandDeSer<MultiProcessingSnapshot_setOvenLight> {
    async fromJsonObject(jsonObject: any): Promise<(MultiProcessingSnapshot_setOvenLight | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MultiProcessingSnapshot_setOvenLight(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["ovenLight"]));
    }

    public buildJson(command: MultiProcessingSnapshot_setOvenLight, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("ovenLight", command.isOvenLight());
    }
}
MultiProcessingSnapshot_setOvenLightDeSer["__class"] = "ftdt.commands.MultiProcessingSnapshot_setOvenLightDeSer";




import { MultiProcessingSnapshot_setOvenLight } from 'ftdt/commands/MultiProcessingSnapshot_setOvenLight';

