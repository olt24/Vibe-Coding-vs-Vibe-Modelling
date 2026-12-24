/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringVacuumGripper_setStateDeSer extends CommandDeSer<MonitoringVacuumGripper_setState> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringVacuumGripper_setState | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringVacuumGripper_setState(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* Enum.valueOf */<any>MachineState[/* getValue *//* getAsJsonString *//* getMember */jsonObject["state"]]));
    }

    public buildJson(command: MonitoringVacuumGripper_setState, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("state", /* Enum.name */MachineState[command.getState()]);
    }
}
MonitoringVacuumGripper_setStateDeSer["__class"] = "dtps.commands.MonitoringVacuumGripper_setStateDeSer";




import { MonitoringVacuumGripper_setState } from 'dtps/commands/MonitoringVacuumGripper_setState';


import { MachineState } from 'dtps/MachineState';

