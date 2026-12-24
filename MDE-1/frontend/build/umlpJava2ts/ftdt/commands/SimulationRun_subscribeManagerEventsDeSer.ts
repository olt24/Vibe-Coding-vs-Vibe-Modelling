/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationRun_subscribeManagerEventsDeSer extends CommandDeSer<SimulationRun_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationRun_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationRun_subscribeManagerEvents());
    }

    public buildJson(command: SimulationRun_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
SimulationRun_subscribeManagerEventsDeSer["__class"] = "ftdt.commands.SimulationRun_subscribeManagerEventsDeSer";




import { SimulationRun_subscribeManagerEvents } from 'ftdt/commands/SimulationRun_subscribeManagerEvents';

