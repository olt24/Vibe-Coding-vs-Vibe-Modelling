/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SortingLineTwin_setColorPresentDeSer extends CommandDeSer<SortingLineTwin_setColorPresent> {
    async fromJsonObject(jsonObject: any): Promise<(SortingLineTwin_setColorPresent | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SortingLineTwin_setColorPresent(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* Enum.valueOf */<any>Colour[/* getValue *//* getAsJsonString *//* getMember */jsonObject["colorPresent"]]));
    }

    public buildJson(command: SortingLineTwin_setColorPresent, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("colorPresent", /* Enum.name */Colour[command.getColorPresent()]);
    }
}
SortingLineTwin_setColorPresentDeSer["__class"] = "ftdt.commands.SortingLineTwin_setColorPresentDeSer";




import { SortingLineTwin_setColorPresent } from 'ftdt/commands/SortingLineTwin_setColorPresent';


import { Colour } from 'ftdt/Colour';

