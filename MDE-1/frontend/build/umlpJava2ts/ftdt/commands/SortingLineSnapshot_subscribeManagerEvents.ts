/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class SortingLineSnapshot_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("ftdt.commands.SortingLineSnapshot_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new SortingLineSnapshotFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SortingLineSnapshotAccessPolicy = new SortingLineSnapshotAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
SortingLineSnapshot_subscribeManagerEvents["__class"] = "ftdt.commands.SortingLineSnapshot_subscribeManagerEvents";




import { SortingLineSnapshotFilter } from 'ftdt/commands/SortingLineSnapshotFilter';


import { SortingLineSnapshotAccessPolicy } from 'ftdt/SortingLineSnapshotAccessPolicy';

