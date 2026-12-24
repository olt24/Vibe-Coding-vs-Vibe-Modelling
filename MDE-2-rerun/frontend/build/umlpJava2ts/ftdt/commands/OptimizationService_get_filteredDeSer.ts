/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class OptimizationService_get_filteredDeSer extends CommandDeSer<OptimizationService_get_filtered> {
    async fromJsonObject(jsonObject: any): Promise<(OptimizationService_get_filtered | null)> {
        if (/* hasStringMember */(typeof jsonObject["filter"] == "string")){
            return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new OptimizationService_get_filtered(/* getStringMember */jsonObject["filter"]));
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new OptimizationService_get_filtered());
    }

    public buildJson(command: OptimizationService_get_filtered, printer: JsonPrinter) {
        super.buildJson(command, printer);
        if ((command.getFilter() != null)){
            printer.member("filter", command.getFilter());
        }
    }
}
OptimizationService_get_filteredDeSer["__class"] = "ftdt.commands.OptimizationService_get_filteredDeSer";




import { OptimizationService_get_filtered } from 'ftdt/commands/OptimizationService_get_filtered';

