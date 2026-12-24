/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringSortingLine_createDeSer extends CommandDeSer<MonitoringSortingLine_create> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringSortingLine_create | null)> {
        const o: (MonitoringSortingLine | null) = await new MonitoringSortingLineDeSer().deserialize(/* getObjectMember */jsonObject["monitoringSortingLine"]);
        if ((o == null)){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringSortingLine_create(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(o)));
    }

    public async buildJson(command: MonitoringSortingLine_create, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.memberJson("monitoringSortingLine", (await new MonitoringSortingLineDeSer().serialize(command.getMonitoringSortingLine())));
    }
}
MonitoringSortingLine_createDeSer["__class"] = "dtps.commands.MonitoringSortingLine_createDeSer";




import { MonitoringSortingLine_create } from 'dtps/commands/MonitoringSortingLine_create';


import { MonitoringSortingLineDeSer } from 'dtps/MonitoringSortingLineDeSer';


import { MonitoringSortingLine } from 'dtps/MonitoringSortingLine';

