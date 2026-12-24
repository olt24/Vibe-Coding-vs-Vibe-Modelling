/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimHighBay_setResultDeSer extends CommandDeSer<SimHighBay_setResult> {
    async fromJsonObject(jsonObject: any): Promise<(SimHighBay_setResult | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimHighBay_setResult(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["resultGemId"]));
    }

    public buildJson(command: SimHighBay_setResult, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("resultGemId", command.getResultGemId());
    }
}
SimHighBay_setResultDeSer["__class"] = "dtps.commands.SimHighBay_setResultDeSer";




import { SimHighBay_setResult } from 'dtps/commands/SimHighBay_setResult';

