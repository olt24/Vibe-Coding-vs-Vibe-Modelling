/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringMultiProcessing_setOvenLightDeSer extends CommandDeSer<MonitoringMultiProcessing_setOvenLight> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringMultiProcessing_setOvenLight | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringMultiProcessing_setOvenLight(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["ovenLight"]));
    }

    public buildJson(command: MonitoringMultiProcessing_setOvenLight, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("ovenLight", command.isOvenLight());
    }
}
MonitoringMultiProcessing_setOvenLightDeSer["__class"] = "dtps.commands.MonitoringMultiProcessing_setOvenLightDeSer";




import { MonitoringMultiProcessing_setOvenLight } from 'dtps/commands/MonitoringMultiProcessing_setOvenLight';

