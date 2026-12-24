/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class HighBayTwin_setCantileverForwardDeSer extends CommandDeSer<HighBayTwin_setCantileverForward> {
    async fromJsonObject(jsonObject: any): Promise<(HighBayTwin_setCantileverForward | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new HighBayTwin_setCantileverForward(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["cantileverForward"]));
    }

    public buildJson(command: HighBayTwin_setCantileverForward, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("cantileverForward", command.isCantileverForward());
    }
}
HighBayTwin_setCantileverForwardDeSer["__class"] = "ftdt.commands.HighBayTwin_setCantileverForwardDeSer";




import { HighBayTwin_setCantileverForward } from 'ftdt/commands/HighBayTwin_setCantileverForward';

