/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimMultiProcessing_setCurrentStateDeSer extends CommandDeSer<SimMultiProcessing_setCurrentState> {
    async fromJsonObject(jsonObject: any): Promise<(SimMultiProcessing_setCurrentState | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimMultiProcessing_setCurrentState(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* Enum.valueOf */<any>SimMachineState[/* getValue *//* getAsJsonString *//* getMember */jsonObject["currentState"]]));
    }

    public buildJson(command: SimMultiProcessing_setCurrentState, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("currentState", /* Enum.name */SimMachineState[command.getCurrentState()]);
    }
}
SimMultiProcessing_setCurrentStateDeSer["__class"] = "dtps.commands.SimMultiProcessing_setCurrentStateDeSer";




import { SimMultiProcessing_setCurrentState } from 'dtps/commands/SimMultiProcessing_setCurrentState';


import { SimMachineState } from 'dtps/SimMachineState';

