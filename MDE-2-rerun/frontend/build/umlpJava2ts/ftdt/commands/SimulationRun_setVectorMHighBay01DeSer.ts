/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationRun_setVectorMHighBay01DeSer extends CommandDeSer<SimulationRun_setVectorMHighBay01> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationRun_setVectorMHighBay01 | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationRun_setVectorMHighBay01(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["vectorMHighBay01"]));
    }

    public buildJson(command: SimulationRun_setVectorMHighBay01, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("vectorMHighBay01", command.getVectorMHighBay01());
    }
}
SimulationRun_setVectorMHighBay01DeSer["__class"] = "ftdt.commands.SimulationRun_setVectorMHighBay01DeSer";




import { SimulationRun_setVectorMHighBay01 } from 'ftdt/commands/SimulationRun_setVectorMHighBay01';

