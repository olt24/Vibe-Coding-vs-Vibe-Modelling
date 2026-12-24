/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringSortingLine_setActRedEjectorDeSer extends CommandDeSer<MonitoringSortingLine_setActRedEjector> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringSortingLine_setActRedEjector | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringSortingLine_setActRedEjector(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["actRedEjector"]));
    }

    public buildJson(command: MonitoringSortingLine_setActRedEjector, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("actRedEjector", command.isActRedEjector());
    }
}
MonitoringSortingLine_setActRedEjectorDeSer["__class"] = "dtps.commands.MonitoringSortingLine_setActRedEjectorDeSer";




import { MonitoringSortingLine_setActRedEjector } from 'dtps/commands/MonitoringSortingLine_setActRedEjector';

