/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';
import { ValidationResult } from '@umlp/commonj2ts';
import { GeneralErrorCollector } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { LogUtil } from '@umlp/commonj2ts';

export class SortingLineSnapshot_setMachineName extends Command<void> {
    gemId: number;

    machineName: string;

    public constructor(gemId: number, machineName: string) {
        super("ftdt.commands.SortingLineSnapshot_setMachineName");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.machineName === undefined) { this.machineName = null; }
        this.gemId = gemId;
        this.machineName = machineName;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_machineName to " + this.machineName + " on sortingLineSnapshot " + this.gemId, LogUtil.getLoggerName());
        const sortingLineSnapshotOpt: (SortingLineSnapshot | null) = await FtdtManager.sortingLineSnapshotOpt(this.gemId);
        if ((sortingLineSnapshotOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(sortingLineSnapshotOpt).setMachineName$java_lang_String$umlp_backendrte_common_NotificationScope(this.machineName, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SortingLineSnapshotAccessPolicy = new SortingLineSnapshotAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getMachineName(): string {
        return this.machineName;
    }
}
SortingLineSnapshot_setMachineName["__class"] = "ftdt.commands.SortingLineSnapshot_setMachineName";




import { SortingLineSnapshotAccessPolicy } from 'ftdt/SortingLineSnapshotAccessPolicy';


import { SortingLineSnapshot } from 'ftdt/SortingLineSnapshot';


import { FtdtManager } from 'ftdt/FtdtManager';

