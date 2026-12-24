/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MultiProcessingSnapshot_createDeSer extends CommandDeSer<MultiProcessingSnapshot_create> {
    async fromJsonObject(jsonObject: any): Promise<(MultiProcessingSnapshot_create | null)> {
        const o: (MultiProcessingSnapshot | null) = await new MultiProcessingSnapshotDeSer().deserialize(/* getObjectMember */jsonObject["multiProcessingSnapshot"]);
        if ((o == null)){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MultiProcessingSnapshot_create(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(o)));
    }

    public async buildJson(command: MultiProcessingSnapshot_create, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.memberJson("multiProcessingSnapshot", (await new MultiProcessingSnapshotDeSer().serialize(command.getMultiProcessingSnapshot())));
    }
}
MultiProcessingSnapshot_createDeSer["__class"] = "ftdt.commands.MultiProcessingSnapshot_createDeSer";




import { MultiProcessingSnapshot_create } from 'ftdt/commands/MultiProcessingSnapshot_create';


import { MultiProcessingSnapshotDeSer } from 'ftdt/MultiProcessingSnapshotDeSer';


import { MultiProcessingSnapshot } from 'ftdt/MultiProcessingSnapshot';

