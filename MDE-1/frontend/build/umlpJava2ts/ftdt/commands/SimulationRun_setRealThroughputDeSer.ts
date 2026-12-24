/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationRun_setRealThroughputDeSer extends CommandDeSer<SimulationRun_setRealThroughput> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationRun_setRealThroughput | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationRun_setRealThroughput(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["realThroughput"]));
    }

    public buildJson(command: SimulationRun_setRealThroughput, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("realThroughput", command.getRealThroughput());
    }
}
SimulationRun_setRealThroughputDeSer["__class"] = "ftdt.commands.SimulationRun_setRealThroughputDeSer";




import { SimulationRun_setRealThroughput } from 'ftdt/commands/SimulationRun_setRealThroughput';

