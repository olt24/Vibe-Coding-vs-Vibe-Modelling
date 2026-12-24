/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class MachineData_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("ftdt.commands.MachineData_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new MachineDataFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: MachineDataAccessPolicy = new MachineDataAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
MachineData_subscribeManagerEvents["__class"] = "ftdt.commands.MachineData_subscribeManagerEvents";




import { MachineDataFilter } from 'ftdt/commands/MachineDataFilter';


import { MachineDataAccessPolicy } from 'ftdt/MachineDataAccessPolicy';

