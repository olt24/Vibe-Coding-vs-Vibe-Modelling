/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringHighBay_setActCantileverForwardDeSer extends CommandDeSer<MonitoringHighBay_setActCantileverForward> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringHighBay_setActCantileverForward | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringHighBay_setActCantileverForward(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["actCantileverForward"]));
    }

    public buildJson(command: MonitoringHighBay_setActCantileverForward, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("actCantileverForward", command.isActCantileverForward());
    }
}
MonitoringHighBay_setActCantileverForwardDeSer["__class"] = "dtps.commands.MonitoringHighBay_setActCantileverForwardDeSer";




import { MonitoringHighBay_setActCantileverForward } from 'dtps/commands/MonitoringHighBay_setActCantileverForward';

