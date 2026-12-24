/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MultiProcessingTwin_setTurntablePosBeltDeSer extends CommandDeSer<MultiProcessingTwin_setTurntablePosBelt> {
    async fromJsonObject(jsonObject: any): Promise<(MultiProcessingTwin_setTurntablePosBelt | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MultiProcessingTwin_setTurntablePosBelt(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["turntablePosBelt"]));
    }

    public buildJson(command: MultiProcessingTwin_setTurntablePosBelt, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("turntablePosBelt", command.isTurntablePosBelt());
    }
}
MultiProcessingTwin_setTurntablePosBeltDeSer["__class"] = "ftdt.commands.MultiProcessingTwin_setTurntablePosBeltDeSer";




import { MultiProcessingTwin_setTurntablePosBelt } from 'ftdt/commands/MultiProcessingTwin_setTurntablePosBelt';

