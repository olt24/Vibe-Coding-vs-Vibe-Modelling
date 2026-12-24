/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringConveyorBelt_setMqttTopicDeSer extends CommandDeSer<MonitoringConveyorBelt_setMqttTopic> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringConveyorBelt_setMqttTopic | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringConveyorBelt_setMqttTopic(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["mqttTopic"]));
    }

    public buildJson(command: MonitoringConveyorBelt_setMqttTopic, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("mqttTopic", command.getMqttTopic());
    }
}
MonitoringConveyorBelt_setMqttTopicDeSer["__class"] = "dtps.commands.MonitoringConveyorBelt_setMqttTopicDeSer";




import { MonitoringConveyorBelt_setMqttTopic } from 'dtps/commands/MonitoringConveyorBelt_setMqttTopic';

