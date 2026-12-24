/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SortingLineTwin_setEjectedToBranchDeSer extends CommandDeSer<SortingLineTwin_setEjectedToBranch> {
    async fromJsonObject(jsonObject: any): Promise<(SortingLineTwin_setEjectedToBranch | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SortingLineTwin_setEjectedToBranch(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* Enum.valueOf */<any>Branch[/* getValue *//* getAsJsonString *//* getMember */jsonObject["ejectedToBranch"]]));
    }

    public buildJson(command: SortingLineTwin_setEjectedToBranch, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("ejectedToBranch", /* Enum.name */Branch[command.getEjectedToBranch()]);
    }
}
SortingLineTwin_setEjectedToBranchDeSer["__class"] = "ftdt.commands.SortingLineTwin_setEjectedToBranchDeSer";




import { SortingLineTwin_setEjectedToBranch } from 'ftdt/commands/SortingLineTwin_setEjectedToBranch';


import { Branch } from 'ftdt/Branch';

