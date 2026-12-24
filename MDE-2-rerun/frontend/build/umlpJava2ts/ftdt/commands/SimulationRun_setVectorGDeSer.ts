/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationRun_setVectorGDeSer extends CommandDeSer<SimulationRun_setVectorG> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationRun_setVectorG | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationRun_setVectorG(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["vectorG"]));
    }

    public buildJson(command: SimulationRun_setVectorG, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("vectorG", command.getVectorG());
    }
}
SimulationRun_setVectorGDeSer["__class"] = "ftdt.commands.SimulationRun_setVectorGDeSer";




import { SimulationRun_setVectorG } from 'ftdt/commands/SimulationRun_setVectorG';

