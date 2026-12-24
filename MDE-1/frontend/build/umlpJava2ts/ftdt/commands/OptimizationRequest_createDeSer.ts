/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class OptimizationRequest_createDeSer extends CommandDeSer<OptimizationRequest_create> {
    async fromJsonObject(jsonObject: any): Promise<(OptimizationRequest_create | null)> {
        const o: (OptimizationRequest | null) = await new OptimizationRequestDeSer().deserialize(/* getObjectMember */jsonObject["optimizationRequest"]);
        if ((o == null)){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new OptimizationRequest_create(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(o)));
    }

    public async buildJson(command: OptimizationRequest_create, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.memberJson("optimizationRequest", (await new OptimizationRequestDeSer().serialize(command.getOptimizationRequest())));
    }
}
OptimizationRequest_createDeSer["__class"] = "ftdt.commands.OptimizationRequest_createDeSer";




import { OptimizationRequest_create } from 'ftdt/commands/OptimizationRequest_create';


import { OptimizationRequestDeSer } from 'ftdt/OptimizationRequestDeSer';


import { OptimizationRequest } from 'ftdt/OptimizationRequest';

