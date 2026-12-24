/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringVacuumGripper_setMqttTopicDeSer extends CommandDeSer<MonitoringVacuumGripper_setMqttTopic> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringVacuumGripper_setMqttTopic | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringVacuumGripper_setMqttTopic(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["mqttTopic"]));
    }

    public buildJson(command: MonitoringVacuumGripper_setMqttTopic, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("mqttTopic", command.getMqttTopic());
    }
}
MonitoringVacuumGripper_setMqttTopicDeSer["__class"] = "dtps.commands.MonitoringVacuumGripper_setMqttTopicDeSer";




import { MonitoringVacuumGripper_setMqttTopic } from 'dtps/commands/MonitoringVacuumGripper_setMqttTopic';

