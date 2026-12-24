/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationRun_removeResultsDeSer extends CommandDeSer<SimulationRun_removeResults> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationRun_removeResults | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationRun_removeResults(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["resultsGemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["indexInList"]));
    }

    public buildJson(command: SimulationRun_removeResults, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("resultsGemId", command.getResultsGemId());
        jsonPrinter.member("indexInList", command.getIndexInList());
    }
}
SimulationRun_removeResultsDeSer["__class"] = "ftdt.commands.SimulationRun_removeResultsDeSer";




import { SimulationRun_removeResults } from 'ftdt/commands/SimulationRun_removeResults';

