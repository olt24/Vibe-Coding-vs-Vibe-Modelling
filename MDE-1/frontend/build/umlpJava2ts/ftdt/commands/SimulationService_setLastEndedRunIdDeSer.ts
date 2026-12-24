/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationService_setLastEndedRunIdDeSer extends CommandDeSer<SimulationService_setLastEndedRunId> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationService_setLastEndedRunId | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationService_setLastEndedRunId(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["lastEndedRunId"]));
    }

    public buildJson(command: SimulationService_setLastEndedRunId, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("lastEndedRunId", command.getLastEndedRunId());
    }
}
SimulationService_setLastEndedRunIdDeSer["__class"] = "ftdt.commands.SimulationService_setLastEndedRunIdDeSer";




import { SimulationService_setLastEndedRunId } from 'ftdt/commands/SimulationService_setLastEndedRunId';

