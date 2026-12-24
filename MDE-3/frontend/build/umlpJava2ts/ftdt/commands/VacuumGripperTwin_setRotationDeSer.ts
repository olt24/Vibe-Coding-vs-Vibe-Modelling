/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class VacuumGripperTwin_setRotationDeSer extends CommandDeSer<VacuumGripperTwin_setRotation> {
    async fromJsonObject(jsonObject: any): Promise<(VacuumGripperTwin_setRotation | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new VacuumGripperTwin_setRotation(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["rotation"]));
    }

    public buildJson(command: VacuumGripperTwin_setRotation, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("rotation", command.getRotation());
    }
}
VacuumGripperTwin_setRotationDeSer["__class"] = "ftdt.commands.VacuumGripperTwin_setRotationDeSer";




import { VacuumGripperTwin_setRotation } from 'ftdt/commands/VacuumGripperTwin_setRotation';

