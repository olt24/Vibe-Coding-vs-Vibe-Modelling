/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MachineData_subscribeManagerEventsDeSer extends CommandDeSer<MachineData_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(MachineData_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MachineData_subscribeManagerEvents());
    }

    public buildJson(command: MachineData_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
MachineData_subscribeManagerEventsDeSer["__class"] = "ftdt.commands.MachineData_subscribeManagerEventsDeSer";




import { MachineData_subscribeManagerEvents } from 'ftdt/commands/MachineData_subscribeManagerEvents';

