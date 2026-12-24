/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationRun_setVectorMVacuumGripper01DeSer extends CommandDeSer<SimulationRun_setVectorMVacuumGripper01> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationRun_setVectorMVacuumGripper01 | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationRun_setVectorMVacuumGripper01(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["vectorMVacuumGripper01"]));
    }

    public buildJson(command: SimulationRun_setVectorMVacuumGripper01, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("vectorMVacuumGripper01", command.getVectorMVacuumGripper01());
    }
}
SimulationRun_setVectorMVacuumGripper01DeSer["__class"] = "ftdt.commands.SimulationRun_setVectorMVacuumGripper01DeSer";




import { SimulationRun_setVectorMVacuumGripper01 } from 'ftdt/commands/SimulationRun_setVectorMVacuumGripper01';

