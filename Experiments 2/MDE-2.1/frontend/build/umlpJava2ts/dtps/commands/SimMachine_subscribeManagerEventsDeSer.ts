/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimMachine_subscribeManagerEventsDeSer extends CommandDeSer<SimMachine_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(SimMachine_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimMachine_subscribeManagerEvents());
    }

    public buildJson(command: SimMachine_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
SimMachine_subscribeManagerEventsDeSer["__class"] = "dtps.commands.SimMachine_subscribeManagerEventsDeSer";




import { SimMachine_subscribeManagerEvents } from 'dtps/commands/SimMachine_subscribeManagerEvents';

