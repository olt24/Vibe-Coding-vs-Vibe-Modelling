/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringSortingLine_setRegistrationIndexDeSer extends CommandDeSer<MonitoringSortingLine_setRegistrationIndex> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringSortingLine_setRegistrationIndex | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringSortingLine_setRegistrationIndex(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["registrationIndex"]));
    }

    public buildJson(command: MonitoringSortingLine_setRegistrationIndex, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("registrationIndex", command.getRegistrationIndex());
    }
}
MonitoringSortingLine_setRegistrationIndexDeSer["__class"] = "dtps.commands.MonitoringSortingLine_setRegistrationIndexDeSer";




import { MonitoringSortingLine_setRegistrationIndex } from 'dtps/commands/MonitoringSortingLine_setRegistrationIndex';

