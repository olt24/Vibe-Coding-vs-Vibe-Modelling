/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimMachineResult_subscribeManagerEventsDeSer extends CommandDeSer<SimMachineResult_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(SimMachineResult_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimMachineResult_subscribeManagerEvents());
    }

    public buildJson(command: SimMachineResult_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
SimMachineResult_subscribeManagerEventsDeSer["__class"] = "dtps.commands.SimMachineResult_subscribeManagerEventsDeSer";




import { SimMachineResult_subscribeManagerEvents } from 'dtps/commands/SimMachineResult_subscribeManagerEvents';

