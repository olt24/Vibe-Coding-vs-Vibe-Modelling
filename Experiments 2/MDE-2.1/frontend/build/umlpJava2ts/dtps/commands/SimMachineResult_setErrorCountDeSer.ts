/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimMachineResult_setErrorCountDeSer extends CommandDeSer<SimMachineResult_setErrorCount> {
    async fromJsonObject(jsonObject: any): Promise<(SimMachineResult_setErrorCount | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimMachineResult_setErrorCount(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["errorCount"]));
    }

    public buildJson(command: SimMachineResult_setErrorCount, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("errorCount", command.getErrorCount());
    }
}
SimMachineResult_setErrorCountDeSer["__class"] = "dtps.commands.SimMachineResult_setErrorCountDeSer";




import { SimMachineResult_setErrorCount } from 'dtps/commands/SimMachineResult_setErrorCount';

