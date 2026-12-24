/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimMachineResult_setSimMachineResultIdDeSer extends CommandDeSer<SimMachineResult_setSimMachineResultId> {
    async fromJsonObject(jsonObject: any): Promise<(SimMachineResult_setSimMachineResultId | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimMachineResult_setSimMachineResultId(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["simMachineResultId"]));
    }

    public buildJson(command: SimMachineResult_setSimMachineResultId, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("simMachineResultId", command.getSimMachineResultId());
    }
}
SimMachineResult_setSimMachineResultIdDeSer["__class"] = "dtps.commands.SimMachineResult_setSimMachineResultIdDeSer";




import { SimMachineResult_setSimMachineResultId } from 'dtps/commands/SimMachineResult_setSimMachineResultId';

