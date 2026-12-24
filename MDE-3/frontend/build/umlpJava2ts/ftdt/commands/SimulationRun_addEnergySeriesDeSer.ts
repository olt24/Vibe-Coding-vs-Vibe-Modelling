/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationRun_addEnergySeriesDeSer extends CommandDeSer<SimulationRun_addEnergySeries> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationRun_addEnergySeries | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationRun_addEnergySeries(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["energySeries"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["indexInList"]));
    }

    public buildJson(command: SimulationRun_addEnergySeries, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("energySeries", command.getEnergySeries());
        jsonPrinter.member("indexInList", command.getIndexInList());
    }
}
SimulationRun_addEnergySeriesDeSer["__class"] = "ftdt.commands.SimulationRun_addEnergySeriesDeSer";




import { SimulationRun_addEnergySeries } from 'ftdt/commands/SimulationRun_addEnergySeries';


import { SimulationRun } from 'ftdt/SimulationRun';

