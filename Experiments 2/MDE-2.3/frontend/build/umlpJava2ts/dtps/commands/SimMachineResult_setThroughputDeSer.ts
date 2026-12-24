/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimMachineResult_setThroughputDeSer extends CommandDeSer<SimMachineResult_setThroughput> {
    async fromJsonObject(jsonObject: any): Promise<(SimMachineResult_setThroughput | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimMachineResult_setThroughput(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["throughput"]));
    }

    public buildJson(command: SimMachineResult_setThroughput, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("throughput", command.getThroughput());
    }
}
SimMachineResult_setThroughputDeSer["__class"] = "dtps.commands.SimMachineResult_setThroughputDeSer";




import { SimMachineResult_setThroughput } from 'dtps/commands/SimMachineResult_setThroughput';

