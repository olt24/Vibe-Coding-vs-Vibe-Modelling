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

export class SortingLineTwin_setEjectedToBranch extends Command<void> {
    gemId: number;

    ejectedToBranch: Branch;

    public constructor(gemId: number, ejectedToBranch: Branch) {
        super("ftdt.commands.SortingLineTwin_setEjectedToBranch");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.ejectedToBranch === undefined) { this.ejectedToBranch = null; }
        this.gemId = gemId;
        this.ejectedToBranch = ejectedToBranch;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_ejectedToBranch to " + this.ejectedToBranch + " on sortingLineTwin " + this.gemId, LogUtil.getLoggerName());
        const sortingLineTwinOpt: (SortingLineTwin | null) = await FtdtManager.sortingLineTwinOpt(this.gemId);
        if ((sortingLineTwinOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(sortingLineTwinOpt).setEjectedToBranch$ftdt_Branch$umlp_backendrte_common_NotificationScope(this.ejectedToBranch, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SortingLineTwinAccessPolicy = new SortingLineTwinAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getEjectedToBranch(): Branch {
        return this.ejectedToBranch;
    }
}
SortingLineTwin_setEjectedToBranch["__class"] = "ftdt.commands.SortingLineTwin_setEjectedToBranch";




import { SortingLineTwinAccessPolicy } from 'ftdt/SortingLineTwinAccessPolicy';


import { SortingLineTwin } from 'ftdt/SortingLineTwin';


import { FtdtManager } from 'ftdt/FtdtManager';


import { Branch } from 'ftdt/Branch';

