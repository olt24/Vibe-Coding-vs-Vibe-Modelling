/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringConveyorBelt_setStateDeSer extends CommandDeSer<MonitoringConveyorBelt_setState> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringConveyorBelt_setState | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringConveyorBelt_setState(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* Enum.valueOf */<any>MachineState[/* getValue *//* getAsJsonString *//* getMember */jsonObject["state"]]));
    }

    public buildJson(command: MonitoringConveyorBelt_setState, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("state", /* Enum.name */MachineState[command.getState()]);
    }
}
MonitoringConveyorBelt_setStateDeSer["__class"] = "dtps.commands.MonitoringConveyorBelt_setStateDeSer";




import { MonitoringConveyorBelt_setState } from 'dtps/commands/MonitoringConveyorBelt_setState';


import { MachineState } from 'dtps/MachineState';

