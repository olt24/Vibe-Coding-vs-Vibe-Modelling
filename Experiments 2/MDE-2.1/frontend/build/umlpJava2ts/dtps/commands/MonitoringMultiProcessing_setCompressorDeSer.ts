/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringMultiProcessing_setCompressorDeSer extends CommandDeSer<MonitoringMultiProcessing_setCompressor> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringMultiProcessing_setCompressor | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringMultiProcessing_setCompressor(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["compressor"]));
    }

    public buildJson(command: MonitoringMultiProcessing_setCompressor, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("compressor", command.isCompressor());
    }
}
MonitoringMultiProcessing_setCompressorDeSer["__class"] = "dtps.commands.MonitoringMultiProcessing_setCompressorDeSer";




import { MonitoringMultiProcessing_setCompressor } from 'dtps/commands/MonitoringMultiProcessing_setCompressor';

