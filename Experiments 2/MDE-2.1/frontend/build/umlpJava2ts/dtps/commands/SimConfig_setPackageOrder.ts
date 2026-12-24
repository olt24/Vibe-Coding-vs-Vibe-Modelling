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

export class SimConfig_setPackageOrder extends Command<void> {
    gemId: number;

    packageOrder: SimPackageOrder;

    public constructor(gemId: number, packageOrder: SimPackageOrder) {
        super("dtps.commands.SimConfig_setPackageOrder");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.packageOrder === undefined) { this.packageOrder = null; }
        this.gemId = gemId;
        this.packageOrder = packageOrder;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_packageOrder to " + this.packageOrder + " on simConfig " + this.gemId, LogUtil.getLoggerName());
        const simConfigOpt: (SimConfig | null) = await DtpsManager.simConfigOpt(this.gemId);
        if ((simConfigOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simConfigOpt).setPackageOrder$dtps_SimPackageOrder$umlp_backendrte_common_NotificationScope(this.packageOrder, NotificationScope.LOCAL);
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

    public getPackageOrder(): SimPackageOrder {
        return this.packageOrder;
    }
}
SimConfig_setPackageOrder["__class"] = "dtps.commands.SimConfig_setPackageOrder";




import { SimPackageOrder } from 'dtps/SimPackageOrder';


import { SimConfigAccessPolicy } from 'dtps/SimConfigAccessPolicy';


import { SimConfig } from 'dtps/SimConfig';


import { DtpsManager } from 'dtps/DtpsManager';

