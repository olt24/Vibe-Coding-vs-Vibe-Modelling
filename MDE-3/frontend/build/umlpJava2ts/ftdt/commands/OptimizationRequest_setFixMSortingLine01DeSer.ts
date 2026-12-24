/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class OptimizationRequest_setFixMSortingLine01DeSer extends CommandDeSer<OptimizationRequest_setFixMSortingLine01> {
    async fromJsonObject(jsonObject: any): Promise<(OptimizationRequest_setFixMSortingLine01 | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new OptimizationRequest_setFixMSortingLine01(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["fixMSortingLine01"]));
    }

    public buildJson(command: OptimizationRequest_setFixMSortingLine01, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("fixMSortingLine01", command.isFixMSortingLine01());
    }
}
OptimizationRequest_setFixMSortingLine01DeSer["__class"] = "ftdt.commands.OptimizationRequest_setFixMSortingLine01DeSer";




import { OptimizationRequest_setFixMSortingLine01 } from 'ftdt/commands/OptimizationRequest_setFixMSortingLine01';

