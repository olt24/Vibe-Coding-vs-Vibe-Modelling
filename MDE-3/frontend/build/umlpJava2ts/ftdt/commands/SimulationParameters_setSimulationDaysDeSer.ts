/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationParameters_setSimulationDaysDeSer extends CommandDeSer<SimulationParameters_setSimulationDays> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationParameters_setSimulationDays | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationParameters_setSimulationDays(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["simulationDays"]));
    }

    public buildJson(command: SimulationParameters_setSimulationDays, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("simulationDays", command.getSimulationDays());
    }
}
SimulationParameters_setSimulationDaysDeSer["__class"] = "ftdt.commands.SimulationParameters_setSimulationDaysDeSer";




import { SimulationParameters_setSimulationDays } from 'ftdt/commands/SimulationParameters_setSimulationDays';

