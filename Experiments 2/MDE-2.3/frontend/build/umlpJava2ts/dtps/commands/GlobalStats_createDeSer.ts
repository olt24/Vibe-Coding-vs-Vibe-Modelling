/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class GlobalStats_createDeSer extends CommandDeSer<GlobalStats_create> {
    async fromJsonObject(jsonObject: any): Promise<(GlobalStats_create | null)> {
        const o: (GlobalStats | null) = await new GlobalStatsDeSer().deserialize(/* getObjectMember */jsonObject["globalStats"]);
        if ((o == null)){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new GlobalStats_create(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(o)));
    }

    public async buildJson(command: GlobalStats_create, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.memberJson("globalStats", (await new GlobalStatsDeSer().serialize(command.getGlobalStats())));
    }
}
GlobalStats_createDeSer["__class"] = "dtps.commands.GlobalStats_createDeSer";




import { GlobalStats_create } from 'dtps/commands/GlobalStats_create';


import { GlobalStatsDeSer } from 'dtps/GlobalStatsDeSer';


import { GlobalStats } from 'dtps/GlobalStats';

