/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringSortingLine_setStateDeSer extends CommandDeSer<MonitoringSortingLine_setState> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringSortingLine_setState | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringSortingLine_setState(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* Enum.valueOf */<any>MachineState[/* getValue *//* getAsJsonString *//* getMember */jsonObject["state"]]));
    }

    public buildJson(command: MonitoringSortingLine_setState, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("state", /* Enum.name */MachineState[command.getState()]);
    }
}
MonitoringSortingLine_setStateDeSer["__class"] = "dtps.commands.MonitoringSortingLine_setStateDeSer";




import { MonitoringSortingLine_setState } from 'dtps/commands/MonitoringSortingLine_setState';


import { MachineState } from 'dtps/MachineState';

