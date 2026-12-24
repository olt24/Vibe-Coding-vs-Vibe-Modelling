/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class OptimizationService_deleteDeSer extends CommandDeSer<OptimizationService_delete> {
    async fromJsonObject(jsonObject: any): Promise<(OptimizationService_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new OptimizationService_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: OptimizationService_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
OptimizationService_deleteDeSer["__class"] = "ftdt.commands.OptimizationService_deleteDeSer";




import { OptimizationService_delete } from 'ftdt/commands/OptimizationService_delete';


import { OptimizationServiceDeSer } from 'ftdt/OptimizationServiceDeSer';


import { OptimizationService } from 'ftdt/OptimizationService';

