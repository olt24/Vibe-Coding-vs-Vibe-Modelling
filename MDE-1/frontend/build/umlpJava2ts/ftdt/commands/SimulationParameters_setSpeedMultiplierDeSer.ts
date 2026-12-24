/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationParameters_setSpeedMultiplierDeSer extends CommandDeSer<SimulationParameters_setSpeedMultiplier> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationParameters_setSpeedMultiplier | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationParameters_setSpeedMultiplier(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["speedMultiplier"]));
    }

    public buildJson(command: SimulationParameters_setSpeedMultiplier, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("speedMultiplier", command.getSpeedMultiplier());
    }
}
SimulationParameters_setSpeedMultiplierDeSer["__class"] = "ftdt.commands.SimulationParameters_setSpeedMultiplierDeSer";




import { SimulationParameters_setSpeedMultiplier } from 'ftdt/commands/SimulationParameters_setSpeedMultiplier';

