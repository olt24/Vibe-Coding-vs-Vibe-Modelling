/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class VacuumGripperTwin_setMachineNameDeSer extends CommandDeSer<VacuumGripperTwin_setMachineName> {
    async fromJsonObject(jsonObject: any): Promise<(VacuumGripperTwin_setMachineName | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new VacuumGripperTwin_setMachineName(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["machineName"]));
    }

    public buildJson(command: VacuumGripperTwin_setMachineName, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("machineName", command.getMachineName());
    }
}
VacuumGripperTwin_setMachineNameDeSer["__class"] = "ftdt.commands.VacuumGripperTwin_setMachineNameDeSer";




import { VacuumGripperTwin_setMachineName } from 'ftdt/commands/VacuumGripperTwin_setMachineName';

