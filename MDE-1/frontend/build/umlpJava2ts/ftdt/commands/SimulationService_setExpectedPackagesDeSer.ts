/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationService_setExpectedPackagesDeSer extends CommandDeSer<SimulationService_setExpectedPackages> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationService_setExpectedPackages | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationService_setExpectedPackages(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["expectedPackages"]));
    }

    public buildJson(command: SimulationService_setExpectedPackages, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("expectedPackages", command.getExpectedPackages());
    }
}
SimulationService_setExpectedPackagesDeSer["__class"] = "ftdt.commands.SimulationService_setExpectedPackagesDeSer";




import { SimulationService_setExpectedPackages } from 'ftdt/commands/SimulationService_setExpectedPackages';

