/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class HighBaySnapshot_setHorizontalDeSer extends CommandDeSer<HighBaySnapshot_setHorizontal> {
    async fromJsonObject(jsonObject: any): Promise<(HighBaySnapshot_setHorizontal | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new HighBaySnapshot_setHorizontal(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["horizontal"]));
    }

    public buildJson(command: HighBaySnapshot_setHorizontal, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("horizontal", command.getHorizontal());
    }
}
HighBaySnapshot_setHorizontalDeSer["__class"] = "ftdt.commands.HighBaySnapshot_setHorizontalDeSer";




import { HighBaySnapshot_setHorizontal } from 'ftdt/commands/HighBaySnapshot_setHorizontal';

