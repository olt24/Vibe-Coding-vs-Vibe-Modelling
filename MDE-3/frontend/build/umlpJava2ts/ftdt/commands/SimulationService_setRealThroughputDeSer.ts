/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationService_setRealThroughputDeSer extends CommandDeSer<SimulationService_setRealThroughput> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationService_setRealThroughput | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationService_setRealThroughput(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["realThroughput"]));
    }

    public buildJson(command: SimulationService_setRealThroughput, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("realThroughput", command.getRealThroughput());
    }
}
SimulationService_setRealThroughputDeSer["__class"] = "ftdt.commands.SimulationService_setRealThroughputDeSer";




import { SimulationService_setRealThroughput } from 'ftdt/commands/SimulationService_setRealThroughput';

