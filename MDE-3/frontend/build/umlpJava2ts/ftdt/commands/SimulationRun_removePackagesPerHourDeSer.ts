/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationRun_removePackagesPerHourDeSer extends CommandDeSer<SimulationRun_removePackagesPerHour> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationRun_removePackagesPerHour | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationRun_removePackagesPerHour(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["packagesPerHour"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["indexInList"]));
    }

    public buildJson(command: SimulationRun_removePackagesPerHour, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("packagesPerHour", command.getPackagesPerHour());
        jsonPrinter.member("indexInList", command.getIndexInList());
    }
}
SimulationRun_removePackagesPerHourDeSer["__class"] = "ftdt.commands.SimulationRun_removePackagesPerHourDeSer";




import { SimulationRun_removePackagesPerHour } from 'ftdt/commands/SimulationRun_removePackagesPerHour';

