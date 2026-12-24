/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class Suggestion_setSimulationHoursDeSer extends CommandDeSer<Suggestion_setSimulationHours> {
    async fromJsonObject(jsonObject: any): Promise<(Suggestion_setSimulationHours | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new Suggestion_setSimulationHours(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["simulationHours"]));
    }

    public buildJson(command: Suggestion_setSimulationHours, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("simulationHours", command.getSimulationHours());
    }
}
Suggestion_setSimulationHoursDeSer["__class"] = "ftdt.commands.Suggestion_setSimulationHoursDeSer";




import { Suggestion_setSimulationHours } from 'ftdt/commands/Suggestion_setSimulationHours';

