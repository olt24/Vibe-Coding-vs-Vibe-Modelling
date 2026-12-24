/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class ConveyorBeltSnapshot_createDeSer extends CommandDeSer<ConveyorBeltSnapshot_create> {
    async fromJsonObject(jsonObject: any): Promise<(ConveyorBeltSnapshot_create | null)> {
        const o: (ConveyorBeltSnapshot | null) = await new ConveyorBeltSnapshotDeSer().deserialize(/* getObjectMember */jsonObject["conveyorBeltSnapshot"]);
        if ((o == null)){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new ConveyorBeltSnapshot_create(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(o)));
    }

    public async buildJson(command: ConveyorBeltSnapshot_create, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.memberJson("conveyorBeltSnapshot", (await new ConveyorBeltSnapshotDeSer().serialize(command.getConveyorBeltSnapshot())));
    }
}
ConveyorBeltSnapshot_createDeSer["__class"] = "ftdt.commands.ConveyorBeltSnapshot_createDeSer";




import { ConveyorBeltSnapshot_create } from 'ftdt/commands/ConveyorBeltSnapshot_create';


import { ConveyorBeltSnapshotDeSer } from 'ftdt/ConveyorBeltSnapshotDeSer';


import { ConveyorBeltSnapshot } from 'ftdt/ConveyorBeltSnapshot';

