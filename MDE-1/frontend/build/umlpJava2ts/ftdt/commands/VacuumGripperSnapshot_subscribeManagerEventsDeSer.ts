/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class VacuumGripperSnapshot_subscribeManagerEventsDeSer extends CommandDeSer<VacuumGripperSnapshot_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(VacuumGripperSnapshot_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new VacuumGripperSnapshot_subscribeManagerEvents());
    }

    public buildJson(command: VacuumGripperSnapshot_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
VacuumGripperSnapshot_subscribeManagerEventsDeSer["__class"] = "ftdt.commands.VacuumGripperSnapshot_subscribeManagerEventsDeSer";




import { VacuumGripperSnapshot_subscribeManagerEvents } from 'ftdt/commands/VacuumGripperSnapshot_subscribeManagerEvents';

