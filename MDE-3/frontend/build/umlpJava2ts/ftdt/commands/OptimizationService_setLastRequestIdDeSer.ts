/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class OptimizationService_setLastRequestIdDeSer extends CommandDeSer<OptimizationService_setLastRequestId> {
    async fromJsonObject(jsonObject: any): Promise<(OptimizationService_setLastRequestId | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new OptimizationService_setLastRequestId(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["lastRequestId"]));
    }

    public buildJson(command: OptimizationService_setLastRequestId, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("lastRequestId", command.getLastRequestId());
    }
}
OptimizationService_setLastRequestIdDeSer["__class"] = "ftdt.commands.OptimizationService_setLastRequestIdDeSer";




import { OptimizationService_setLastRequestId } from 'ftdt/commands/OptimizationService_setLastRequestId';

