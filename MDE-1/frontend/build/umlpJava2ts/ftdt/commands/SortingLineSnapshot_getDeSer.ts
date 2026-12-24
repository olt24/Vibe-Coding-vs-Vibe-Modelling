/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SortingLineSnapshot_getDeSer extends CommandDeSer<SortingLineSnapshot_get> {
    async fromJsonObject(jsonObject: any): Promise<(SortingLineSnapshot_get | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SortingLineSnapshot_get(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: SortingLineSnapshot_get, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
SortingLineSnapshot_getDeSer["__class"] = "ftdt.commands.SortingLineSnapshot_getDeSer";




import { SortingLineSnapshot_get } from 'ftdt/commands/SortingLineSnapshot_get';

