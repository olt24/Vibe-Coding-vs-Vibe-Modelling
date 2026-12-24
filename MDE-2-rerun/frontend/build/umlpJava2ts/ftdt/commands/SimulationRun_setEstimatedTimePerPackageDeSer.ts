/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationRun_setEstimatedTimePerPackageDeSer extends CommandDeSer<SimulationRun_setEstimatedTimePerPackage> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationRun_setEstimatedTimePerPackage | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationRun_setEstimatedTimePerPackage(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["estimatedTimePerPackage"]));
    }

    public buildJson(command: SimulationRun_setEstimatedTimePerPackage, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("estimatedTimePerPackage", command.getEstimatedTimePerPackage());
    }
}
SimulationRun_setEstimatedTimePerPackageDeSer["__class"] = "ftdt.commands.SimulationRun_setEstimatedTimePerPackageDeSer";




import { SimulationRun_setEstimatedTimePerPackage } from 'ftdt/commands/SimulationRun_setEstimatedTimePerPackage';

