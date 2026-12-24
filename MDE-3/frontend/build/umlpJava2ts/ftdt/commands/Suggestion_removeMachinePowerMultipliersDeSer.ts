/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class Suggestion_removeMachinePowerMultipliersDeSer extends CommandDeSer<Suggestion_removeMachinePowerMultipliers> {
    async fromJsonObject(jsonObject: any): Promise<(Suggestion_removeMachinePowerMultipliers | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new Suggestion_removeMachinePowerMultipliers(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["machinePowerMultipliers"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["indexInList"]));
    }

    public buildJson(command: Suggestion_removeMachinePowerMultipliers, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("machinePowerMultipliers", command.getMachinePowerMultipliers());
        jsonPrinter.member("indexInList", command.getIndexInList());
    }
}
Suggestion_removeMachinePowerMultipliersDeSer["__class"] = "ftdt.commands.Suggestion_removeMachinePowerMultipliersDeSer";




import { Suggestion_removeMachinePowerMultipliers } from 'ftdt/commands/Suggestion_removeMachinePowerMultipliers';

