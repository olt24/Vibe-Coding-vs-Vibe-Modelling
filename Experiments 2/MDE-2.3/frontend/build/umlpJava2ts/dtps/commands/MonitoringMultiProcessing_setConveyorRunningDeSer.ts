/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringMultiProcessing_setConveyorRunningDeSer extends CommandDeSer<MonitoringMultiProcessing_setConveyorRunning> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringMultiProcessing_setConveyorRunning | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringMultiProcessing_setConveyorRunning(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["conveyorRunning"]));
    }

    public buildJson(command: MonitoringMultiProcessing_setConveyorRunning, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("conveyorRunning", command.isConveyorRunning());
    }
}
MonitoringMultiProcessing_setConveyorRunningDeSer["__class"] = "dtps.commands.MonitoringMultiProcessing_setConveyorRunningDeSer";




import { MonitoringMultiProcessing_setConveyorRunning } from 'dtps/commands/MonitoringMultiProcessing_setConveyorRunning';

