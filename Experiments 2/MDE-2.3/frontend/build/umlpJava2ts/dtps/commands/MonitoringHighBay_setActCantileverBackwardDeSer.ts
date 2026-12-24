/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringHighBay_setActCantileverBackwardDeSer extends CommandDeSer<MonitoringHighBay_setActCantileverBackward> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringHighBay_setActCantileverBackward | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringHighBay_setActCantileverBackward(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["actCantileverBackward"]));
    }

    public buildJson(command: MonitoringHighBay_setActCantileverBackward, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("actCantileverBackward", command.isActCantileverBackward());
    }
}
MonitoringHighBay_setActCantileverBackwardDeSer["__class"] = "dtps.commands.MonitoringHighBay_setActCantileverBackwardDeSer";




import { MonitoringHighBay_setActCantileverBackward } from 'dtps/commands/MonitoringHighBay_setActCantileverBackward';

