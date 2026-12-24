/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimPackage_setColourDeSer extends CommandDeSer<SimPackage_setColour> {
    async fromJsonObject(jsonObject: any): Promise<(SimPackage_setColour | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimPackage_setColour(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* Enum.valueOf */<any>Colour[/* getValue *//* getAsJsonString *//* getMember */jsonObject["colour"]]));
    }

    public buildJson(command: SimPackage_setColour, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("colour", /* Enum.name */Colour[command.getColour()]);
    }
}
SimPackage_setColourDeSer["__class"] = "ftdt.commands.SimPackage_setColourDeSer";




import { SimPackage_setColour } from 'ftdt/commands/SimPackage_setColour';


import { Colour } from 'ftdt/Colour';

