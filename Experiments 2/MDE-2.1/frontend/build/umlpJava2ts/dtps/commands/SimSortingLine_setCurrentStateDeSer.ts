/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimSortingLine_setCurrentStateDeSer extends CommandDeSer<SimSortingLine_setCurrentState> {
    async fromJsonObject(jsonObject: any): Promise<(SimSortingLine_setCurrentState | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimSortingLine_setCurrentState(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* Enum.valueOf */<any>SimMachineState[/* getValue *//* getAsJsonString *//* getMember */jsonObject["currentState"]]));
    }

    public buildJson(command: SimSortingLine_setCurrentState, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("currentState", /* Enum.name */SimMachineState[command.getCurrentState()]);
    }
}
SimSortingLine_setCurrentStateDeSer["__class"] = "dtps.commands.SimSortingLine_setCurrentStateDeSer";




import { SimSortingLine_setCurrentState } from 'dtps/commands/SimSortingLine_setCurrentState';


import { SimMachineState } from 'dtps/SimMachineState';

