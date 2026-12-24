/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SortingLineTwin_deleteDeSer extends CommandDeSer<SortingLineTwin_delete> {
    async fromJsonObject(jsonObject: any): Promise<(SortingLineTwin_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SortingLineTwin_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: SortingLineTwin_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
SortingLineTwin_deleteDeSer["__class"] = "ftdt.commands.SortingLineTwin_deleteDeSer";




import { SortingLineTwin_delete } from 'ftdt/commands/SortingLineTwin_delete';


import { SortingLineTwinDeSer } from 'ftdt/SortingLineTwinDeSer';


import { SortingLineTwin } from 'ftdt/SortingLineTwin';

