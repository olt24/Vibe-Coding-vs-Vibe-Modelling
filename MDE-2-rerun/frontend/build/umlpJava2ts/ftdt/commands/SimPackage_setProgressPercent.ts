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

export class SimPackage_setProgressPercent extends Command<void> {
    gemId: number;

    progressPercent: number;

    public constructor(gemId: number, progressPercent: number) {
        super("ftdt.commands.SimPackage_setProgressPercent");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.progressPercent === undefined) { this.progressPercent = null; }
        this.gemId = gemId;
        this.progressPercent = progressPercent;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_progressPercent to " + this.progressPercent + " on simPackage " + this.gemId, LogUtil.getLoggerName());
        const simPackageOpt: (SimPackage | null) = await FtdtManager.simPackageOpt(this.gemId);
        if ((simPackageOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simPackageOpt).setProgressPercent$java_lang_Integer$umlp_backendrte_common_NotificationScope(this.progressPercent, NotificationScope.LOCAL);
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

    public getProgressPercent(): number {
        return this.progressPercent;
    }
}
SimPackage_setProgressPercent["__class"] = "ftdt.commands.SimPackage_setProgressPercent";




import { SimPackageAccessPolicy } from 'ftdt/SimPackageAccessPolicy';


import { SimPackage } from 'ftdt/SimPackage';


import { FtdtManager } from 'ftdt/FtdtManager';

