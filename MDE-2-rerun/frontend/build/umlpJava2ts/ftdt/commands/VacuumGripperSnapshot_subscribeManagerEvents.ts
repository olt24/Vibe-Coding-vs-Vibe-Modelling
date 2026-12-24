/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class VacuumGripperSnapshot_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("ftdt.commands.VacuumGripperSnapshot_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new VacuumGripperSnapshotFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: VacuumGripperSnapshotAccessPolicy = new VacuumGripperSnapshotAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
VacuumGripperSnapshot_subscribeManagerEvents["__class"] = "ftdt.commands.VacuumGripperSnapshot_subscribeManagerEvents";




import { VacuumGripperSnapshotFilter } from 'ftdt/commands/VacuumGripperSnapshotFilter';


import { VacuumGripperSnapshotAccessPolicy } from 'ftdt/VacuumGripperSnapshotAccessPolicy';

