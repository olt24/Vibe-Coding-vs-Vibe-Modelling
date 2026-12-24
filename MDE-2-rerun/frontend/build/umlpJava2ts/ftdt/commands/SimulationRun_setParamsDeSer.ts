/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationRun_setParamsDeSer extends CommandDeSer<SimulationRun_setParams> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationRun_setParams | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationRun_setParams(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["paramsGemId"]));
    }

    public buildJson(command: SimulationRun_setParams, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("paramsGemId", command.getParamsGemId());
    }
}
SimulationRun_setParamsDeSer["__class"] = "ftdt.commands.SimulationRun_setParamsDeSer";




import { SimulationRun_setParams } from 'ftdt/commands/SimulationRun_setParams';

