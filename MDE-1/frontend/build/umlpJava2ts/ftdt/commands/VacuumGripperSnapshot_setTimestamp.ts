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

export class VacuumGripperSnapshot_setTimestamp extends Command<void> {
    gemId: number;

    timestamp: Date;

    public constructor(gemId: number, timestamp: Date) {
        super("ftdt.commands.VacuumGripperSnapshot_setTimestamp");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.timestamp === undefined) { this.timestamp = null; }
        this.gemId = gemId;
        this.timestamp = timestamp;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_timestamp to " + this.timestamp + " on vacuumGripperSnapshot " + this.gemId, LogUtil.getLoggerName());
        const vacuumGripperSnapshotOpt: (VacuumGripperSnapshot | null) = await FtdtManager.vacuumGripperSnapshotOpt(this.gemId);
        if ((vacuumGripperSnapshotOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(vacuumGripperSnapshotOpt).setTimestamp$java_time_LocalDateTime$umlp_backendrte_common_NotificationScope(this.timestamp, NotificationScope.LOCAL);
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

    public getTimestamp(): Date {
        return this.timestamp;
    }
}
VacuumGripperSnapshot_setTimestamp["__class"] = "ftdt.commands.VacuumGripperSnapshot_setTimestamp";




import { VacuumGripperSnapshotAccessPolicy } from 'ftdt/VacuumGripperSnapshotAccessPolicy';


import { VacuumGripperSnapshot } from 'ftdt/VacuumGripperSnapshot';


import { FtdtManager } from 'ftdt/FtdtManager';

