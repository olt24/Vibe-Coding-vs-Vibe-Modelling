/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimConveyorBelt_setResultDeSer extends CommandDeSer<SimConveyorBelt_setResult> {
    async fromJsonObject(jsonObject: any): Promise<(SimConveyorBelt_setResult | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimConveyorBelt_setResult(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["resultGemId"]));
    }

    public buildJson(command: SimConveyorBelt_setResult, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("resultGemId", command.getResultGemId());
    }
}
SimConveyorBelt_setResultDeSer["__class"] = "dtps.commands.SimConveyorBelt_setResultDeSer";




import { SimConveyorBelt_setResult } from 'dtps/commands/SimConveyorBelt_setResult';

