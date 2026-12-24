/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationService_setPackagesRedDeSer extends CommandDeSer<SimulationService_setPackagesRed> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationService_setPackagesRed | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationService_setPackagesRed(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["packagesRed"]));
    }

    public buildJson(command: SimulationService_setPackagesRed, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("packagesRed", command.getPackagesRed());
    }
}
SimulationService_setPackagesRedDeSer["__class"] = "ftdt.commands.SimulationService_setPackagesRedDeSer";




import { SimulationService_setPackagesRed } from 'ftdt/commands/SimulationService_setPackagesRed';

