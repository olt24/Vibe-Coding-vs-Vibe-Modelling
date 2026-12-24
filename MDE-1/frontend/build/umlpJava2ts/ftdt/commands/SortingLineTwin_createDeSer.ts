/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SortingLineTwin_createDeSer extends CommandDeSer<SortingLineTwin_create> {
    async fromJsonObject(jsonObject: any): Promise<(SortingLineTwin_create | null)> {
        const o: (SortingLineTwin | null) = await new SortingLineTwinDeSer().deserialize(/* getObjectMember */jsonObject["sortingLineTwin"]);
        if ((o == null)){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SortingLineTwin_create(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(o)));
    }

    public async buildJson(command: SortingLineTwin_create, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.memberJson("sortingLineTwin", (await new SortingLineTwinDeSer().serialize(command.getSortingLineTwin())));
    }
}
SortingLineTwin_createDeSer["__class"] = "ftdt.commands.SortingLineTwin_createDeSer";




import { SortingLineTwin_create } from 'ftdt/commands/SortingLineTwin_create';


import { SortingLineTwinDeSer } from 'ftdt/SortingLineTwinDeSer';


import { SortingLineTwin } from 'ftdt/SortingLineTwin';

