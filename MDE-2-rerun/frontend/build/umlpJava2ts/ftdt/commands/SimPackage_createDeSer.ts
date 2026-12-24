/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimPackage_createDeSer extends CommandDeSer<SimPackage_create> {
    async fromJsonObject(jsonObject: any): Promise<(SimPackage_create | null)> {
        const o: (SimPackage | null) = await new SimPackageDeSer().deserialize(/* getObjectMember */jsonObject["simPackage"]);
        if ((o == null)){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimPackage_create(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(o)));
    }

    public async buildJson(command: SimPackage_create, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.memberJson("simPackage", (await new SimPackageDeSer().serialize(command.getSimPackage())));
    }
}
SimPackage_createDeSer["__class"] = "ftdt.commands.SimPackage_createDeSer";




import { SimPackage_create } from 'ftdt/commands/SimPackage_create';


import { SimPackageDeSer } from 'ftdt/SimPackageDeSer';


import { SimPackage } from 'ftdt/SimPackage';

