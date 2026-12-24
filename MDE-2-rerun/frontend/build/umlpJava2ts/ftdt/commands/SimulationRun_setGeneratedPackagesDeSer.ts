/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationRun_setGeneratedPackagesDeSer extends CommandDeSer<SimulationRun_setGeneratedPackages> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationRun_setGeneratedPackages | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationRun_setGeneratedPackages(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["generatedPackages"]));
    }

    public buildJson(command: SimulationRun_setGeneratedPackages, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("generatedPackages", command.getGeneratedPackages());
    }
}
SimulationRun_setGeneratedPackagesDeSer["__class"] = "ftdt.commands.SimulationRun_setGeneratedPackagesDeSer";




import { SimulationRun_setGeneratedPackages } from 'ftdt/commands/SimulationRun_setGeneratedPackages';

