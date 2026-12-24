/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class HighBayTwin_setHorizontalDeSer extends CommandDeSer<HighBayTwin_setHorizontal> {
    async fromJsonObject(jsonObject: any): Promise<(HighBayTwin_setHorizontal | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new HighBayTwin_setHorizontal(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["horizontal"]));
    }

    public buildJson(command: HighBayTwin_setHorizontal, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("horizontal", command.getHorizontal());
    }
}
HighBayTwin_setHorizontalDeSer["__class"] = "ftdt.commands.HighBayTwin_setHorizontalDeSer";




import { HighBayTwin_setHorizontal } from 'ftdt/commands/HighBayTwin_setHorizontal';

