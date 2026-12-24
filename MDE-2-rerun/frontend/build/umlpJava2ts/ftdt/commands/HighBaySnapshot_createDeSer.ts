/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class HighBaySnapshot_createDeSer extends CommandDeSer<HighBaySnapshot_create> {
    async fromJsonObject(jsonObject: any): Promise<(HighBaySnapshot_create | null)> {
        const o: (HighBaySnapshot | null) = await new HighBaySnapshotDeSer().deserialize(/* getObjectMember */jsonObject["highBaySnapshot"]);
        if ((o == null)){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new HighBaySnapshot_create(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(o)));
    }

    public async buildJson(command: HighBaySnapshot_create, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.memberJson("highBaySnapshot", (await new HighBaySnapshotDeSer().serialize(command.getHighBaySnapshot())));
    }
}
HighBaySnapshot_createDeSer["__class"] = "ftdt.commands.HighBaySnapshot_createDeSer";




import { HighBaySnapshot_create } from 'ftdt/commands/HighBaySnapshot_create';


import { HighBaySnapshotDeSer } from 'ftdt/HighBaySnapshotDeSer';


import { HighBaySnapshot } from 'ftdt/HighBaySnapshot';

