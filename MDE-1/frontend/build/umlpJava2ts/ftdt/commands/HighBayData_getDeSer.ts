/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class HighBayData_getDeSer extends CommandDeSer<HighBayData_get> {
    async fromJsonObject(jsonObject: any): Promise<(HighBayData_get | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new HighBayData_get(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: HighBayData_get, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
HighBayData_getDeSer["__class"] = "ftdt.commands.HighBayData_getDeSer";




import { HighBayData_get } from 'ftdt/commands/HighBayData_get';

