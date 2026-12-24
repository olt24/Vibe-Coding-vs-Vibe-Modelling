/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringVacuumGripper_createDeSer extends CommandDeSer<MonitoringVacuumGripper_create> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringVacuumGripper_create | null)> {
        const o: (MonitoringVacuumGripper | null) = await new MonitoringVacuumGripperDeSer().deserialize(/* getObjectMember */jsonObject["monitoringVacuumGripper"]);
        if ((o == null)){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringVacuumGripper_create(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(o)));
    }

    public async buildJson(command: MonitoringVacuumGripper_create, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.memberJson("monitoringVacuumGripper", (await new MonitoringVacuumGripperDeSer().serialize(command.getMonitoringVacuumGripper())));
    }
}
MonitoringVacuumGripper_createDeSer["__class"] = "dtps.commands.MonitoringVacuumGripper_createDeSer";




import { MonitoringVacuumGripper_create } from 'dtps/commands/MonitoringVacuumGripper_create';


import { MonitoringVacuumGripperDeSer } from 'dtps/MonitoringVacuumGripperDeSer';


import { MonitoringVacuumGripper } from 'dtps/MonitoringVacuumGripper';

