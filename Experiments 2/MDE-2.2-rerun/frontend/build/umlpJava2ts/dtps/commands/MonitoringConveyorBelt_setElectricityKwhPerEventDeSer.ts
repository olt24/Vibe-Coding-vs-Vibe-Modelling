/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringConveyorBelt_setElectricityKwhPerEventDeSer extends CommandDeSer<MonitoringConveyorBelt_setElectricityKwhPerEvent> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringConveyorBelt_setElectricityKwhPerEvent | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringConveyorBelt_setElectricityKwhPerEvent(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["electricityKwhPerEvent"]));
    }

    public buildJson(command: MonitoringConveyorBelt_setElectricityKwhPerEvent, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("electricityKwhPerEvent", command.getElectricityKwhPerEvent());
    }
}
MonitoringConveyorBelt_setElectricityKwhPerEventDeSer["__class"] = "dtps.commands.MonitoringConveyorBelt_setElectricityKwhPerEventDeSer";




import { MonitoringConveyorBelt_setElectricityKwhPerEvent } from 'dtps/commands/MonitoringConveyorBelt_setElectricityKwhPerEvent';

