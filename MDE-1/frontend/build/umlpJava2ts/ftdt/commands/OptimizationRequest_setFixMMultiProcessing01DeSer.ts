/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class OptimizationRequest_setFixMMultiProcessing01DeSer extends CommandDeSer<OptimizationRequest_setFixMMultiProcessing01> {
    async fromJsonObject(jsonObject: any): Promise<(OptimizationRequest_setFixMMultiProcessing01 | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new OptimizationRequest_setFixMMultiProcessing01(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["fixMMultiProcessing01"]));
    }

    public buildJson(command: OptimizationRequest_setFixMMultiProcessing01, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("fixMMultiProcessing01", command.isFixMMultiProcessing01());
    }
}
OptimizationRequest_setFixMMultiProcessing01DeSer["__class"] = "ftdt.commands.OptimizationRequest_setFixMMultiProcessing01DeSer";




import { OptimizationRequest_setFixMMultiProcessing01 } from 'ftdt/commands/OptimizationRequest_setFixMMultiProcessing01';

