/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationRun_setVectorMConveyorBelt01DeSer extends CommandDeSer<SimulationRun_setVectorMConveyorBelt01> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationRun_setVectorMConveyorBelt01 | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationRun_setVectorMConveyorBelt01(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["vectorMConveyorBelt01"]));
    }

    public buildJson(command: SimulationRun_setVectorMConveyorBelt01, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("vectorMConveyorBelt01", command.getVectorMConveyorBelt01());
    }
}
SimulationRun_setVectorMConveyorBelt01DeSer["__class"] = "ftdt.commands.SimulationRun_setVectorMConveyorBelt01DeSer";




import { SimulationRun_setVectorMConveyorBelt01 } from 'ftdt/commands/SimulationRun_setVectorMConveyorBelt01';

