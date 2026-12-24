/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimSortingLine_setResultDeSer extends CommandDeSer<SimSortingLine_setResult> {
    async fromJsonObject(jsonObject: any): Promise<(SimSortingLine_setResult | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimSortingLine_setResult(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["resultGemId"]));
    }

    public buildJson(command: SimSortingLine_setResult, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("resultGemId", command.getResultGemId());
    }
}
SimSortingLine_setResultDeSer["__class"] = "dtps.commands.SimSortingLine_setResultDeSer";




import { SimSortingLine_setResult } from 'dtps/commands/SimSortingLine_setResult';

