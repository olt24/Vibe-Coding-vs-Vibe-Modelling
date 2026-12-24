/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class HighBayTwin_setCantileverDownDeSer extends CommandDeSer<HighBayTwin_setCantileverDown> {
    async fromJsonObject(jsonObject: any): Promise<(HighBayTwin_setCantileverDown | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new HighBayTwin_setCantileverDown(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["cantileverDown"]));
    }

    public buildJson(command: HighBayTwin_setCantileverDown, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("cantileverDown", command.isCantileverDown());
    }
}
HighBayTwin_setCantileverDownDeSer["__class"] = "ftdt.commands.HighBayTwin_setCantileverDownDeSer";




import { HighBayTwin_setCantileverDown } from 'ftdt/commands/HighBayTwin_setCantileverDown';

