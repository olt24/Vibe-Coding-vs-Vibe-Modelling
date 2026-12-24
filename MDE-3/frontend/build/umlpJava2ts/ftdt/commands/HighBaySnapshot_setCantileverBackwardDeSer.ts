/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class HighBaySnapshot_setCantileverBackwardDeSer extends CommandDeSer<HighBaySnapshot_setCantileverBackward> {
    async fromJsonObject(jsonObject: any): Promise<(HighBaySnapshot_setCantileverBackward | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new HighBaySnapshot_setCantileverBackward(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["cantileverBackward"]));
    }

    public buildJson(command: HighBaySnapshot_setCantileverBackward, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("cantileverBackward", command.isCantileverBackward());
    }
}
HighBaySnapshot_setCantileverBackwardDeSer["__class"] = "ftdt.commands.HighBaySnapshot_setCantileverBackwardDeSer";




import { HighBaySnapshot_setCantileverBackward } from 'ftdt/commands/HighBaySnapshot_setCantileverBackward';

