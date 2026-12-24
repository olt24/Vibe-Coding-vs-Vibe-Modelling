/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class SimVacuumGripper_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("dtps.commands.SimVacuumGripper_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new SimVacuumGripperFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimVacuumGripperAccessPolicy = new SimVacuumGripperAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
SimVacuumGripper_subscribeManagerEvents["__class"] = "dtps.commands.SimVacuumGripper_subscribeManagerEvents";




import { SimVacuumGripperFilter } from 'dtps/commands/SimVacuumGripperFilter';


import { SimVacuumGripperAccessPolicy } from 'dtps/SimVacuumGripperAccessPolicy';

