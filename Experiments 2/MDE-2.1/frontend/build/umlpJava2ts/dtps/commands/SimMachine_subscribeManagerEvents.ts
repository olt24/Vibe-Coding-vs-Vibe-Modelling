/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class SimMachine_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("dtps.commands.SimMachine_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new SimMachineFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimMachineAccessPolicy = new SimMachineAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
SimMachine_subscribeManagerEvents["__class"] = "dtps.commands.SimMachine_subscribeManagerEvents";




import { SimMachineFilter } from 'dtps/commands/SimMachineFilter';


import { SimMachineAccessPolicy } from 'dtps/SimMachineAccessPolicy';

