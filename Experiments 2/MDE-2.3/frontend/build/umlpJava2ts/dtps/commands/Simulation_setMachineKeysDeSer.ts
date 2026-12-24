/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class Simulation_setMachineKeysDeSer extends CommandDeSer<Simulation_setMachineKeys> {
    async fromJsonObject(jsonObject: any): Promise<(Simulation_setMachineKeys | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new Simulation_setMachineKeys(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["machineKeys"]));
    }

    public buildJson(command: Simulation_setMachineKeys, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("machineKeys", command.getMachineKeys());
    }
}
Simulation_setMachineKeysDeSer["__class"] = "dtps.commands.Simulation_setMachineKeysDeSer";




import { Simulation_setMachineKeys } from 'dtps/commands/Simulation_setMachineKeys';

