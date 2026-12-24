/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class Simulation_subscribeManagerEventsDeSer extends CommandDeSer<Simulation_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(Simulation_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new Simulation_subscribeManagerEvents());
    }

    public buildJson(command: Simulation_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
Simulation_subscribeManagerEventsDeSer["__class"] = "dtps.commands.Simulation_subscribeManagerEventsDeSer";




import { Simulation_subscribeManagerEvents } from 'dtps/commands/Simulation_subscribeManagerEvents';

