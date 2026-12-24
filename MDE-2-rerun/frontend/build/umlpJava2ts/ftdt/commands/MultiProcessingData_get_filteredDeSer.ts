/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MultiProcessingData_get_filteredDeSer extends CommandDeSer<MultiProcessingData_get_filtered> {
    async fromJsonObject(jsonObject: any): Promise<(MultiProcessingData_get_filtered | null)> {
        if (/* hasStringMember */(typeof jsonObject["filter"] == "string")){
            return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MultiProcessingData_get_filtered(/* getStringMember */jsonObject["filter"]));
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MultiProcessingData_get_filtered());
    }

    public buildJson(command: MultiProcessingData_get_filtered, printer: JsonPrinter) {
        super.buildJson(command, printer);
        if ((command.getFilter() != null)){
            printer.member("filter", command.getFilter());
        }
    }
}
MultiProcessingData_get_filteredDeSer["__class"] = "ftdt.commands.MultiProcessingData_get_filteredDeSer";




import { MultiProcessingData_get_filtered } from 'ftdt/commands/MultiProcessingData_get_filtered';

