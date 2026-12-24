/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class HighBaySnapshot_setCantileverUpDeSer extends CommandDeSer<HighBaySnapshot_setCantileverUp> {
    async fromJsonObject(jsonObject: any): Promise<(HighBaySnapshot_setCantileverUp | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new HighBaySnapshot_setCantileverUp(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["cantileverUp"]));
    }

    public buildJson(command: HighBaySnapshot_setCantileverUp, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("cantileverUp", command.isCantileverUp());
    }
}
HighBaySnapshot_setCantileverUpDeSer["__class"] = "ftdt.commands.HighBaySnapshot_setCantileverUpDeSer";




import { HighBaySnapshot_setCantileverUp } from 'ftdt/commands/HighBaySnapshot_setCantileverUp';

