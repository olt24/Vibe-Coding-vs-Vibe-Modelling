/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class HighBayTwin_deleteDeSer extends CommandDeSer<HighBayTwin_delete> {
    async fromJsonObject(jsonObject: any): Promise<(HighBayTwin_delete | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new HighBayTwin_delete(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"]));
    }

    public buildJson(command: HighBayTwin_delete, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
    }
}
HighBayTwin_deleteDeSer["__class"] = "ftdt.commands.HighBayTwin_deleteDeSer";




import { HighBayTwin_delete } from 'ftdt/commands/HighBayTwin_delete';


import { HighBayTwinDeSer } from 'ftdt/HighBayTwinDeSer';


import { HighBayTwin } from 'ftdt/HighBayTwin';

