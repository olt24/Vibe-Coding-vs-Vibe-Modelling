/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringMultiProcessing_setConveyorForwardDeSer extends CommandDeSer<MonitoringMultiProcessing_setConveyorForward> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringMultiProcessing_setConveyorForward | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringMultiProcessing_setConveyorForward(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["conveyorForward"]));
    }

    public buildJson(command: MonitoringMultiProcessing_setConveyorForward, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("conveyorForward", command.isConveyorForward());
    }
}
MonitoringMultiProcessing_setConveyorForwardDeSer["__class"] = "dtps.commands.MonitoringMultiProcessing_setConveyorForwardDeSer";




import { MonitoringMultiProcessing_setConveyorForward } from 'dtps/commands/MonitoringMultiProcessing_setConveyorForward';

