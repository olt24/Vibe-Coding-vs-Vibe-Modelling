/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MultiProcessingTwin_setOvenLightDeSer extends CommandDeSer<MultiProcessingTwin_setOvenLight> {
    async fromJsonObject(jsonObject: any): Promise<(MultiProcessingTwin_setOvenLight | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MultiProcessingTwin_setOvenLight(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["ovenLight"]));
    }

    public buildJson(command: MultiProcessingTwin_setOvenLight, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("ovenLight", command.isOvenLight());
    }
}
MultiProcessingTwin_setOvenLightDeSer["__class"] = "ftdt.commands.MultiProcessingTwin_setOvenLightDeSer";




import { MultiProcessingTwin_setOvenLight } from 'ftdt/commands/MultiProcessingTwin_setOvenLight';

