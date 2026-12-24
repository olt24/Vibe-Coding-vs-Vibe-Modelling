/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class VacuumGripperTwin_setForwardDeSer extends CommandDeSer<VacuumGripperTwin_setForward> {
    async fromJsonObject(jsonObject: any): Promise<(VacuumGripperTwin_setForward | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new VacuumGripperTwin_setForward(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["forward"]));
    }

    public buildJson(command: VacuumGripperTwin_setForward, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("forward", command.getForward());
    }
}
VacuumGripperTwin_setForwardDeSer["__class"] = "ftdt.commands.VacuumGripperTwin_setForwardDeSer";




import { VacuumGripperTwin_setForward } from 'ftdt/commands/VacuumGripperTwin_setForward';

