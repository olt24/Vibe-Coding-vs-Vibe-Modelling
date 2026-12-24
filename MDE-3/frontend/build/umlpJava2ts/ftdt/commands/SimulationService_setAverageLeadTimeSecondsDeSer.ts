/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationService_setAverageLeadTimeSecondsDeSer extends CommandDeSer<SimulationService_setAverageLeadTimeSeconds> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationService_setAverageLeadTimeSeconds | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationService_setAverageLeadTimeSeconds(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["averageLeadTimeSeconds"]));
    }

    public buildJson(command: SimulationService_setAverageLeadTimeSeconds, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("averageLeadTimeSeconds", command.getAverageLeadTimeSeconds());
    }
}
SimulationService_setAverageLeadTimeSecondsDeSer["__class"] = "ftdt.commands.SimulationService_setAverageLeadTimeSecondsDeSer";




import { SimulationService_setAverageLeadTimeSeconds } from 'ftdt/commands/SimulationService_setAverageLeadTimeSeconds';

