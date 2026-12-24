/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class HighBaySnapshot_setCantileverDownDeSer extends CommandDeSer<HighBaySnapshot_setCantileverDown> {
    async fromJsonObject(jsonObject: any): Promise<(HighBaySnapshot_setCantileverDown | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new HighBaySnapshot_setCantileverDown(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["cantileverDown"]));
    }

    public buildJson(command: HighBaySnapshot_setCantileverDown, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("cantileverDown", command.isCantileverDown());
    }
}
HighBaySnapshot_setCantileverDownDeSer["__class"] = "ftdt.commands.HighBaySnapshot_setCantileverDownDeSer";




import { HighBaySnapshot_setCantileverDown } from 'ftdt/commands/HighBaySnapshot_setCantileverDown';

