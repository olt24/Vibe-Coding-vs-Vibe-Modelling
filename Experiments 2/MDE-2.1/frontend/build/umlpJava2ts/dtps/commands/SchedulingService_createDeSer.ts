/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SchedulingService_createDeSer extends CommandDeSer<SchedulingService_create> {
    async fromJsonObject(jsonObject: any): Promise<(SchedulingService_create | null)> {
        const o: (SchedulingService | null) = await new SchedulingServiceDeSer().deserialize(/* getObjectMember */jsonObject["schedulingService"]);
        if ((o == null)){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SchedulingService_create(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(o)));
    }

    public async buildJson(command: SchedulingService_create, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.memberJson("schedulingService", (await new SchedulingServiceDeSer().serialize(command.getSchedulingService())));
    }
}
SchedulingService_createDeSer["__class"] = "dtps.commands.SchedulingService_createDeSer";




import { SchedulingService_create } from 'dtps/commands/SchedulingService_create';


import { SchedulingServiceDeSer } from 'dtps/SchedulingServiceDeSer';


import { SchedulingService } from 'dtps/SchedulingService';

