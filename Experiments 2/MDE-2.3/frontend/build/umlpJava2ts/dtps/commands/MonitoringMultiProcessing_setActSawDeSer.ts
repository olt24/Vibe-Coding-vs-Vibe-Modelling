/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringMultiProcessing_setActSawDeSer extends CommandDeSer<MonitoringMultiProcessing_setActSaw> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringMultiProcessing_setActSaw | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringMultiProcessing_setActSaw(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["actSaw"]));
    }

    public buildJson(command: MonitoringMultiProcessing_setActSaw, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("actSaw", command.isActSaw());
    }
}
MonitoringMultiProcessing_setActSawDeSer["__class"] = "dtps.commands.MonitoringMultiProcessing_setActSawDeSer";




import { MonitoringMultiProcessing_setActSaw } from 'dtps/commands/MonitoringMultiProcessing_setActSaw';

