/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimMachineResult_setProcessedPackagesCountDeSer extends CommandDeSer<SimMachineResult_setProcessedPackagesCount> {
    async fromJsonObject(jsonObject: any): Promise<(SimMachineResult_setProcessedPackagesCount | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimMachineResult_setProcessedPackagesCount(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["processedPackagesCount"]));
    }

    public buildJson(command: SimMachineResult_setProcessedPackagesCount, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("processedPackagesCount", command.getProcessedPackagesCount());
    }
}
SimMachineResult_setProcessedPackagesCountDeSer["__class"] = "dtps.commands.SimMachineResult_setProcessedPackagesCountDeSer";




import { SimMachineResult_setProcessedPackagesCount } from 'dtps/commands/SimMachineResult_setProcessedPackagesCount';

