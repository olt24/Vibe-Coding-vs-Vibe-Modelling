/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class VacuumGripperData_subscribeManagerEventsDeSer extends CommandDeSer<VacuumGripperData_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(VacuumGripperData_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new VacuumGripperData_subscribeManagerEvents());
    }

    public buildJson(command: VacuumGripperData_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
VacuumGripperData_subscribeManagerEventsDeSer["__class"] = "ftdt.commands.VacuumGripperData_subscribeManagerEventsDeSer";




import { VacuumGripperData_subscribeManagerEvents } from 'ftdt/commands/VacuumGripperData_subscribeManagerEvents';

