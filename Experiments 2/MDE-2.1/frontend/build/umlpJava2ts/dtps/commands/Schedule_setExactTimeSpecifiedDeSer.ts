/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class Schedule_setExactTimeSpecifiedDeSer extends CommandDeSer<Schedule_setExactTimeSpecified> {
    async fromJsonObject(jsonObject: any): Promise<(Schedule_setExactTimeSpecified | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new Schedule_setExactTimeSpecified(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["exactTimeSpecified"]));
    }

    public buildJson(command: Schedule_setExactTimeSpecified, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("exactTimeSpecified", command.isExactTimeSpecified());
    }
}
Schedule_setExactTimeSpecifiedDeSer["__class"] = "dtps.commands.Schedule_setExactTimeSpecifiedDeSer";




import { Schedule_setExactTimeSpecified } from 'dtps/commands/Schedule_setExactTimeSpecified';

