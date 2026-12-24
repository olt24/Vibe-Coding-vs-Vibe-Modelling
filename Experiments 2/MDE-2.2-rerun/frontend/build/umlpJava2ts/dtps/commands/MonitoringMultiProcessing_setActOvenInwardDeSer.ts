/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringMultiProcessing_setActOvenInwardDeSer extends CommandDeSer<MonitoringMultiProcessing_setActOvenInward> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringMultiProcessing_setActOvenInward | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringMultiProcessing_setActOvenInward(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["actOvenInward"]));
    }

    public buildJson(command: MonitoringMultiProcessing_setActOvenInward, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("actOvenInward", command.isActOvenInward());
    }
}
MonitoringMultiProcessing_setActOvenInwardDeSer["__class"] = "dtps.commands.MonitoringMultiProcessing_setActOvenInwardDeSer";




import { MonitoringMultiProcessing_setActOvenInward } from 'dtps/commands/MonitoringMultiProcessing_setActOvenInward';

