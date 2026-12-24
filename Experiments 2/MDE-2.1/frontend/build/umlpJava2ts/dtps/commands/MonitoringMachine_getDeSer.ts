/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringMachine_getDeSer extends CommandDeSer<MonitoringMachine_get> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringMachine_get | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringMachine_get(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: MonitoringMachine_get, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
MonitoringMachine_getDeSer["__class"] = "dtps.commands.MonitoringMachine_getDeSer";




import { MonitoringMachine_get } from 'dtps/commands/MonitoringMachine_get';

