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

export class VacuumGripperSnapshot_setHeight extends Command<void> {
    gemId: number;

    height: number;

    public constructor(gemId: number, height: number) {
        super("ftdt.commands.VacuumGripperSnapshot_setHeight");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.height === undefined) { this.height = null; }
        this.gemId = gemId;
        this.height = height;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_height to " + this.height + " on vacuumGripperSnapshot " + this.gemId, LogUtil.getLoggerName());
        const vacuumGripperSnapshotOpt: (VacuumGripperSnapshot | null) = await FtdtManager.vacuumGripperSnapshotOpt(this.gemId);
        if ((vacuumGripperSnapshotOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(vacuumGripperSnapshotOpt).setHeight$java_lang_Integer$umlp_backendrte_common_NotificationScope(this.height, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: VacuumGripperSnapshotAccessPolicy = new VacuumGripperSnapshotAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getHeight(): number {
        return this.height;
    }
}
VacuumGripperSnapshot_setHeight["__class"] = "ftdt.commands.VacuumGripperSnapshot_setHeight";




import { VacuumGripperSnapshotAccessPolicy } from 'ftdt/VacuumGripperSnapshotAccessPolicy';


import { VacuumGripperSnapshot } from 'ftdt/VacuumGripperSnapshot';


import { FtdtManager } from 'ftdt/FtdtManager';

