/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationRun_setVectorMVacuumGripper02DeSer extends CommandDeSer<SimulationRun_setVectorMVacuumGripper02> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationRun_setVectorMVacuumGripper02 | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationRun_setVectorMVacuumGripper02(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["vectorMVacuumGripper02"]));
    }

    public buildJson(command: SimulationRun_setVectorMVacuumGripper02, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("vectorMVacuumGripper02", command.getVectorMVacuumGripper02());
    }
}
SimulationRun_setVectorMVacuumGripper02DeSer["__class"] = "ftdt.commands.SimulationRun_setVectorMVacuumGripper02DeSer";




import { SimulationRun_setVectorMVacuumGripper02 } from 'ftdt/commands/SimulationRun_setVectorMVacuumGripper02';

