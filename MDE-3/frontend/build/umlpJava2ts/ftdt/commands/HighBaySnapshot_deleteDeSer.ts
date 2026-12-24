/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class HighBaySnapshot_deleteDeSer extends CommandDeSer<HighBaySnapshot_delete> {
    async fromJsonObject(jsonObject: any): Promise<(HighBaySnapshot_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new HighBaySnapshot_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: HighBaySnapshot_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
HighBaySnapshot_deleteDeSer["__class"] = "ftdt.commands.HighBaySnapshot_deleteDeSer";




import { HighBaySnapshot_delete } from 'ftdt/commands/HighBaySnapshot_delete';


import { HighBaySnapshotDeSer } from 'ftdt/HighBaySnapshotDeSer';


import { HighBaySnapshot } from 'ftdt/HighBaySnapshot';

