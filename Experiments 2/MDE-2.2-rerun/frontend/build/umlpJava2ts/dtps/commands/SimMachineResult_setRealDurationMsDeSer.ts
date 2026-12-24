/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimMachineResult_setRealDurationMsDeSer extends CommandDeSer<SimMachineResult_setRealDurationMs> {
    async fromJsonObject(jsonObject: any): Promise<(SimMachineResult_setRealDurationMs | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimMachineResult_setRealDurationMs(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["realDurationMs"]));
    }

    public buildJson(command: SimMachineResult_setRealDurationMs, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("realDurationMs", command.getRealDurationMs());
    }
}
SimMachineResult_setRealDurationMsDeSer["__class"] = "dtps.commands.SimMachineResult_setRealDurationMsDeSer";




import { SimMachineResult_setRealDurationMs } from 'dtps/commands/SimMachineResult_setRealDurationMs';

