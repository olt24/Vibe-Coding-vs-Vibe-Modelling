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

export class MultiProcessingSnapshot_create extends Command<void> {
    multiProcessingSnapshot: MultiProcessingSnapshot;

    public constructor(multiProcessingSnapshot: MultiProcessingSnapshot) {
        super("ftdt.commands.MultiProcessingSnapshot_create");
        if (this.multiProcessingSnapshot === undefined) { this.multiProcessingSnapshot = null; }
        this.multiProcessingSnapshot = multiProcessingSnapshot;
    }

    public async doAction(): Promise<StatusResult> {
        await FtdtManager.addWithScopeMultiProcessingSnapshot(this.multiProcessingSnapshot, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: MultiProcessingSnapshotAccessPolicy = new MultiProcessingSnapshotAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.multiProcessingSnapshot.getGemId()];
    }

    public getMultiProcessingSnapshot(): MultiProcessingSnapshot {
        return this.multiProcessingSnapshot;
    }
}
MultiProcessingSnapshot_create["__class"] = "ftdt.commands.MultiProcessingSnapshot_create";




import { MultiProcessingSnapshotAccessPolicy } from 'ftdt/MultiProcessingSnapshotAccessPolicy';


import { MultiProcessingSnapshot } from 'ftdt/MultiProcessingSnapshot';


import { FtdtManager } from 'ftdt/FtdtManager';

