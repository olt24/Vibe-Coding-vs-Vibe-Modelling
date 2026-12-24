/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimConveyorBelt_subscribeManagerEventsDeSer extends CommandDeSer<SimConveyorBelt_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(SimConveyorBelt_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimConveyorBelt_subscribeManagerEvents());
    }

    public buildJson(command: SimConveyorBelt_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
SimConveyorBelt_subscribeManagerEventsDeSer["__class"] = "dtps.commands.SimConveyorBelt_subscribeManagerEventsDeSer";




import { SimConveyorBelt_subscribeManagerEvents } from 'dtps/commands/SimConveyorBelt_subscribeManagerEvents';

