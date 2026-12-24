/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';
import { ValidationResult } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { ValidationMessage } from '@umlp/commonj2ts';
import { ValidationStatus } from '@umlp/commonj2ts';

export class SortingLineSnapshot_create extends Command<void> {
    sortingLineSnapshot: SortingLineSnapshot;

    public constructor(sortingLineSnapshot: SortingLineSnapshot) {
        super("ftdt.commands.SortingLineSnapshot_create");
        if (this.sortingLineSnapshot === undefined) { this.sortingLineSnapshot = null; }
        this.sortingLineSnapshot = sortingLineSnapshot;
    }

    public async doAction(): Promise<StatusResult> {
        await FtdtManager.addWithScopeSortingLineSnapshot(this.sortingLineSnapshot, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SortingLineSnapshotAccessPolicy = new SortingLineSnapshotAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.sortingLineSnapshot.getGemId()];
    }

    public getSortingLineSnapshot(): SortingLineSnapshot {
        return this.sortingLineSnapshot;
    }
}
SortingLineSnapshot_create["__class"] = "ftdt.commands.SortingLineSnapshot_create";




import { SortingLineSnapshotAccessPolicy } from 'ftdt/SortingLineSnapshotAccessPolicy';


import { SortingLineSnapshot } from 'ftdt/SortingLineSnapshot';


import { FtdtManager } from 'ftdt/FtdtManager';

