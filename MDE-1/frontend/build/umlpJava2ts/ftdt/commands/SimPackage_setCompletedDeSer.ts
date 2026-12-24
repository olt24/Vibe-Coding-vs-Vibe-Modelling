/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimPackage_setCompletedDeSer extends CommandDeSer<SimPackage_setCompleted> {
    async fromJsonObject(jsonObject: any): Promise<(SimPackage_setCompleted | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimPackage_setCompleted(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["completed"]));
    }

    public buildJson(command: SimPackage_setCompleted, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("completed", command.isCompleted());
    }
}
SimPackage_setCompletedDeSer["__class"] = "ftdt.commands.SimPackage_setCompletedDeSer";




import { SimPackage_setCompleted } from 'ftdt/commands/SimPackage_setCompleted';

