/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringSortingLine_setElectricityKwhPerEventDeSer extends CommandDeSer<MonitoringSortingLine_setElectricityKwhPerEvent> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringSortingLine_setElectricityKwhPerEvent | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringSortingLine_setElectricityKwhPerEvent(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["electricityKwhPerEvent"]));
    }

    public buildJson(command: MonitoringSortingLine_setElectricityKwhPerEvent, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("electricityKwhPerEvent", command.getElectricityKwhPerEvent());
    }
}
MonitoringSortingLine_setElectricityKwhPerEventDeSer["__class"] = "dtps.commands.MonitoringSortingLine_setElectricityKwhPerEventDeSer";




import { MonitoringSortingLine_setElectricityKwhPerEvent } from 'dtps/commands/MonitoringSortingLine_setElectricityKwhPerEvent';

