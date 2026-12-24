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

export class ConveyorBeltSnapshot_setForward extends Command<void> {
    gemId: number;

    forward: boolean;

    public constructor(gemId: number, forward: boolean) {
        super("ftdt.commands.ConveyorBeltSnapshot_setForward");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.forward === undefined) { this.forward = null; }
        this.gemId = gemId;
        this.forward = forward;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_forward to " + this.forward + " on conveyorBeltSnapshot " + this.gemId, LogUtil.getLoggerName());
        const conveyorBeltSnapshotOpt: (ConveyorBeltSnapshot | null) = await FtdtManager.conveyorBeltSnapshotOpt(this.gemId);
        if ((conveyorBeltSnapshotOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(conveyorBeltSnapshotOpt).setForward$java_lang_Boolean$umlp_backendrte_common_NotificationScope(this.forward, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: ConveyorBeltSnapshotAccessPolicy = new ConveyorBeltSnapshotAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public isForward(): boolean {
        return this.forward;
    }
}
ConveyorBeltSnapshot_setForward["__class"] = "ftdt.commands.ConveyorBeltSnapshot_setForward";




import { FtdtManager } from 'ftdt/FtdtManager';


import { ConveyorBeltSnapshotAccessPolicy } from 'ftdt/ConveyorBeltSnapshotAccessPolicy';


import { ConveyorBeltSnapshot } from 'ftdt/ConveyorBeltSnapshot';

