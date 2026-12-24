/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class HighBayTwin_createDeSer extends CommandDeSer<HighBayTwin_create> {
    async fromJsonObject(jsonObject: any): Promise<(HighBayTwin_create | null)> {
        const o: (HighBayTwin | null) = await new HighBayTwinDeSer().deserialize(/* getObjectMember */jsonObject["highBayTwin"]);
        if ((o == null)){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new HighBayTwin_create(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(o)));
    }

    public async buildJson(command: HighBayTwin_create, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.memberJson("highBayTwin", (await new HighBayTwinDeSer().serialize(command.getHighBayTwin())));
    }
}
HighBayTwin_createDeSer["__class"] = "ftdt.commands.HighBayTwin_createDeSer";




import { HighBayTwin_create } from 'ftdt/commands/HighBayTwin_create';


import { HighBayTwinDeSer } from 'ftdt/HighBayTwinDeSer';


import { HighBayTwin } from 'ftdt/HighBayTwin';

