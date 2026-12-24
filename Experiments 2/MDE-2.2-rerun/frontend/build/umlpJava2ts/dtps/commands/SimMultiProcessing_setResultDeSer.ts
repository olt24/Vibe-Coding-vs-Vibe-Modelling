/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimMultiProcessing_setResultDeSer extends CommandDeSer<SimMultiProcessing_setResult> {
    async fromJsonObject(jsonObject: any): Promise<(SimMultiProcessing_setResult | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimMultiProcessing_setResult(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["resultGemId"]));
    }

    public buildJson(command: SimMultiProcessing_setResult, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("resultGemId", command.getResultGemId());
    }
}
SimMultiProcessing_setResultDeSer["__class"] = "dtps.commands.SimMultiProcessing_setResultDeSer";




import { SimMultiProcessing_setResult } from 'dtps/commands/SimMultiProcessing_setResult';

