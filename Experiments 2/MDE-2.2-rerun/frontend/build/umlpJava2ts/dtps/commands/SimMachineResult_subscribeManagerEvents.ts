/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class SimMachineResult_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("dtps.commands.SimMachineResult_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new SimMachineResultFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimMachineResultAccessPolicy = new SimMachineResultAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
SimMachineResult_subscribeManagerEvents["__class"] = "dtps.commands.SimMachineResult_subscribeManagerEvents";




import { SimMachineResultFilter } from 'dtps/commands/SimMachineResultFilter';


import { SimMachineResultAccessPolicy } from 'dtps/SimMachineResultAccessPolicy';

