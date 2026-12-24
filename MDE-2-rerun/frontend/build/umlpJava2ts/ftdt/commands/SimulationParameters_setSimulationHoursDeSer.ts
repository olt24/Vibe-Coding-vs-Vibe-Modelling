/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationParameters_setSimulationHoursDeSer extends CommandDeSer<SimulationParameters_setSimulationHours> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationParameters_setSimulationHours | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationParameters_setSimulationHours(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["simulationHours"]));
    }

    public buildJson(command: SimulationParameters_setSimulationHours, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("simulationHours", command.getSimulationHours());
    }
}
SimulationParameters_setSimulationHoursDeSer["__class"] = "ftdt.commands.SimulationParameters_setSimulationHoursDeSer";




import { SimulationParameters_setSimulationHours } from 'ftdt/commands/SimulationParameters_setSimulationHours';

