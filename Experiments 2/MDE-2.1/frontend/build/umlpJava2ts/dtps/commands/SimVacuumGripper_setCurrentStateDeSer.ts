/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimVacuumGripper_setCurrentStateDeSer extends CommandDeSer<SimVacuumGripper_setCurrentState> {
    async fromJsonObject(jsonObject: any): Promise<(SimVacuumGripper_setCurrentState | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimVacuumGripper_setCurrentState(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* Enum.valueOf */<any>SimMachineState[/* getValue *//* getAsJsonString *//* getMember */jsonObject["currentState"]]));
    }

    public buildJson(command: SimVacuumGripper_setCurrentState, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("currentState", /* Enum.name */SimMachineState[command.getCurrentState()]);
    }
}
SimVacuumGripper_setCurrentStateDeSer["__class"] = "dtps.commands.SimVacuumGripper_setCurrentStateDeSer";




import { SimVacuumGripper_setCurrentState } from 'dtps/commands/SimVacuumGripper_setCurrentState';


import { SimMachineState } from 'dtps/SimMachineState';

