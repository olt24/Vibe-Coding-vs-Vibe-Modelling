/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimMachineResult_setSimulatedDurationMsDeSer extends CommandDeSer<SimMachineResult_setSimulatedDurationMs> {
    async fromJsonObject(jsonObject: any): Promise<(SimMachineResult_setSimulatedDurationMs | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimMachineResult_setSimulatedDurationMs(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["simulatedDurationMs"]));
    }

    public buildJson(command: SimMachineResult_setSimulatedDurationMs, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("simulatedDurationMs", command.getSimulatedDurationMs());
    }
}
SimMachineResult_setSimulatedDurationMsDeSer["__class"] = "dtps.commands.SimMachineResult_setSimulatedDurationMsDeSer";




import { SimMachineResult_setSimulatedDurationMs } from 'dtps/commands/SimMachineResult_setSimulatedDurationMs';

