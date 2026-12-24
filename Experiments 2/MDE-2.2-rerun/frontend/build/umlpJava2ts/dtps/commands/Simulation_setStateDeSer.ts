/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class Simulation_setStateDeSer extends CommandDeSer<Simulation_setState> {
    async fromJsonObject(jsonObject: any): Promise<(Simulation_setState | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new Simulation_setState(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* Enum.valueOf */<any>SimulationState[/* getValue *//* getAsJsonString *//* getMember */jsonObject["state"]]));
    }

    public buildJson(command: Simulation_setState, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("state", /* Enum.name */SimulationState[command.getState()]);
    }
}
Simulation_setStateDeSer["__class"] = "dtps.commands.Simulation_setStateDeSer";




import { Simulation_setState } from 'dtps/commands/Simulation_setState';


import { SimulationState } from 'dtps/SimulationState';

