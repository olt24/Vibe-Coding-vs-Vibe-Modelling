/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringConveyorBelt_setTemperatureDeSer extends CommandDeSer<MonitoringConveyorBelt_setTemperature> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringConveyorBelt_setTemperature | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringConveyorBelt_setTemperature(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsDouble *//* getAsJsonNumber *//* getMember */jsonObject["temperature"]));
    }

    public buildJson(command: MonitoringConveyorBelt_setTemperature, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("temperature", command.getTemperature());
    }
}
MonitoringConveyorBelt_setTemperatureDeSer["__class"] = "dtps.commands.MonitoringConveyorBelt_setTemperatureDeSer";




import { MonitoringConveyorBelt_setTemperature } from 'dtps/commands/MonitoringConveyorBelt_setTemperature';

