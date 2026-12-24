/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MultiProcessingData_getDeSer extends CommandDeSer<MultiProcessingData_get> {
    async fromJsonObject(jsonObject: any): Promise<(MultiProcessingData_get | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MultiProcessingData_get(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: MultiProcessingData_get, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
MultiProcessingData_getDeSer["__class"] = "ftdt.commands.MultiProcessingData_getDeSer";




import { MultiProcessingData_get } from 'ftdt/commands/MultiProcessingData_get';

