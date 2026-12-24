/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MultiProcessingSnapshot_setStateDeSer extends CommandDeSer<MultiProcessingSnapshot_setState> {
    async fromJsonObject(jsonObject: any): Promise<(MultiProcessingSnapshot_setState | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MultiProcessingSnapshot_setState(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* Enum.valueOf */<any>MachineState[/* getValue *//* getAsJsonString *//* getMember */jsonObject["state"]]));
    }

    public buildJson(command: MultiProcessingSnapshot_setState, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("state", /* Enum.name */MachineState[command.getState()]);
    }
}
MultiProcessingSnapshot_setStateDeSer["__class"] = "ftdt.commands.MultiProcessingSnapshot_setStateDeSer";




import { MultiProcessingSnapshot_setState } from 'ftdt/commands/MultiProcessingSnapshot_setState';


import { MachineState } from 'ftdt/MachineState';

