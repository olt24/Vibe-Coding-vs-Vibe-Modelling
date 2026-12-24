/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class VacuumGripperSnapshot_setForwardDeSer extends CommandDeSer<VacuumGripperSnapshot_setForward> {
    async fromJsonObject(jsonObject: any): Promise<(VacuumGripperSnapshot_setForward | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new VacuumGripperSnapshot_setForward(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["forward"]));
    }

    public buildJson(command: VacuumGripperSnapshot_setForward, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("forward", command.getForward());
    }
}
VacuumGripperSnapshot_setForwardDeSer["__class"] = "ftdt.commands.VacuumGripperSnapshot_setForwardDeSer";




import { VacuumGripperSnapshot_setForward } from 'ftdt/commands/VacuumGripperSnapshot_setForward';

