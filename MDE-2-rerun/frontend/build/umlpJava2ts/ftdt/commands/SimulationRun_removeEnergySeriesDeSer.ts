/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationRun_removeEnergySeriesDeSer extends CommandDeSer<SimulationRun_removeEnergySeries> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationRun_removeEnergySeries | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationRun_removeEnergySeries(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["energySeries"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["indexInList"]));
    }

    public buildJson(command: SimulationRun_removeEnergySeries, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("energySeries", command.getEnergySeries());
        jsonPrinter.member("indexInList", command.getIndexInList());
    }
}
SimulationRun_removeEnergySeriesDeSer["__class"] = "ftdt.commands.SimulationRun_removeEnergySeriesDeSer";




import { SimulationRun_removeEnergySeries } from 'ftdt/commands/SimulationRun_removeEnergySeries';

