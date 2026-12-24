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

export class MultiProcessingSnapshot_setTurntablePosVacuum extends Command<void> {
    gemId: number;

    turntablePosVacuum: boolean;

    public constructor(gemId: number, turntablePosVacuum: boolean) {
        super("ftdt.commands.MultiProcessingSnapshot_setTurntablePosVacuum");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.turntablePosVacuum === undefined) { this.turntablePosVacuum = null; }
        this.gemId = gemId;
        this.turntablePosVacuum = turntablePosVacuum;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_turntablePosVacuum to " + this.turntablePosVacuum + " on multiProcessingSnapshot " + this.gemId, LogUtil.getLoggerName());
        const multiProcessingSnapshotOpt: (MultiProcessingSnapshot | null) = await FtdtManager.multiProcessingSnapshotOpt(this.gemId);
        if ((multiProcessingSnapshotOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(multiProcessingSnapshotOpt).setTurntablePosVacuum$java_lang_Boolean$umlp_backendrte_common_NotificationScope(this.turntablePosVacuum, NotificationScope.LOCAL);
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

    public isTurntablePosVacuum(): boolean {
        return this.turntablePosVacuum;
    }
}
MultiProcessingSnapshot_setTurntablePosVacuum["__class"] = "ftdt.commands.MultiProcessingSnapshot_setTurntablePosVacuum";




import { MultiProcessingSnapshotAccessPolicy } from 'ftdt/MultiProcessingSnapshotAccessPolicy';


import { MultiProcessingSnapshot } from 'ftdt/MultiProcessingSnapshot';


import { FtdtManager } from 'ftdt/FtdtManager';

