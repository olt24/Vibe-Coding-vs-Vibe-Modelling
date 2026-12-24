/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimMultiProcessing_createDeSer extends CommandDeSer<SimMultiProcessing_create> {
    async fromJsonObject(jsonObject: any): Promise<(SimMultiProcessing_create | null)> {
        const o: (SimMultiProcessing | null) = await new SimMultiProcessingDeSer().deserialize(/* getObjectMember */jsonObject["simMultiProcessing"]);
        if ((o == null)){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimMultiProcessing_create(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(o)));
    }

    public async buildJson(command: SimMultiProcessing_create, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.memberJson("simMultiProcessing", (await new SimMultiProcessingDeSer().serialize(command.getSimMultiProcessing())));
    }
}
SimMultiProcessing_createDeSer["__class"] = "dtps.commands.SimMultiProcessing_createDeSer";




import { SimMultiProcessing_create } from 'dtps/commands/SimMultiProcessing_create';


import { SimMultiProcessingDeSer } from 'dtps/SimMultiProcessingDeSer';


import { SimMultiProcessing } from 'dtps/SimMultiProcessing';

