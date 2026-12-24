/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringMultiProcessing_setActRotClockwiseDeSer extends CommandDeSer<MonitoringMultiProcessing_setActRotClockwise> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringMultiProcessing_setActRotClockwise | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringMultiProcessing_setActRotClockwise(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["actRotClockwise"]));
    }

    public buildJson(command: MonitoringMultiProcessing_setActRotClockwise, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("actRotClockwise", command.isActRotClockwise());
    }
}
MonitoringMultiProcessing_setActRotClockwiseDeSer["__class"] = "dtps.commands.MonitoringMultiProcessing_setActRotClockwiseDeSer";




import { MonitoringMultiProcessing_setActRotClockwise } from 'dtps/commands/MonitoringMultiProcessing_setActRotClockwise';

