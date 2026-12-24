/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationRun_setVectorMMultiProcessing01DeSer extends CommandDeSer<SimulationRun_setVectorMMultiProcessing01> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationRun_setVectorMMultiProcessing01 | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationRun_setVectorMMultiProcessing01(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["vectorMMultiProcessing01"]));
    }

    public buildJson(command: SimulationRun_setVectorMMultiProcessing01, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("vectorMMultiProcessing01", command.getVectorMMultiProcessing01());
    }
}
SimulationRun_setVectorMMultiProcessing01DeSer["__class"] = "ftdt.commands.SimulationRun_setVectorMMultiProcessing01DeSer";




import { SimulationRun_setVectorMMultiProcessing01 } from 'ftdt/commands/SimulationRun_setVectorMMultiProcessing01';

