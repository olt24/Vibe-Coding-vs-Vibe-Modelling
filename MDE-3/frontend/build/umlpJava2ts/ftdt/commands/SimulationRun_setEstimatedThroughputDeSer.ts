/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationRun_setEstimatedThroughputDeSer extends CommandDeSer<SimulationRun_setEstimatedThroughput> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationRun_setEstimatedThroughput | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationRun_setEstimatedThroughput(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["estimatedThroughput"]));
    }

    public buildJson(command: SimulationRun_setEstimatedThroughput, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("estimatedThroughput", command.getEstimatedThroughput());
    }
}
SimulationRun_setEstimatedThroughputDeSer["__class"] = "ftdt.commands.SimulationRun_setEstimatedThroughputDeSer";




import { SimulationRun_setEstimatedThroughput } from 'ftdt/commands/SimulationRun_setEstimatedThroughput';

