/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimHighBay_createDeSer extends CommandDeSer<SimHighBay_create> {
    async fromJsonObject(jsonObject: any): Promise<(SimHighBay_create | null)> {
        const o: (SimHighBay | null) = await new SimHighBayDeSer().deserialize(/* getObjectMember */jsonObject["simHighBay"]);
        if ((o == null)){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimHighBay_create(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(o)));
    }

    public async buildJson(command: SimHighBay_create, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.memberJson("simHighBay", (await new SimHighBayDeSer().serialize(command.getSimHighBay())));
    }
}
SimHighBay_createDeSer["__class"] = "dtps.commands.SimHighBay_createDeSer";




import { SimHighBay_create } from 'dtps/commands/SimHighBay_create';


import { SimHighBayDeSer } from 'dtps/SimHighBayDeSer';


import { SimHighBay } from 'dtps/SimHighBay';

