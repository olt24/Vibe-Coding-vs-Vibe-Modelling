/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationRun_removeEnergySeriesMinutesDeSer extends CommandDeSer<SimulationRun_removeEnergySeriesMinutes> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationRun_removeEnergySeriesMinutes | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationRun_removeEnergySeriesMinutes(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["energySeriesMinutes"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["indexInList"]));
    }

    public buildJson(command: SimulationRun_removeEnergySeriesMinutes, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("energySeriesMinutes", command.getEnergySeriesMinutes());
        jsonPrinter.member("indexInList", command.getIndexInList());
    }
}
SimulationRun_removeEnergySeriesMinutesDeSer["__class"] = "ftdt.commands.SimulationRun_removeEnergySeriesMinutesDeSer";




import { SimulationRun_removeEnergySeriesMinutes } from 'ftdt/commands/SimulationRun_removeEnergySeriesMinutes';

