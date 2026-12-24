/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimConfig_createDeSer extends CommandDeSer<SimConfig_create> {
    async fromJsonObject(jsonObject: any): Promise<(SimConfig_create | null)> {
        const o: (SimConfig | null) = await new SimConfigDeSer().deserialize(/* getObjectMember */jsonObject["simConfig"]);
        if ((o == null)){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimConfig_create(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(o)));
    }

    public async buildJson(command: SimConfig_create, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.memberJson("simConfig", (await new SimConfigDeSer().serialize(command.getSimConfig())));
    }
}
SimConfig_createDeSer["__class"] = "dtps.commands.SimConfig_createDeSer";




import { SimConfig_create } from 'dtps/commands/SimConfig_create';


import { SimConfigDeSer } from 'dtps/SimConfigDeSer';


import { SimConfig } from 'dtps/SimConfig';

