/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringMultiProcessing_setMqttTopicDeSer extends CommandDeSer<MonitoringMultiProcessing_setMqttTopic> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringMultiProcessing_setMqttTopic | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringMultiProcessing_setMqttTopic(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["mqttTopic"]));
    }

    public buildJson(command: MonitoringMultiProcessing_setMqttTopic, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("mqttTopic", command.getMqttTopic());
    }
}
MonitoringMultiProcessing_setMqttTopicDeSer["__class"] = "dtps.commands.MonitoringMultiProcessing_setMqttTopicDeSer";




import { MonitoringMultiProcessing_setMqttTopic } from 'dtps/commands/MonitoringMultiProcessing_setMqttTopic';

