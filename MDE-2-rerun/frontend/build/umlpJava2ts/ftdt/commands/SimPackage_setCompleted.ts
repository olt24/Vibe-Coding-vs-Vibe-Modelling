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

export class SimPackage_setCompleted extends Command<void> {
    gemId: number;

    completed: boolean;

    public constructor(gemId: number, completed: boolean) {
        super("ftdt.commands.SimPackage_setCompleted");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.completed === undefined) { this.completed = null; }
        this.gemId = gemId;
        this.completed = completed;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_completed to " + this.completed + " on simPackage " + this.gemId, LogUtil.getLoggerName());
        const simPackageOpt: (SimPackage | null) = await FtdtManager.simPackageOpt(this.gemId);
        if ((simPackageOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simPackageOpt).setCompleted$java_lang_Boolean$umlp_backendrte_common_NotificationScope(this.completed, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimPackageAccessPolicy = new SimPackageAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public isCompleted(): boolean {
        return this.completed;
    }
}
SimPackage_setCompleted["__class"] = "ftdt.commands.SimPackage_setCompleted";




import { SimPackageAccessPolicy } from 'ftdt/SimPackageAccessPolicy';


import { SimPackage } from 'ftdt/SimPackage';


import { FtdtManager } from 'ftdt/FtdtManager';

