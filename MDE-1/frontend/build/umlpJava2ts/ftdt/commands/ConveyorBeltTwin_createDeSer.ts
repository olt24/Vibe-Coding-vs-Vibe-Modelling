/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class ConveyorBeltTwin_createDeSer extends CommandDeSer<ConveyorBeltTwin_create> {
    async fromJsonObject(jsonObject: any): Promise<(ConveyorBeltTwin_create | null)> {
        const o: (ConveyorBeltTwin | null) = await new ConveyorBeltTwinDeSer().deserialize(/* getObjectMember */jsonObject["conveyorBeltTwin"]);
        if ((o == null)){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new ConveyorBeltTwin_create(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(o)));
    }

    public async buildJson(command: ConveyorBeltTwin_create, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.memberJson("conveyorBeltTwin", (await new ConveyorBeltTwinDeSer().serialize(command.getConveyorBeltTwin())));
    }
}
ConveyorBeltTwin_createDeSer["__class"] = "ftdt.commands.ConveyorBeltTwin_createDeSer";




import { ConveyorBeltTwin_create } from 'ftdt/commands/ConveyorBeltTwin_create';


import { ConveyorBeltTwinDeSer } from 'ftdt/ConveyorBeltTwinDeSer';


import { ConveyorBeltTwin } from 'ftdt/ConveyorBeltTwin';

