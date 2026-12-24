/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationService_setGeneratedPackagesDeSer extends CommandDeSer<SimulationService_setGeneratedPackages> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationService_setGeneratedPackages | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationService_setGeneratedPackages(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["generatedPackages"]));
    }

    public buildJson(command: SimulationService_setGeneratedPackages, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("generatedPackages", command.getGeneratedPackages());
    }
}
SimulationService_setGeneratedPackagesDeSer["__class"] = "ftdt.commands.SimulationService_setGeneratedPackagesDeSer";




import { SimulationService_setGeneratedPackages } from 'ftdt/commands/SimulationService_setGeneratedPackages';

