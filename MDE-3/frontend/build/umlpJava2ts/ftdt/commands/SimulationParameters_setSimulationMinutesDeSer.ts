/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationParameters_setSimulationMinutesDeSer extends CommandDeSer<SimulationParameters_setSimulationMinutes> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationParameters_setSimulationMinutes | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationParameters_setSimulationMinutes(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["simulationMinutes"]));
    }

    public buildJson(command: SimulationParameters_setSimulationMinutes, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("simulationMinutes", command.getSimulationMinutes());
    }
}
SimulationParameters_setSimulationMinutesDeSer["__class"] = "ftdt.commands.SimulationParameters_setSimulationMinutesDeSer";




import { SimulationParameters_setSimulationMinutes } from 'ftdt/commands/SimulationParameters_setSimulationMinutes';

