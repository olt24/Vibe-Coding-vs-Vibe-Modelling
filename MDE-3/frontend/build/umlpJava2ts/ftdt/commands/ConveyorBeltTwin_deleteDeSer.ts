/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class ConveyorBeltTwin_deleteDeSer extends CommandDeSer<ConveyorBeltTwin_delete> {
    async fromJsonObject(jsonObject: any): Promise<(ConveyorBeltTwin_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new ConveyorBeltTwin_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: ConveyorBeltTwin_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
ConveyorBeltTwin_deleteDeSer["__class"] = "ftdt.commands.ConveyorBeltTwin_deleteDeSer";




import { ConveyorBeltTwin_delete } from 'ftdt/commands/ConveyorBeltTwin_delete';


import { ConveyorBeltTwinDeSer } from 'ftdt/ConveyorBeltTwinDeSer';


import { ConveyorBeltTwin } from 'ftdt/ConveyorBeltTwin';

