/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class MonitoringVacuumGripper_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("dtps.commands.MonitoringVacuumGripper_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new MonitoringVacuumGripperFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: MonitoringVacuumGripperAccessPolicy = new MonitoringVacuumGripperAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
MonitoringVacuumGripper_subscribeManagerEvents["__class"] = "dtps.commands.MonitoringVacuumGripper_subscribeManagerEvents";




import { MonitoringVacuumGripperFilter } from 'dtps/commands/MonitoringVacuumGripperFilter';


import { MonitoringVacuumGripperAccessPolicy } from 'dtps/MonitoringVacuumGripperAccessPolicy';

