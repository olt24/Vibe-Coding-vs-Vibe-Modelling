/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class OptimizationService_createDeSer extends CommandDeSer<OptimizationService_create> {
    async fromJsonObject(jsonObject: any): Promise<(OptimizationService_create | null)> {
        const o: (OptimizationService | null) = await new OptimizationServiceDeSer().deserialize(/* getObjectMember */jsonObject["optimizationService"]);
        if ((o == null)){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new OptimizationService_create(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(o)));
    }

    public async buildJson(command: OptimizationService_create, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.memberJson("optimizationService", (await new OptimizationServiceDeSer().serialize(command.getOptimizationService())));
    }
}
OptimizationService_createDeSer["__class"] = "ftdt.commands.OptimizationService_createDeSer";




import { OptimizationService_create } from 'ftdt/commands/OptimizationService_create';


import { OptimizationServiceDeSer } from 'ftdt/OptimizationServiceDeSer';


import { OptimizationService } from 'ftdt/OptimizationService';

