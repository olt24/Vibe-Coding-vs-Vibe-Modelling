/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MultiProcessingTwin_getDeSer extends CommandDeSer<MultiProcessingTwin_get> {
    async fromJsonObject(jsonObject: any): Promise<(MultiProcessingTwin_get | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MultiProcessingTwin_get(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: MultiProcessingTwin_get, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
MultiProcessingTwin_getDeSer["__class"] = "ftdt.commands.MultiProcessingTwin_getDeSer";




import { MultiProcessingTwin_get } from 'ftdt/commands/MultiProcessingTwin_get';

