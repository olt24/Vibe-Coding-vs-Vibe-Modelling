/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringMultiProcessing_createDeSer extends CommandDeSer<MonitoringMultiProcessing_create> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringMultiProcessing_create | null)> {
        const o: (MonitoringMultiProcessing | null) = await new MonitoringMultiProcessingDeSer().deserialize(/* getObjectMember */jsonObject["monitoringMultiProcessing"]);
        if ((o == null)){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringMultiProcessing_create(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(o)));
    }

    public async buildJson(command: MonitoringMultiProcessing_create, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.memberJson("monitoringMultiProcessing", (await new MonitoringMultiProcessingDeSer().serialize(command.getMonitoringMultiProcessing())));
    }
}
MonitoringMultiProcessing_createDeSer["__class"] = "dtps.commands.MonitoringMultiProcessing_createDeSer";




import { MonitoringMultiProcessing_create } from 'dtps/commands/MonitoringMultiProcessing_create';


import { MonitoringMultiProcessingDeSer } from 'dtps/MonitoringMultiProcessingDeSer';


import { MonitoringMultiProcessing } from 'dtps/MonitoringMultiProcessing';

