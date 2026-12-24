/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MultiProcessingTwin_setTurntablePosSawDeSer extends CommandDeSer<MultiProcessingTwin_setTurntablePosSaw> {
    async fromJsonObject(jsonObject: any): Promise<(MultiProcessingTwin_setTurntablePosSaw | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MultiProcessingTwin_setTurntablePosSaw(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["turntablePosSaw"]));
    }

    public buildJson(command: MultiProcessingTwin_setTurntablePosSaw, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("turntablePosSaw", command.isTurntablePosSaw());
    }
}
MultiProcessingTwin_setTurntablePosSawDeSer["__class"] = "ftdt.commands.MultiProcessingTwin_setTurntablePosSawDeSer";




import { MultiProcessingTwin_setTurntablePosSaw } from 'ftdt/commands/MultiProcessingTwin_setTurntablePosSaw';

