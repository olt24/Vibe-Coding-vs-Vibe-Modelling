/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimPackage_setProgressPercentDeSer extends CommandDeSer<SimPackage_setProgressPercent> {
    async fromJsonObject(jsonObject: any): Promise<(SimPackage_setProgressPercent | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimPackage_setProgressPercent(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["progressPercent"]));
    }

    public buildJson(command: SimPackage_setProgressPercent, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("progressPercent", command.getProgressPercent());
    }
}
SimPackage_setProgressPercentDeSer["__class"] = "ftdt.commands.SimPackage_setProgressPercentDeSer";




import { SimPackage_setProgressPercent } from 'ftdt/commands/SimPackage_setProgressPercent';

