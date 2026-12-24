/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class Suggestion_setSimulationMinutesDeSer extends CommandDeSer<Suggestion_setSimulationMinutes> {
    async fromJsonObject(jsonObject: any): Promise<(Suggestion_setSimulationMinutes | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new Suggestion_setSimulationMinutes(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["simulationMinutes"]));
    }

    public buildJson(command: Suggestion_setSimulationMinutes, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("simulationMinutes", command.getSimulationMinutes());
    }
}
Suggestion_setSimulationMinutesDeSer["__class"] = "ftdt.commands.Suggestion_setSimulationMinutesDeSer";




import { Suggestion_setSimulationMinutes } from 'ftdt/commands/Suggestion_setSimulationMinutes';

