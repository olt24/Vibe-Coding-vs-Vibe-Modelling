/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class NewestRunIdsDeSer extends CommandDeSer<NewestRunIds> {
    async fromJsonObject(jsonObject: any): Promise<(NewestRunIds | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new NewestRunIds(/* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["count"]));
    }

    public buildJson(command: NewestRunIds, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("count", command.getCount());
    }
}
NewestRunIdsDeSer["__class"] = "ftdt.commands.NewestRunIdsDeSer";




import { NewestRunIds } from 'ftdt/commands/NewestRunIds';

