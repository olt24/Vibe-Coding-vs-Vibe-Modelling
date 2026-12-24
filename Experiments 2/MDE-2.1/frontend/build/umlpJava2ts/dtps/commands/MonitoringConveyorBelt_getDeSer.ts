/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringConveyorBelt_getDeSer extends CommandDeSer<MonitoringConveyorBelt_get> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringConveyorBelt_get | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringConveyorBelt_get(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: MonitoringConveyorBelt_get, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
MonitoringConveyorBelt_getDeSer["__class"] = "dtps.commands.MonitoringConveyorBelt_getDeSer";




import { MonitoringConveyorBelt_get } from 'dtps/commands/MonitoringConveyorBelt_get';

