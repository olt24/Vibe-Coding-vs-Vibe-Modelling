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

export class ConveyorBeltSnapshot_create extends Command<void> {
    conveyorBeltSnapshot: ConveyorBeltSnapshot;

    public constructor(conveyorBeltSnapshot: ConveyorBeltSnapshot) {
        super("ftdt.commands.ConveyorBeltSnapshot_create");
        if (this.conveyorBeltSnapshot === undefined) { this.conveyorBeltSnapshot = null; }
        this.conveyorBeltSnapshot = conveyorBeltSnapshot;
    }

    public async doAction(): Promise<StatusResult> {
        await FtdtManager.addWithScopeConveyorBeltSnapshot(this.conveyorBeltSnapshot, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: ConveyorBeltSnapshotAccessPolicy = new ConveyorBeltSnapshotAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.conveyorBeltSnapshot.getGemId()];
    }

    public getConveyorBeltSnapshot(): ConveyorBeltSnapshot {
        return this.conveyorBeltSnapshot;
    }
}
ConveyorBeltSnapshot_create["__class"] = "ftdt.commands.ConveyorBeltSnapshot_create";




import { FtdtManager } from 'ftdt/FtdtManager';


import { ConveyorBeltSnapshotAccessPolicy } from 'ftdt/ConveyorBeltSnapshotAccessPolicy';


import { ConveyorBeltSnapshot } from 'ftdt/ConveyorBeltSnapshot';

