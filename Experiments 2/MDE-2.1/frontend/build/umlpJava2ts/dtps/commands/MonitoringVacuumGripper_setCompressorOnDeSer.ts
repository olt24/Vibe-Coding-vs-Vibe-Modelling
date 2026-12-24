/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringVacuumGripper_setCompressorOnDeSer extends CommandDeSer<MonitoringVacuumGripper_setCompressorOn> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringVacuumGripper_setCompressorOn | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringVacuumGripper_setCompressorOn(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["compressorOn"]));
    }

    public buildJson(command: MonitoringVacuumGripper_setCompressorOn, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("compressorOn", command.isCompressorOn());
    }
}
MonitoringVacuumGripper_setCompressorOnDeSer["__class"] = "dtps.commands.MonitoringVacuumGripper_setCompressorOnDeSer";




import { MonitoringVacuumGripper_setCompressorOn } from 'dtps/commands/MonitoringVacuumGripper_setCompressorOn';

