/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class HighBaySnapshot_getDeSer extends CommandDeSer<HighBaySnapshot_get> {
    async fromJsonObject(jsonObject: any): Promise<(HighBaySnapshot_get | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new HighBaySnapshot_get(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: HighBaySnapshot_get, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
HighBaySnapshot_getDeSer["__class"] = "ftdt.commands.HighBaySnapshot_getDeSer";




import { HighBaySnapshot_get } from 'ftdt/commands/HighBaySnapshot_get';

