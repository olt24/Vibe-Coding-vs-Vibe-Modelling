/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class Suggestion_createDeSer extends CommandDeSer<Suggestion_create> {
    async fromJsonObject(jsonObject: any): Promise<(Suggestion_create | null)> {
        const o: (Suggestion | null) = await new SuggestionDeSer().deserialize(/* getObjectMember */jsonObject["suggestion"]);
        if ((o == null)){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new Suggestion_create(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(o)));
    }

    public async buildJson(command: Suggestion_create, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.memberJson("suggestion", (await new SuggestionDeSer().serialize(command.getSuggestion())));
    }
}
Suggestion_createDeSer["__class"] = "ftdt.commands.Suggestion_createDeSer";




import { Suggestion_create } from 'ftdt/commands/Suggestion_create';


import { SuggestionDeSer } from 'ftdt/SuggestionDeSer';


import { Suggestion } from 'ftdt/Suggestion';

