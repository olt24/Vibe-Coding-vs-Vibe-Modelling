/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SortingLineSnapshot_setEjectedToBranchDeSer extends CommandDeSer<SortingLineSnapshot_setEjectedToBranch> {
    async fromJsonObject(jsonObject: any): Promise<(SortingLineSnapshot_setEjectedToBranch | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SortingLineSnapshot_setEjectedToBranch(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* Enum.valueOf */<any>Branch[/* getValue *//* getAsJsonString *//* getMember */jsonObject["ejectedToBranch"]]));
    }

    public buildJson(command: SortingLineSnapshot_setEjectedToBranch, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("ejectedToBranch", /* Enum.name */Branch[command.getEjectedToBranch()]);
    }
}
SortingLineSnapshot_setEjectedToBranchDeSer["__class"] = "ftdt.commands.SortingLineSnapshot_setEjectedToBranchDeSer";




import { SortingLineSnapshot_setEjectedToBranch } from 'ftdt/commands/SortingLineSnapshot_setEjectedToBranch';


import { Branch } from 'ftdt/Branch';

