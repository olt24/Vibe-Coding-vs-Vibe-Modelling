/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class MachineResult_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("ftdt.commands.MachineResult_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new MachineResultFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: MachineResultAccessPolicy = new MachineResultAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
MachineResult_subscribeManagerEvents["__class"] = "ftdt.commands.MachineResult_subscribeManagerEvents";




import { MachineResultFilter } from 'ftdt/commands/MachineResultFilter';


import { MachineResultAccessPolicy } from 'ftdt/MachineResultAccessPolicy';

