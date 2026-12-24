/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SortingLineSnapshot_createDeSer extends CommandDeSer<SortingLineSnapshot_create> {
    async fromJsonObject(jsonObject: any): Promise<(SortingLineSnapshot_create | null)> {
        const o: (SortingLineSnapshot | null) = await new SortingLineSnapshotDeSer().deserialize(/* getObjectMember */jsonObject["sortingLineSnapshot"]);
        if ((o == null)){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SortingLineSnapshot_create(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(o)));
    }

    public async buildJson(command: SortingLineSnapshot_create, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.memberJson("sortingLineSnapshot", (await new SortingLineSnapshotDeSer().serialize(command.getSortingLineSnapshot())));
    }
}
SortingLineSnapshot_createDeSer["__class"] = "ftdt.commands.SortingLineSnapshot_createDeSer";




import { SortingLineSnapshot_create } from 'ftdt/commands/SortingLineSnapshot_create';


import { SortingLineSnapshotDeSer } from 'ftdt/SortingLineSnapshotDeSer';


import { SortingLineSnapshot } from 'ftdt/SortingLineSnapshot';

