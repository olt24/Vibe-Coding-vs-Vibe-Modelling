/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationParameters_subscribeManagerEventsDeSer extends CommandDeSer<SimulationParameters_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationParameters_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationParameters_subscribeManagerEvents());
    }

    public buildJson(command: SimulationParameters_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
SimulationParameters_subscribeManagerEventsDeSer["__class"] = "ftdt.commands.SimulationParameters_subscribeManagerEventsDeSer";




import { SimulationParameters_subscribeManagerEvents } from 'ftdt/commands/SimulationParameters_subscribeManagerEvents';

