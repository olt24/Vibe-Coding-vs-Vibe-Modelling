/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationParameters_setPackageGenerationIntervalDeSer extends CommandDeSer<SimulationParameters_setPackageGenerationInterval> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationParameters_setPackageGenerationInterval | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationParameters_setPackageGenerationInterval(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["packageGenerationInterval"]));
    }

    public buildJson(command: SimulationParameters_setPackageGenerationInterval, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("packageGenerationInterval", command.getPackageGenerationInterval());
    }
}
SimulationParameters_setPackageGenerationIntervalDeSer["__class"] = "ftdt.commands.SimulationParameters_setPackageGenerationIntervalDeSer";




import { SimulationParameters_setPackageGenerationInterval } from 'ftdt/commands/SimulationParameters_setPackageGenerationInterval';

