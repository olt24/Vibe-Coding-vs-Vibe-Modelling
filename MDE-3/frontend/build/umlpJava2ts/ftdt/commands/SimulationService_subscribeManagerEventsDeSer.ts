/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationService_subscribeManagerEventsDeSer extends CommandDeSer<SimulationService_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationService_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationService_subscribeManagerEvents());
    }

    public buildJson(command: SimulationService_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
SimulationService_subscribeManagerEventsDeSer["__class"] = "ftdt.commands.SimulationService_subscribeManagerEventsDeSer";




import { SimulationService_subscribeManagerEvents } from 'ftdt/commands/SimulationService_subscribeManagerEvents';

