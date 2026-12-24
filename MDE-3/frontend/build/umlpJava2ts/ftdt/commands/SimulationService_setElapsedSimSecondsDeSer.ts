/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationService_setElapsedSimSecondsDeSer extends CommandDeSer<SimulationService_setElapsedSimSeconds> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationService_setElapsedSimSeconds | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationService_setElapsedSimSeconds(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["elapsedSimSeconds"]));
    }

    public buildJson(command: SimulationService_setElapsedSimSeconds, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("elapsedSimSeconds", command.getElapsedSimSeconds());
    }
}
SimulationService_setElapsedSimSecondsDeSer["__class"] = "ftdt.commands.SimulationService_setElapsedSimSecondsDeSer";




import { SimulationService_setElapsedSimSeconds } from 'ftdt/commands/SimulationService_setElapsedSimSeconds';

