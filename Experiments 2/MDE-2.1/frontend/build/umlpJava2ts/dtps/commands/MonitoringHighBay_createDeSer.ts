/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringHighBay_createDeSer extends CommandDeSer<MonitoringHighBay_create> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringHighBay_create | null)> {
        const o: (MonitoringHighBay | null) = await new MonitoringHighBayDeSer().deserialize(/* getObjectMember */jsonObject["monitoringHighBay"]);
        if ((o == null)){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringHighBay_create(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(o)));
    }

    public async buildJson(command: MonitoringHighBay_create, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.memberJson("monitoringHighBay", (await new MonitoringHighBayDeSer().serialize(command.getMonitoringHighBay())));
    }
}
MonitoringHighBay_createDeSer["__class"] = "dtps.commands.MonitoringHighBay_createDeSer";




import { MonitoringHighBay_create } from 'dtps/commands/MonitoringHighBay_create';


import { MonitoringHighBayDeSer } from 'dtps/MonitoringHighBayDeSer';


import { MonitoringHighBay } from 'dtps/MonitoringHighBay';

