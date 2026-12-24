/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringHighBay_setStateDeSer extends CommandDeSer<MonitoringHighBay_setState> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringHighBay_setState | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringHighBay_setState(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* Enum.valueOf */<any>MachineState[/* getValue *//* getAsJsonString *//* getMember */jsonObject["state"]]));
    }

    public buildJson(command: MonitoringHighBay_setState, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("state", /* Enum.name */MachineState[command.getState()]);
    }
}
MonitoringHighBay_setStateDeSer["__class"] = "dtps.commands.MonitoringHighBay_setStateDeSer";




import { MonitoringHighBay_setState } from 'dtps/commands/MonitoringHighBay_setState';


import { MachineState } from 'dtps/MachineState';

