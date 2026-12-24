/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MultiProcessingSnapshot_setMachineNameDeSer extends CommandDeSer<MultiProcessingSnapshot_setMachineName> {
    async fromJsonObject(jsonObject: any): Promise<(MultiProcessingSnapshot_setMachineName | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MultiProcessingSnapshot_setMachineName(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["machineName"]));
    }

    public buildJson(command: MultiProcessingSnapshot_setMachineName, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("machineName", command.getMachineName());
    }
}
MultiProcessingSnapshot_setMachineNameDeSer["__class"] = "ftdt.commands.MultiProcessingSnapshot_setMachineNameDeSer";




import { MultiProcessingSnapshot_setMachineName } from 'ftdt/commands/MultiProcessingSnapshot_setMachineName';

