/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationService_setActiveRunIdDeSer extends CommandDeSer<SimulationService_setActiveRunId> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationService_setActiveRunId | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationService_setActiveRunId(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["activeRunId"]));
    }

    public buildJson(command: SimulationService_setActiveRunId, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("activeRunId", command.getActiveRunId());
    }
}
SimulationService_setActiveRunIdDeSer["__class"] = "ftdt.commands.SimulationService_setActiveRunIdDeSer";




import { SimulationService_setActiveRunId } from 'ftdt/commands/SimulationService_setActiveRunId';

