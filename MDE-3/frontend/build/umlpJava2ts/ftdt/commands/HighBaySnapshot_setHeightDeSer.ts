/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class HighBaySnapshot_setHeightDeSer extends CommandDeSer<HighBaySnapshot_setHeight> {
    async fromJsonObject(jsonObject: any): Promise<(HighBaySnapshot_setHeight | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new HighBaySnapshot_setHeight(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["height"]));
    }

    public buildJson(command: HighBaySnapshot_setHeight, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("height", command.getHeight());
    }
}
HighBaySnapshot_setHeightDeSer["__class"] = "ftdt.commands.HighBaySnapshot_setHeightDeSer";




import { HighBaySnapshot_setHeight } from 'ftdt/commands/HighBaySnapshot_setHeight';

