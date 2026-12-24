/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringHighBay_setActUpDeSer extends CommandDeSer<MonitoringHighBay_setActUp> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringHighBay_setActUp | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringHighBay_setActUp(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["actUp"]));
    }

    public buildJson(command: MonitoringHighBay_setActUp, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("actUp", command.isActUp());
    }
}
MonitoringHighBay_setActUpDeSer["__class"] = "dtps.commands.MonitoringHighBay_setActUpDeSer";




import { MonitoringHighBay_setActUp } from 'dtps/commands/MonitoringHighBay_setActUp';

