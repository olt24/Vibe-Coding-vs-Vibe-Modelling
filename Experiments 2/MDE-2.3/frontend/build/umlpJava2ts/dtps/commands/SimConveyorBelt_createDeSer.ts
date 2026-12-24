/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimConveyorBelt_createDeSer extends CommandDeSer<SimConveyorBelt_create> {
    async fromJsonObject(jsonObject: any): Promise<(SimConveyorBelt_create | null)> {
        const o: (SimConveyorBelt | null) = await new SimConveyorBeltDeSer().deserialize(/* getObjectMember */jsonObject["simConveyorBelt"]);
        if ((o == null)){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimConveyorBelt_create(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(o)));
    }

    public async buildJson(command: SimConveyorBelt_create, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.memberJson("simConveyorBelt", (await new SimConveyorBeltDeSer().serialize(command.getSimConveyorBelt())));
    }
}
SimConveyorBelt_createDeSer["__class"] = "dtps.commands.SimConveyorBelt_createDeSer";




import { SimConveyorBelt_create } from 'dtps/commands/SimConveyorBelt_create';


import { SimConveyorBeltDeSer } from 'dtps/SimConveyorBeltDeSer';


import { SimConveyorBelt } from 'dtps/SimConveyorBelt';

