/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MultiProcessingSnapshot_setTurntablePosVacuumDeSer extends CommandDeSer<MultiProcessingSnapshot_setTurntablePosVacuum> {
    async fromJsonObject(jsonObject: any): Promise<(MultiProcessingSnapshot_setTurntablePosVacuum | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MultiProcessingSnapshot_setTurntablePosVacuum(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["turntablePosVacuum"]));
    }

    public buildJson(command: MultiProcessingSnapshot_setTurntablePosVacuum, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("turntablePosVacuum", command.isTurntablePosVacuum());
    }
}
MultiProcessingSnapshot_setTurntablePosVacuumDeSer["__class"] = "ftdt.commands.MultiProcessingSnapshot_setTurntablePosVacuumDeSer";




import { MultiProcessingSnapshot_setTurntablePosVacuum } from 'ftdt/commands/MultiProcessingSnapshot_setTurntablePosVacuum';

