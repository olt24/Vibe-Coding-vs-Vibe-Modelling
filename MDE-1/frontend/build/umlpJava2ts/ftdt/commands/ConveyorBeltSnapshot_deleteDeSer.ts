/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class ConveyorBeltSnapshot_deleteDeSer extends CommandDeSer<ConveyorBeltSnapshot_delete> {
    async fromJsonObject(jsonObject: any): Promise<(ConveyorBeltSnapshot_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new ConveyorBeltSnapshot_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: ConveyorBeltSnapshot_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
ConveyorBeltSnapshot_deleteDeSer["__class"] = "ftdt.commands.ConveyorBeltSnapshot_deleteDeSer";




import { ConveyorBeltSnapshot_delete } from 'ftdt/commands/ConveyorBeltSnapshot_delete';


import { ConveyorBeltSnapshotDeSer } from 'ftdt/ConveyorBeltSnapshotDeSer';


import { ConveyorBeltSnapshot } from 'ftdt/ConveyorBeltSnapshot';

