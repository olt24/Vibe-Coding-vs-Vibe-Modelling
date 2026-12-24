/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SortingLineTwin_setStateDeSer extends CommandDeSer<SortingLineTwin_setState> {
    async fromJsonObject(jsonObject: any): Promise<(SortingLineTwin_setState | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SortingLineTwin_setState(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* Enum.valueOf */<any>MachineState[/* getValue *//* getAsJsonString *//* getMember */jsonObject["state"]]));
    }

    public buildJson(command: SortingLineTwin_setState, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("state", /* Enum.name */MachineState[command.getState()]);
    }
}
SortingLineTwin_setStateDeSer["__class"] = "ftdt.commands.SortingLineTwin_setStateDeSer";




import { SortingLineTwin_setState } from 'ftdt/commands/SortingLineTwin_setState';


import { MachineState } from 'ftdt/MachineState';

