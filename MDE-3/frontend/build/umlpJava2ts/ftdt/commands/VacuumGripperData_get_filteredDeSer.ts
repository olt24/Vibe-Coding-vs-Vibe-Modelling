/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class VacuumGripperData_get_filteredDeSer extends CommandDeSer<VacuumGripperData_get_filtered> {
    async fromJsonObject(jsonObject: any): Promise<(VacuumGripperData_get_filtered | null)> {
        if (/* hasStringMember */(typeof jsonObject["filter"] == "string")){
            return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new VacuumGripperData_get_filtered(/* getStringMember */jsonObject["filter"]));
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new VacuumGripperData_get_filtered());
    }

    public buildJson(command: VacuumGripperData_get_filtered, printer: JsonPrinter) {
        super.buildJson(command, printer);
        if ((command.getFilter() != null)){
            printer.member("filter", command.getFilter());
        }
    }
}
VacuumGripperData_get_filteredDeSer["__class"] = "ftdt.commands.VacuumGripperData_get_filteredDeSer";




import { VacuumGripperData_get_filtered } from 'ftdt/commands/VacuumGripperData_get_filtered';

