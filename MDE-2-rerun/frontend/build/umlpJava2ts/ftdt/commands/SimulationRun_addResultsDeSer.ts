/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationRun_addResultsDeSer extends CommandDeSer<SimulationRun_addResults> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationRun_addResults | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationRun_addResults(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["resultsGemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["indexInList"]));
    }

    public buildJson(command: SimulationRun_addResults, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("resultsGemId", command.getResultsGemId());
        jsonPrinter.member("indexInList", command.getIndexInList());
    }
}
SimulationRun_addResultsDeSer["__class"] = "ftdt.commands.SimulationRun_addResultsDeSer";




import { SimulationRun_addResults } from 'ftdt/commands/SimulationRun_addResults';


import { SimulationRun } from 'ftdt/SimulationRun';

