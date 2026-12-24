/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class Simulation_setCountMachinesDeSer extends CommandDeSer<Simulation_setCountMachines> {
    async fromJsonObject(jsonObject: any): Promise<(Simulation_setCountMachines | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new Simulation_setCountMachines(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["countMachines"]));
    }

    public buildJson(command: Simulation_setCountMachines, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("countMachines", command.getCountMachines());
    }
}
Simulation_setCountMachinesDeSer["__class"] = "dtps.commands.Simulation_setCountMachinesDeSer";




import { Simulation_setCountMachines } from 'dtps/commands/Simulation_setCountMachines';

