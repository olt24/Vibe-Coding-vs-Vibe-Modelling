/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationRun_addPackagesPerHourDeSer extends CommandDeSer<SimulationRun_addPackagesPerHour> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationRun_addPackagesPerHour | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationRun_addPackagesPerHour(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["packagesPerHour"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["indexInList"]));
    }

    public buildJson(command: SimulationRun_addPackagesPerHour, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("packagesPerHour", command.getPackagesPerHour());
        jsonPrinter.member("indexInList", command.getIndexInList());
    }
}
SimulationRun_addPackagesPerHourDeSer["__class"] = "ftdt.commands.SimulationRun_addPackagesPerHourDeSer";




import { SimulationRun_addPackagesPerHour } from 'ftdt/commands/SimulationRun_addPackagesPerHour';


import { SimulationRun } from 'ftdt/SimulationRun';

