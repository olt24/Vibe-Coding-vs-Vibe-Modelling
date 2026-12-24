/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class Suggestion_setSimulationDaysDeSer extends CommandDeSer<Suggestion_setSimulationDays> {
    async fromJsonObject(jsonObject: any): Promise<(Suggestion_setSimulationDays | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new Suggestion_setSimulationDays(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["simulationDays"]));
    }

    public buildJson(command: Suggestion_setSimulationDays, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("simulationDays", command.getSimulationDays());
    }
}
Suggestion_setSimulationDaysDeSer["__class"] = "ftdt.commands.Suggestion_setSimulationDaysDeSer";




import { Suggestion_setSimulationDays } from 'ftdt/commands/Suggestion_setSimulationDays';

