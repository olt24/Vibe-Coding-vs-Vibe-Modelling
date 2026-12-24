/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationService_setPackagesWhiteDeSer extends CommandDeSer<SimulationService_setPackagesWhite> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationService_setPackagesWhite | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationService_setPackagesWhite(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["packagesWhite"]));
    }

    public buildJson(command: SimulationService_setPackagesWhite, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("packagesWhite", command.getPackagesWhite());
    }
}
SimulationService_setPackagesWhiteDeSer["__class"] = "ftdt.commands.SimulationService_setPackagesWhiteDeSer";




import { SimulationService_setPackagesWhite } from 'ftdt/commands/SimulationService_setPackagesWhite';

