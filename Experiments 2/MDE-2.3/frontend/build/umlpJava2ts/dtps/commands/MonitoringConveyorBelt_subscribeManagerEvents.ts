/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class MonitoringConveyorBelt_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("dtps.commands.MonitoringConveyorBelt_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new MonitoringConveyorBeltFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: MonitoringConveyorBeltAccessPolicy = new MonitoringConveyorBeltAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
MonitoringConveyorBelt_subscribeManagerEvents["__class"] = "dtps.commands.MonitoringConveyorBelt_subscribeManagerEvents";




import { MonitoringConveyorBeltFilter } from 'dtps/commands/MonitoringConveyorBeltFilter';


import { MonitoringConveyorBeltAccessPolicy } from 'dtps/MonitoringConveyorBeltAccessPolicy';

