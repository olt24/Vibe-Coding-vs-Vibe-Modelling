/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationRun_setExpectedPackagesDeSer extends CommandDeSer<SimulationRun_setExpectedPackages> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationRun_setExpectedPackages | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationRun_setExpectedPackages(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["expectedPackages"]));
    }

    public buildJson(command: SimulationRun_setExpectedPackages, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("expectedPackages", command.getExpectedPackages());
    }
}
SimulationRun_setExpectedPackagesDeSer["__class"] = "ftdt.commands.SimulationRun_setExpectedPackagesDeSer";




import { SimulationRun_setExpectedPackages } from 'ftdt/commands/SimulationRun_setExpectedPackages';

