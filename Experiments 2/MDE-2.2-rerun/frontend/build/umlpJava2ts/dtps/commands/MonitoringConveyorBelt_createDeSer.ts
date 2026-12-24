/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringConveyorBelt_createDeSer extends CommandDeSer<MonitoringConveyorBelt_create> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringConveyorBelt_create | null)> {
        const o: (MonitoringConveyorBelt | null) = await new MonitoringConveyorBeltDeSer().deserialize(/* getObjectMember */jsonObject["monitoringConveyorBelt"]);
        if ((o == null)){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringConveyorBelt_create(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(o)));
    }

    public async buildJson(command: MonitoringConveyorBelt_create, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.memberJson("monitoringConveyorBelt", (await new MonitoringConveyorBeltDeSer().serialize(command.getMonitoringConveyorBelt())));
    }
}
MonitoringConveyorBelt_createDeSer["__class"] = "dtps.commands.MonitoringConveyorBelt_createDeSer";




import { MonitoringConveyorBelt_create } from 'dtps/commands/MonitoringConveyorBelt_create';


import { MonitoringConveyorBeltDeSer } from 'dtps/MonitoringConveyorBeltDeSer';


import { MonitoringConveyorBelt } from 'dtps/MonitoringConveyorBelt';

