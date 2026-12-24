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

export class SimConfig_setBluePackagesCount extends Command<void> {
    gemId: number;

    bluePackagesCount: number;

    public constructor(gemId: number, bluePackagesCount: number) {
        super("dtps.commands.SimConfig_setBluePackagesCount");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.bluePackagesCount === undefined) { this.bluePackagesCount = null; }
        this.gemId = gemId;
        this.bluePackagesCount = bluePackagesCount;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_bluePackagesCount to " + this.bluePackagesCount + " on simConfig " + this.gemId, LogUtil.getLoggerName());
        const simConfigOpt: (SimConfig | null) = await DtpsManager.simConfigOpt(this.gemId);
        if ((simConfigOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simConfigOpt).setBluePackagesCount$java_lang_Integer$umlp_backendrte_common_NotificationScope(this.bluePackagesCount, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimConfigAccessPolicy = new SimConfigAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getBluePackagesCount(): number {
        return this.bluePackagesCount;
    }
}
SimConfig_setBluePackagesCount["__class"] = "dtps.commands.SimConfig_setBluePackagesCount";




import { SimConfigAccessPolicy } from 'dtps/SimConfigAccessPolicy';


import { SimConfig } from 'dtps/SimConfig';


import { DtpsManager } from 'dtps/DtpsManager';

