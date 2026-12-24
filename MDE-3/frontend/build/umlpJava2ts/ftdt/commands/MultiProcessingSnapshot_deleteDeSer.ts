/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MultiProcessingSnapshot_deleteDeSer extends CommandDeSer<MultiProcessingSnapshot_delete> {
    async fromJsonObject(jsonObject: any): Promise<(MultiProcessingSnapshot_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MultiProcessingSnapshot_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: MultiProcessingSnapshot_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
MultiProcessingSnapshot_deleteDeSer["__class"] = "ftdt.commands.MultiProcessingSnapshot_deleteDeSer";




import { MultiProcessingSnapshot_delete } from 'ftdt/commands/MultiProcessingSnapshot_delete';


import { MultiProcessingSnapshotDeSer } from 'ftdt/MultiProcessingSnapshotDeSer';


import { MultiProcessingSnapshot } from 'ftdt/MultiProcessingSnapshot';

