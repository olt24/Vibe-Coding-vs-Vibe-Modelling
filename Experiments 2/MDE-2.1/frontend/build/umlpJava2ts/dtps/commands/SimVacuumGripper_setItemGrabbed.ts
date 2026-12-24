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

export class SimVacuumGripper_setItemGrabbed extends Command<void> {
    gemId: number;

    itemGrabbed: boolean;

    public constructor(gemId: number, itemGrabbed: boolean) {
        super("dtps.commands.SimVacuumGripper_setItemGrabbed");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.itemGrabbed === undefined) { this.itemGrabbed = null; }
        this.gemId = gemId;
        this.itemGrabbed = itemGrabbed;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_itemGrabbed to " + this.itemGrabbed + " on simVacuumGripper " + this.gemId, LogUtil.getLoggerName());
        const simVacuumGripperOpt: (SimVacuumGripper | null) = await DtpsManager.simVacuumGripperOpt(this.gemId);
        if ((simVacuumGripperOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simVacuumGripperOpt).setItemGrabbed$java_lang_Boolean$umlp_backendrte_common_NotificationScope(this.itemGrabbed, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimVacuumGripperAccessPolicy = new SimVacuumGripperAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public isItemGrabbed(): boolean {
        return this.itemGrabbed;
    }
}
SimVacuumGripper_setItemGrabbed["__class"] = "dtps.commands.SimVacuumGripper_setItemGrabbed";




import { SimVacuumGripperAccessPolicy } from 'dtps/SimVacuumGripperAccessPolicy';


import { SimVacuumGripper } from 'dtps/SimVacuumGripper';


import { DtpsManager } from 'dtps/DtpsManager';

