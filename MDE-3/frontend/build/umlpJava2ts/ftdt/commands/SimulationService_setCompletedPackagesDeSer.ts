/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationService_setCompletedPackagesDeSer extends CommandDeSer<SimulationService_setCompletedPackages> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationService_setCompletedPackages | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationService_setCompletedPackages(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["completedPackages"]));
    }

    public buildJson(command: SimulationService_setCompletedPackages, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("completedPackages", command.getCompletedPackages());
    }
}
SimulationService_setCompletedPackagesDeSer["__class"] = "ftdt.commands.SimulationService_setCompletedPackagesDeSer";




import { SimulationService_setCompletedPackages } from 'ftdt/commands/SimulationService_setCompletedPackages';

