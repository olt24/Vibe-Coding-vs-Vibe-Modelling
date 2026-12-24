/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class OptimizationRequest_setFixMHighBay01DeSer extends CommandDeSer<OptimizationRequest_setFixMHighBay01> {
    async fromJsonObject(jsonObject: any): Promise<(OptimizationRequest_setFixMHighBay01 | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new OptimizationRequest_setFixMHighBay01(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["fixMHighBay01"]));
    }

    public buildJson(command: OptimizationRequest_setFixMHighBay01, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("fixMHighBay01", command.isFixMHighBay01());
    }
}
OptimizationRequest_setFixMHighBay01DeSer["__class"] = "ftdt.commands.OptimizationRequest_setFixMHighBay01DeSer";




import { OptimizationRequest_setFixMHighBay01 } from 'ftdt/commands/OptimizationRequest_setFixMHighBay01';

