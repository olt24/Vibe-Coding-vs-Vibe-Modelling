/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MultiProcessingTwin_setTurntablePosVacuumDeSer extends CommandDeSer<MultiProcessingTwin_setTurntablePosVacuum> {
    async fromJsonObject(jsonObject: any): Promise<(MultiProcessingTwin_setTurntablePosVacuum | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MultiProcessingTwin_setTurntablePosVacuum(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["turntablePosVacuum"]));
    }

    public buildJson(command: MultiProcessingTwin_setTurntablePosVacuum, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("turntablePosVacuum", command.isTurntablePosVacuum());
    }
}
MultiProcessingTwin_setTurntablePosVacuumDeSer["__class"] = "ftdt.commands.MultiProcessingTwin_setTurntablePosVacuumDeSer";




import { MultiProcessingTwin_setTurntablePosVacuum } from 'ftdt/commands/MultiProcessingTwin_setTurntablePosVacuum';

