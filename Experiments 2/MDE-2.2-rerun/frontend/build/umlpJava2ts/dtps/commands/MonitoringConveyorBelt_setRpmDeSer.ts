/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringConveyorBelt_setRpmDeSer extends CommandDeSer<MonitoringConveyorBelt_setRpm> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringConveyorBelt_setRpm | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringConveyorBelt_setRpm(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["rpm"]));
    }

    public buildJson(command: MonitoringConveyorBelt_setRpm, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("rpm", command.getRpm());
    }
}
MonitoringConveyorBelt_setRpmDeSer["__class"] = "dtps.commands.MonitoringConveyorBelt_setRpmDeSer";




import { MonitoringConveyorBelt_setRpm } from 'dtps/commands/MonitoringConveyorBelt_setRpm';

