/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationService_setPackagesBlueDeSer extends CommandDeSer<SimulationService_setPackagesBlue> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationService_setPackagesBlue | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationService_setPackagesBlue(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["packagesBlue"]));
    }

    public buildJson(command: SimulationService_setPackagesBlue, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("packagesBlue", command.getPackagesBlue());
    }
}
SimulationService_setPackagesBlueDeSer["__class"] = "ftdt.commands.SimulationService_setPackagesBlueDeSer";




import { SimulationService_setPackagesBlue } from 'ftdt/commands/SimulationService_setPackagesBlue';

