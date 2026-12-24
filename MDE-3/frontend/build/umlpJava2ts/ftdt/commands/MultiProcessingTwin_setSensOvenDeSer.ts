/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MultiProcessingTwin_setSensOvenDeSer extends CommandDeSer<MultiProcessingTwin_setSensOven> {
    async fromJsonObject(jsonObject: any): Promise<(MultiProcessingTwin_setSensOven | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MultiProcessingTwin_setSensOven(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["sensOven"]));
    }

    public buildJson(command: MultiProcessingTwin_setSensOven, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("sensOven", command.isSensOven());
    }
}
MultiProcessingTwin_setSensOvenDeSer["__class"] = "ftdt.commands.MultiProcessingTwin_setSensOvenDeSer";




import { MultiProcessingTwin_setSensOven } from 'ftdt/commands/MultiProcessingTwin_setSensOven';

