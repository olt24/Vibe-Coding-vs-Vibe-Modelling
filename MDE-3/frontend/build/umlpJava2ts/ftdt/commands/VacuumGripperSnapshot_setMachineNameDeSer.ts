/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class VacuumGripperSnapshot_setMachineNameDeSer extends CommandDeSer<VacuumGripperSnapshot_setMachineName> {
    async fromJsonObject(jsonObject: any): Promise<(VacuumGripperSnapshot_setMachineName | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new VacuumGripperSnapshot_setMachineName(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["machineName"]));
    }

    public buildJson(command: VacuumGripperSnapshot_setMachineName, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("machineName", command.getMachineName());
    }
}
VacuumGripperSnapshot_setMachineNameDeSer["__class"] = "ftdt.commands.VacuumGripperSnapshot_setMachineNameDeSer";




import { VacuumGripperSnapshot_setMachineName } from 'ftdt/commands/VacuumGripperSnapshot_setMachineName';

