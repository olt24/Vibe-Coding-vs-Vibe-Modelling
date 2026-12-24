/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';
import { ValidationResult } from '@umlp/commonj2ts';
import { GeneralErrorCollector } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { LogUtil } from '@umlp/commonj2ts';

export class MultiProcessingSnapshot_setGripperPosition extends Command<void> {
    gemId: number;

    gripperPosition: GripperPosition;

    public constructor(gemId: number, gripperPosition: GripperPosition) {
        super("ftdt.commands.MultiProcessingSnapshot_setGripperPosition");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.gripperPosition === undefined) { this.gripperPosition = null; }
        this.gemId = gemId;
        this.gripperPosition = gripperPosition;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_gripperPosition to " + this.gripperPosition + " on multiProcessingSnapshot " + this.gemId, LogUtil.getLoggerName());
        const multiProcessingSnapshotOpt: (MultiProcessingSnapshot | null) = await FtdtManager.multiProcessingSnapshotOpt(this.gemId);
        if ((multiProcessingSnapshotOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(multiProcessingSnapshotOpt).setGripperPosition$ftdt_GripperPosition$umlp_backendrte_common_NotificationScope(this.gripperPosition, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: MultiProcessingSnapshotAccessPolicy = new MultiProcessingSnapshotAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getGripperPosition(): GripperPosition {
        return this.gripperPosition;
    }
}
MultiProcessingSnapshot_setGripperPosition["__class"] = "ftdt.commands.MultiProcessingSnapshot_setGripperPosition";




import { MultiProcessingSnapshotAccessPolicy } from 'ftdt/MultiProcessingSnapshotAccessPolicy';


import { MultiProcessingSnapshot } from 'ftdt/MultiProcessingSnapshot';


import { GripperPosition } from 'ftdt/GripperPosition';


import { FtdtManager } from 'ftdt/FtdtManager';

