/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class VacuumGripperTwin_subscribeManagerEventsDeSer extends CommandDeSer<VacuumGripperTwin_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(VacuumGripperTwin_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new VacuumGripperTwin_subscribeManagerEvents());
    }

    public buildJson(command: VacuumGripperTwin_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
VacuumGripperTwin_subscribeManagerEventsDeSer["__class"] = "ftdt.commands.VacuumGripperTwin_subscribeManagerEventsDeSer";




import { VacuumGripperTwin_subscribeManagerEvents } from 'ftdt/commands/VacuumGripperTwin_subscribeManagerEvents';

