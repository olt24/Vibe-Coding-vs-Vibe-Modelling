/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringConveyorBelt_setForwardDeSer extends CommandDeSer<MonitoringConveyorBelt_setForward> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringConveyorBelt_setForward | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringConveyorBelt_setForward(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["forward"]));
    }

    public buildJson(command: MonitoringConveyorBelt_setForward, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("forward", command.isForward());
    }
}
MonitoringConveyorBelt_setForwardDeSer["__class"] = "dtps.commands.MonitoringConveyorBelt_setForwardDeSer";




import { MonitoringConveyorBelt_setForward } from 'dtps/commands/MonitoringConveyorBelt_setForward';

