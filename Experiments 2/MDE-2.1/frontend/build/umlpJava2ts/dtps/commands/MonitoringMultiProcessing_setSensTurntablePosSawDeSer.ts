/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringMultiProcessing_setSensTurntablePosSawDeSer extends CommandDeSer<MonitoringMultiProcessing_setSensTurntablePosSaw> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringMultiProcessing_setSensTurntablePosSaw | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringMultiProcessing_setSensTurntablePosSaw(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["sensTurntablePosSaw"]));
    }

    public buildJson(command: MonitoringMultiProcessing_setSensTurntablePosSaw, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("sensTurntablePosSaw", command.isSensTurntablePosSaw());
    }
}
MonitoringMultiProcessing_setSensTurntablePosSawDeSer["__class"] = "dtps.commands.MonitoringMultiProcessing_setSensTurntablePosSawDeSer";




import { MonitoringMultiProcessing_setSensTurntablePosSaw } from 'dtps/commands/MonitoringMultiProcessing_setSensTurntablePosSaw';

