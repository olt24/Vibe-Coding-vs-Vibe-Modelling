/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationParameters_removeMachinePowerMultipliersDeSer extends CommandDeSer<SimulationParameters_removeMachinePowerMultipliers> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationParameters_removeMachinePowerMultipliers | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationParameters_removeMachinePowerMultipliers(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["machinePowerMultipliers"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["indexInList"]));
    }

    public buildJson(command: SimulationParameters_removeMachinePowerMultipliers, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("machinePowerMultipliers", command.getMachinePowerMultipliers());
        jsonPrinter.member("indexInList", command.getIndexInList());
    }
}
SimulationParameters_removeMachinePowerMultipliersDeSer["__class"] = "ftdt.commands.SimulationParameters_removeMachinePowerMultipliersDeSer";




import { SimulationParameters_removeMachinePowerMultipliers } from 'ftdt/commands/SimulationParameters_removeMachinePowerMultipliers';

