/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MultiProcessingTwin_deleteDeSer extends CommandDeSer<MultiProcessingTwin_delete> {
    async fromJsonObject(jsonObject: any): Promise<(MultiProcessingTwin_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MultiProcessingTwin_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: MultiProcessingTwin_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
MultiProcessingTwin_deleteDeSer["__class"] = "ftdt.commands.MultiProcessingTwin_deleteDeSer";




import { MultiProcessingTwin_delete } from 'ftdt/commands/MultiProcessingTwin_delete';


import { MultiProcessingTwinDeSer } from 'ftdt/MultiProcessingTwinDeSer';


import { MultiProcessingTwin } from 'ftdt/MultiProcessingTwin';

