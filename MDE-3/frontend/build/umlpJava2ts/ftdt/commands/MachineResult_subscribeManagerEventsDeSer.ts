/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MachineResult_subscribeManagerEventsDeSer extends CommandDeSer<MachineResult_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(MachineResult_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MachineResult_subscribeManagerEvents());
    }

    public buildJson(command: MachineResult_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
MachineResult_subscribeManagerEventsDeSer["__class"] = "ftdt.commands.MachineResult_subscribeManagerEventsDeSer";




import { MachineResult_subscribeManagerEvents } from 'ftdt/commands/MachineResult_subscribeManagerEvents';

