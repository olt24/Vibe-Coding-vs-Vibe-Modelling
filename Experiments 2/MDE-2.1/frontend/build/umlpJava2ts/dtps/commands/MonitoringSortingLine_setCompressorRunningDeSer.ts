/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringSortingLine_setCompressorRunningDeSer extends CommandDeSer<MonitoringSortingLine_setCompressorRunning> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringSortingLine_setCompressorRunning | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringSortingLine_setCompressorRunning(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["compressorRunning"]));
    }

    public buildJson(command: MonitoringSortingLine_setCompressorRunning, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("compressorRunning", command.isCompressorRunning());
    }
}
MonitoringSortingLine_setCompressorRunningDeSer["__class"] = "dtps.commands.MonitoringSortingLine_setCompressorRunningDeSer";




import { MonitoringSortingLine_setCompressorRunning } from 'dtps/commands/MonitoringSortingLine_setCompressorRunning';

