/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class VacuumGripperSnapshot_setRotationDeSer extends CommandDeSer<VacuumGripperSnapshot_setRotation> {
    async fromJsonObject(jsonObject: any): Promise<(VacuumGripperSnapshot_setRotation | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new VacuumGripperSnapshot_setRotation(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["rotation"]));
    }

    public buildJson(command: VacuumGripperSnapshot_setRotation, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("rotation", command.getRotation());
    }
}
VacuumGripperSnapshot_setRotationDeSer["__class"] = "ftdt.commands.VacuumGripperSnapshot_setRotationDeSer";




import { VacuumGripperSnapshot_setRotation } from 'ftdt/commands/VacuumGripperSnapshot_setRotation';

