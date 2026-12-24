/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringMultiProcessing_setRpmDeSer extends CommandDeSer<MonitoringMultiProcessing_setRpm> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringMultiProcessing_setRpm | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringMultiProcessing_setRpm(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["rpm"]));
    }

    public buildJson(command: MonitoringMultiProcessing_setRpm, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("rpm", command.getRpm());
    }
}
MonitoringMultiProcessing_setRpmDeSer["__class"] = "dtps.commands.MonitoringMultiProcessing_setRpmDeSer";




import { MonitoringMultiProcessing_setRpm } from 'dtps/commands/MonitoringMultiProcessing_setRpm';

