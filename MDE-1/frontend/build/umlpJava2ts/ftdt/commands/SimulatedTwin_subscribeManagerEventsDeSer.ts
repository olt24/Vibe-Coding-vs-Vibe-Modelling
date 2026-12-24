/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulatedTwin_subscribeManagerEventsDeSer extends CommandDeSer<SimulatedTwin_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(SimulatedTwin_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulatedTwin_subscribeManagerEvents());
    }

    public buildJson(command: SimulatedTwin_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
SimulatedTwin_subscribeManagerEventsDeSer["__class"] = "ftdt.commands.SimulatedTwin_subscribeManagerEventsDeSer";




import { SimulatedTwin_subscribeManagerEvents } from 'ftdt/commands/SimulatedTwin_subscribeManagerEvents';

