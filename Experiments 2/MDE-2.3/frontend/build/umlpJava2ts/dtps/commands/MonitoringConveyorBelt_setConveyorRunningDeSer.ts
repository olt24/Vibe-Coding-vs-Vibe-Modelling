/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringConveyorBelt_setConveyorRunningDeSer extends CommandDeSer<MonitoringConveyorBelt_setConveyorRunning> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringConveyorBelt_setConveyorRunning | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringConveyorBelt_setConveyorRunning(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["conveyorRunning"]));
    }

    public buildJson(command: MonitoringConveyorBelt_setConveyorRunning, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("conveyorRunning", command.isConveyorRunning());
    }
}
MonitoringConveyorBelt_setConveyorRunningDeSer["__class"] = "dtps.commands.MonitoringConveyorBelt_setConveyorRunningDeSer";




import { MonitoringConveyorBelt_setConveyorRunning } from 'dtps/commands/MonitoringConveyorBelt_setConveyorRunning';

