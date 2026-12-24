/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MachineResult_setProcessedStepsDeSer extends CommandDeSer<MachineResult_setProcessedSteps> {
    async fromJsonObject(jsonObject: any): Promise<(MachineResult_setProcessedSteps | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MachineResult_setProcessedSteps(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["processedSteps"]));
    }

    public buildJson(command: MachineResult_setProcessedSteps, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("processedSteps", command.getProcessedSteps());
    }
}
MachineResult_setProcessedStepsDeSer["__class"] = "ftdt.commands.MachineResult_setProcessedStepsDeSer";




import { MachineResult_setProcessedSteps } from 'ftdt/commands/MachineResult_setProcessedSteps';

