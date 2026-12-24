/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationRun_setRealTimePerPackageDeSer extends CommandDeSer<SimulationRun_setRealTimePerPackage> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationRun_setRealTimePerPackage | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationRun_setRealTimePerPackage(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["realTimePerPackage"]));
    }

    public buildJson(command: SimulationRun_setRealTimePerPackage, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("realTimePerPackage", command.getRealTimePerPackage());
    }
}
SimulationRun_setRealTimePerPackageDeSer["__class"] = "ftdt.commands.SimulationRun_setRealTimePerPackageDeSer";




import { SimulationRun_setRealTimePerPackage } from 'ftdt/commands/SimulationRun_setRealTimePerPackage';

