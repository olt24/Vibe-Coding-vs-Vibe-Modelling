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

export class HighBaySnapshot_create extends Command<void> {
    highBaySnapshot: HighBaySnapshot;

    public constructor(highBaySnapshot: HighBaySnapshot) {
        super("ftdt.commands.HighBaySnapshot_create");
        if (this.highBaySnapshot === undefined) { this.highBaySnapshot = null; }
        this.highBaySnapshot = highBaySnapshot;
    }

    public async doAction(): Promise<StatusResult> {
        await FtdtManager.addWithScopeHighBaySnapshot(this.highBaySnapshot, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: HighBaySnapshotAccessPolicy = new HighBaySnapshotAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.highBaySnapshot.getGemId()];
    }

    public getHighBaySnapshot(): HighBaySnapshot {
        return this.highBaySnapshot;
    }
}
HighBaySnapshot_create["__class"] = "ftdt.commands.HighBaySnapshot_create";




import { HighBaySnapshotAccessPolicy } from 'ftdt/HighBaySnapshotAccessPolicy';


import { HighBaySnapshot } from 'ftdt/HighBaySnapshot';


import { FtdtManager } from 'ftdt/FtdtManager';

