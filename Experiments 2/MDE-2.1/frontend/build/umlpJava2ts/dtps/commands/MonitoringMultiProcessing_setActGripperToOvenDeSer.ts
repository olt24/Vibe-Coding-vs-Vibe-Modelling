/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringMultiProcessing_setActGripperToOvenDeSer extends CommandDeSer<MonitoringMultiProcessing_setActGripperToOven> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringMultiProcessing_setActGripperToOven | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringMultiProcessing_setActGripperToOven(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["actGripperToOven"]));
    }

    public buildJson(command: MonitoringMultiProcessing_setActGripperToOven, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("actGripperToOven", command.isActGripperToOven());
    }
}
MonitoringMultiProcessing_setActGripperToOvenDeSer["__class"] = "dtps.commands.MonitoringMultiProcessing_setActGripperToOvenDeSer";




import { MonitoringMultiProcessing_setActGripperToOven } from 'dtps/commands/MonitoringMultiProcessing_setActGripperToOven';

