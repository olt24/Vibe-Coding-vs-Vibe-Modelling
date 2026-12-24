/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SortingLineSnapshot_deleteDeSer extends CommandDeSer<SortingLineSnapshot_delete> {
    async fromJsonObject(jsonObject: any): Promise<(SortingLineSnapshot_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SortingLineSnapshot_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: SortingLineSnapshot_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
SortingLineSnapshot_deleteDeSer["__class"] = "ftdt.commands.SortingLineSnapshot_deleteDeSer";




import { SortingLineSnapshot_delete } from 'ftdt/commands/SortingLineSnapshot_delete';


import { SortingLineSnapshotDeSer } from 'ftdt/SortingLineSnapshotDeSer';


import { SortingLineSnapshot } from 'ftdt/SortingLineSnapshot';

