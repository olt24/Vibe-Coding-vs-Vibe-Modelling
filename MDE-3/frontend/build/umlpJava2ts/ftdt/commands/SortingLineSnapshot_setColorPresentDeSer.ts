/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SortingLineSnapshot_setColorPresentDeSer extends CommandDeSer<SortingLineSnapshot_setColorPresent> {
    async fromJsonObject(jsonObject: any): Promise<(SortingLineSnapshot_setColorPresent | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SortingLineSnapshot_setColorPresent(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* Enum.valueOf */<any>Colour[/* getValue *//* getAsJsonString *//* getMember */jsonObject["colorPresent"]]));
    }

    public buildJson(command: SortingLineSnapshot_setColorPresent, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("colorPresent", /* Enum.name */Colour[command.getColorPresent()]);
    }
}
SortingLineSnapshot_setColorPresentDeSer["__class"] = "ftdt.commands.SortingLineSnapshot_setColorPresentDeSer";




import { SortingLineSnapshot_setColorPresent } from 'ftdt/commands/SortingLineSnapshot_setColorPresent';


import { Colour } from 'ftdt/Colour';

