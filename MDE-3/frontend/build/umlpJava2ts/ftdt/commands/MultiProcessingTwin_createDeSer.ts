/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MultiProcessingTwin_createDeSer extends CommandDeSer<MultiProcessingTwin_create> {
    async fromJsonObject(jsonObject: any): Promise<(MultiProcessingTwin_create | null)> {
        const o: (MultiProcessingTwin | null) = await new MultiProcessingTwinDeSer().deserialize(/* getObjectMember */jsonObject["multiProcessingTwin"]);
        if ((o == null)){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MultiProcessingTwin_create(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(o)));
    }

    public async buildJson(command: MultiProcessingTwin_create, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.memberJson("multiProcessingTwin", (await new MultiProcessingTwinDeSer().serialize(command.getMultiProcessingTwin())));
    }
}
MultiProcessingTwin_createDeSer["__class"] = "ftdt.commands.MultiProcessingTwin_createDeSer";




import { MultiProcessingTwin_create } from 'ftdt/commands/MultiProcessingTwin_create';


import { MultiProcessingTwinDeSer } from 'ftdt/MultiProcessingTwinDeSer';


import { MultiProcessingTwin } from 'ftdt/MultiProcessingTwin';

