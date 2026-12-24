/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringSortingLine_setRpmDeSer extends CommandDeSer<MonitoringSortingLine_setRpm> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringSortingLine_setRpm | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringSortingLine_setRpm(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["rpm"]));
    }

    public buildJson(command: MonitoringSortingLine_setRpm, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("rpm", command.getRpm());
    }
}
MonitoringSortingLine_setRpmDeSer["__class"] = "dtps.commands.MonitoringSortingLine_setRpmDeSer";




import { MonitoringSortingLine_setRpm } from 'dtps/commands/MonitoringSortingLine_setRpm';

