/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimHighBay_setCurrentStateDeSer extends CommandDeSer<SimHighBay_setCurrentState> {
    async fromJsonObject(jsonObject: any): Promise<(SimHighBay_setCurrentState | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimHighBay_setCurrentState(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* Enum.valueOf */<any>SimMachineState[/* getValue *//* getAsJsonString *//* getMember */jsonObject["currentState"]]));
    }

    public buildJson(command: SimHighBay_setCurrentState, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("currentState", /* Enum.name */SimMachineState[command.getCurrentState()]);
    }
}
SimHighBay_setCurrentStateDeSer["__class"] = "dtps.commands.SimHighBay_setCurrentStateDeSer";




import { SimHighBay_setCurrentState } from 'dtps/commands/SimHighBay_setCurrentState';


import { SimMachineState } from 'dtps/SimMachineState';

