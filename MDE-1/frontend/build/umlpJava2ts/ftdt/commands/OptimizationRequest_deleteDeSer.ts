/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class OptimizationRequest_deleteDeSer extends CommandDeSer<OptimizationRequest_delete> {
    async fromJsonObject(jsonObject: any): Promise<(OptimizationRequest_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new OptimizationRequest_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: OptimizationRequest_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
OptimizationRequest_deleteDeSer["__class"] = "ftdt.commands.OptimizationRequest_deleteDeSer";




import { OptimizationRequest_delete } from 'ftdt/commands/OptimizationRequest_delete';


import { OptimizationRequestDeSer } from 'ftdt/OptimizationRequestDeSer';


import { OptimizationRequest } from 'ftdt/OptimizationRequest';

