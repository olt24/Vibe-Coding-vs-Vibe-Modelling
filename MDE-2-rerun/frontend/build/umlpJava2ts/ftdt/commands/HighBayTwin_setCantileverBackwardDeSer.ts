/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class HighBayTwin_setCantileverBackwardDeSer extends CommandDeSer<HighBayTwin_setCantileverBackward> {
    async fromJsonObject(jsonObject: any): Promise<(HighBayTwin_setCantileverBackward | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new HighBayTwin_setCantileverBackward(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["cantileverBackward"]));
    }

    public buildJson(command: HighBayTwin_setCantileverBackward, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("cantileverBackward", command.isCantileverBackward());
    }
}
HighBayTwin_setCantileverBackwardDeSer["__class"] = "ftdt.commands.HighBayTwin_setCantileverBackwardDeSer";




import { HighBayTwin_setCantileverBackward } from 'ftdt/commands/HighBayTwin_setCantileverBackward';

